import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import {
  computeTagShardPath,
  lookupTagInShard,
  type TagShardPayload,
} from './src/lib/tagGate.ts';
import { DEFAULT_REPO, FALLBACK_MANIFEST } from './src/lib/fallbackManifest.ts';
import type {
  CompileMode,
  DesignLock,
  RepoManifest,
  TagGroup,
  TargetModel,
  TaskPackId,
} from './src/lib/types.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const REPO_PATTERN = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;
const SHA_PATTERN = /^([a-fA-F0-9]{7,40}|main|master)$/;
const SAFE_PATH_PATTERN = /^[A-Za-z0-9_./-]+\.(md|json|css|tsx|py)$/;

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const manifestCache = new Map<string, CacheEntry<RepoManifest>>();
const rawFileCache = new Map<string, CacheEntry<string>>();
const shardCache = new Map<string, CacheEntry<TagShardPayload | null>>();

function getCached<T>(map: Map<string, CacheEntry<T>>, key: string): T | undefined {
  const hit = map.get(key);
  if (!hit) return undefined;
  if (Date.now() > hit.expiresAt) {
    map.delete(key);
    return undefined;
  }
  return hit.value;
}

function setCached<T>(map: Map<string, CacheEntry<T>>, key: string, value: T, ttlMs: number) {
  map.set(key, { value, expiresAt: Date.now() + ttlMs });
}

function createGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY 未配置，请在 AI Studio Settings > Secrets 中确认密钥。');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function formatGeminiError(error: unknown, fallback: string): string {
  const raw = error instanceof Error ? error.message : String(error ?? '');
  try {
    const parsed = JSON.parse(raw);
    const code = parsed?.error?.code;
    const msg = parsed?.error?.message;
    if (code === 503) {
      return 'Gemini 服务当前短暂高负载（503），请稍候几秒再试，或先使用「网页端打包」导出到外部对话。';
    }
    if (code === 429) {
      return '当前 API 配额请求频繁（429），请稍后重试或在 Settings > Secrets 检查密钥配额。';
    }
    if (code === 403 || code === 400) {
      return `API 请求被拒绝（${code}）：${msg || '请检查 Settings > Secrets 中的密钥设置。'}`;
    }
    if (msg) return String(msg);
  } catch {
    // raw is already plain text
  }
  return raw || fallback;
}

function isTransientOverload(error: unknown): boolean {
  const msg = error instanceof Error ? error.message : String(error ?? '');
  return /503|UNAVAILABLE|high demand|overloaded|429|RESOURCE_EXHAUSTED/i.test(msg);
}

async function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function generateJsonWithResilience(
  ai: GoogleGenAI,
  params: {
    contents: string;
    systemInstruction: string;
    responseSchema: Record<string, unknown>;
  }
): Promise<string> {
  const attempts: Array<{ model: string; thinkingLevel?: ThinkingLevel; delayMs: number }> = [
    { model: 'gemini-4-hydrogen', thinkingLevel: ThinkingLevel.LOW, delayMs: 0 },
    { model: 'gemini-3.1-flash-lite', delayMs: 300 },
    { model: 'gemini-4-hydrogen', thinkingLevel: ThinkingLevel.LOW, delayMs: 900 },
    { model: 'gemini-3.1-flash-lite', delayMs: 1400 },
  ];

  let lastError: unknown = null;
  for (const attempt of attempts) {
    if (attempt.delayMs > 0) {
      await sleep(attempt.delayMs);
    }
    try {
      const response = await ai.models.generateContent({
        model: attempt.model,
        contents: params.contents,
        config: {
          systemInstruction: params.systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: params.responseSchema,
          ...(attempt.thinkingLevel
            ? { thinkingConfig: { thinkingLevel: attempt.thinkingLevel } }
            : {}),
        },
      });
      const text = (response.text ?? '').trim();
      if (text) return text;
      throw new Error('模型返回为空');
    } catch (err) {
      lastError = err;
      if (!isTransientOverload(err)) {
        throw err;
      }
      console.warn(`[gemini] Transient overload on ${attempt.model}, retrying next tier...`);
    }
  }
  throw lastError ?? new Error('模型调用失败');
}

async function fetchRawGitHubText(repo: string, sha: string, filePath: string): Promise<string> {
  if (!REPO_PATTERN.test(repo) || !SHA_PATTERN.test(sha)) {
    throw new Error('无效的仓库名或提交 SHA');
  }
  if (!SAFE_PATH_PATTERN.test(filePath) || filePath.includes('..')) {
    throw new Error('不允许的文件路径');
  }

  const cacheKey = `${repo}@${sha}:${filePath}`;
  const cached = getCached(rawFileCache, cacheKey);
  if (cached !== undefined) return cached;

  const url = `https://raw.githubusercontent.com/${repo}/${sha}/${filePath}`;
  const res = await fetch(url, {
    headers: { 'User-Agent': 'SkillForge-Workbench/1.0' },
  });
  if (!res.ok) {
    throw new Error(`无法读取 ${filePath} (HTTP ${res.status})`);
  }
  const text = await res.text();
  setCached(rawFileCache, cacheKey, text, 10 * 60 * 1000);
  return text;
}

async function loadRepoManifest(repo: string, forceRefresh = false): Promise<RepoManifest> {
  const safeRepo = REPO_PATTERN.test(repo) ? repo : DEFAULT_REPO;
  if (!forceRefresh) {
    const cached = getCached(manifestCache, safeRepo);
    if (cached) return cached;
  }

  try {
    let commitSha = 'main';
    try {
      const commitRes = await fetch(`https://api.github.com/repos/${safeRepo}/commits/main`, {
        headers: {
          Accept: 'application/vnd.github+json',
          'User-Agent': 'SkillForge-Workbench/1.0',
        },
      });
      if (commitRes.ok) {
        const commitJson = (await commitRes.json()) as { sha?: string };
        if (commitJson.sha && SHA_PATTERN.test(commitJson.sha)) {
          commitSha = commitJson.sha;
        }
      }
    } catch {
      // Fallback to main branch if GitHub REST API is rate limited
    }

    const [manifestRaw, tagManifestRaw] = await Promise.all([
      fetchRawGitHubText(safeRepo, commitSha, 'bundle/manifest.json'),
      fetchRawGitHubText(safeRepo, commitSha, 'bundle/tag-index/manifest.json').catch(() => ''),
    ]);

    const parsed = JSON.parse(manifestRaw);
    let tagIndexSummary: RepoManifest['tag_index'] = FALLBACK_MANIFEST.tag_index;
    if (tagManifestRaw) {
      const parsedTags = JSON.parse(tagManifestRaw);
      const groups = parsedTags.groups ?? {};
      const totalTags = Object.values(groups).reduce(
        (sum: number, g: unknown) => sum + Number((g as { tag_count?: number }).tag_count ?? 0),
        0
      );
      tagIndexSummary = { total_tags: totalTags, groups };
    }

    const versionMatch = String(parsed.handshake ?? '').match(/v\d+\.\d+\.\d+/i);
    const manifest: RepoManifest = {
      version: parsed.version ? `v${String(parsed.version).replace(/^v/, '')}` : versionMatch?.[0] ?? 'v7.0.0',
      commitSha,
      shortSha: commitSha === 'main' ? 'main' : commitSha.slice(0, 7),
      repo: safeRepo,
      branch: parsed.branch ?? 'main',
      fetchedAt: new Date().toISOString(),
      sourceMode: 'live-github',
      handshake: parsed.handshake ?? FALLBACK_MANIFEST.handshake,
      core_tokens: Number(parsed.core_tokens ?? FALLBACK_MANIFEST.core_tokens),
      aistudio_tokens: Number(parsed.aistudio_tokens ?? FALLBACK_MANIFEST.aistudio_tokens),
      full_tokens: Number(parsed.full_tokens ?? FALLBACK_MANIFEST.full_tokens),
      harness_url: parsed.harness_url ?? FALLBACK_MANIFEST.harness_url,
      aistudio_url: parsed.aistudio_url ?? FALLBACK_MANIFEST.aistudio_url,
      harness_full_url: parsed.harness_full_url ?? FALLBACK_MANIFEST.harness_full_url,
      task_packs: parsed.knowledge_tiers?.task_packs ?? FALLBACK_MANIFEST.task_packs,
      pipeline_packs: parsed.pipeline_packs ?? FALLBACK_MANIFEST.pipeline_packs,
      modules: Array.isArray(parsed.modules) ? parsed.modules : FALLBACK_MANIFEST.modules,
      tag_index: tagIndexSummary,
    };

    setCached(manifestCache, safeRepo, manifest, 5 * 60 * 1000);
    return manifest;
  } catch (error) {
    console.warn('[repo/manifest] Live GitHub fetch failed, falling back to snapshot:', error);
    return {
      ...FALLBACK_MANIFEST,
      repo: safeRepo,
      fetchedAt: new Date().toISOString(),
      sourceMode: 'cached-fallback',
    };
  }
}

async function fetchTagShard(
  repo: string,
  sha: string,
  shardPath: string
): Promise<TagShardPayload | null> {
  const key = `${repo}@${sha}:${shardPath}`;
  const cached = getCached(shardCache, key);
  if (cached !== undefined) return cached;

  try {
    const raw = await fetchRawGitHubText(repo, sha, shardPath);
    const parsed = JSON.parse(raw) as TagShardPayload;
    setCached(shardCache, key, parsed, 15 * 60 * 1000);
    return parsed;
  } catch {
    setCached(shardCache, key, null, 2 * 60 * 1000);
    return null;
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // 1. Live GitHub Repo Manifest
  app.get('/api/repo/manifest', async (req, res) => {
    try {
      const repo = typeof req.query.repo === 'string' && req.query.repo.trim()
        ? req.query.repo.trim()
        : DEFAULT_REPO;
      const force = req.query.refresh === '1';
      const manifest = await loadRepoManifest(repo, force);
      res.json(manifest);
    } catch (error) {
      const message = error instanceof Error ? error.message : '读取仓库配置失败';
      res.status(500).json({ error: message });
    }
  });

  // 2. Fetch whitelisted Markdown/JSON slices from GitHub for Inline Packs or Viewer
  app.post('/api/repo/slices', async (req, res) => {
    try {
      const { repo = DEFAULT_REPO, sha = 'main', paths = [] } = req.body as {
        repo?: string;
        sha?: string;
        paths?: Array<{ label: string; path: string }>;
      };

      if (!Array.isArray(paths) || paths.length === 0 || paths.length > 8) {
        return res.status(400).json({ error: '切片数量必须在 1 到 8 个之间' });
      }

      const slices = await Promise.all(
        paths.map(async (item) => {
          try {
            const content = await fetchRawGitHubText(repo, sha, item.path);
            return {
              label: item.label,
              path: item.path,
              content,
              loaded: true,
            };
          } catch (err) {
            return {
              label: item.label,
              path: item.path,
              content: '',
              loaded: false,
              error: err instanceof Error ? err.message : '读取失败',
            };
          }
        })
      );

      res.json({ slices });
    } catch (error) {
      const message = error instanceof Error ? error.message : '拉取切片失败';
      res.status(500).json({ error: message });
    }
  });

  // 3. Real Danbooru Tag Gate Verifier against sharded tag-index on GitHub
  app.post('/api/tags/verify', async (req, res) => {
    try {
      const {
        repo = DEFAULT_REPO,
        sha = 'main',
        tags = [],
      } = req.body as {
        repo?: string;
        sha?: string;
        tags?: Array<{ candidate: string; group: TagGroup }>;
      };

      if (!Array.isArray(tags) || tags.length === 0) {
        return res.status(400).json({ error: '请提供至少一个待核验标签' });
      }

      const allowedGroups = new Set<TagGroup>([
        'characters',
        'series',
        'general',
        'artists',
        'meta',
      ]);
      const limited = tags.slice(0, 30);

      const results = await Promise.all(
        limited.map(async (item) => {
          const group: TagGroup = allowedGroups.has(item.group) ? item.group : 'general';
          const candidate = String(item.candidate ?? '').trim();
          const shardPath = computeTagShardPath(candidate, group);
          const shard = await fetchTagShard(repo, sha, shardPath);
          return lookupTagInShard(candidate, group, shard);
        })
      );

      res.json({ results });
    } catch (error) {
      const message = error instanceof Error ? error.message : '标签核验失败';
      res.status(500).json({ error: message });
    }
  });

  // 4. Smart Prompt Compiler powered by Gemini + Live Repo Context
  app.post('/api/prompt/compile', async (req, res) => {
    try {
      const {
        repo = DEFAULT_REPO,
        sha = 'main',
        domain = 'image',
        brief = '',
        targetModel = 'nai5',
        taskPack = 'portrait',
        mode = 'FULL_CREATIVE',
        aestheticModules = [],
        locks = [],
        includeFixedNai5Meta = false,
        multiCharacter = false,
        previousPrompt = '',
        fastVariantDelta = '',
      } = req.body as {
        repo?: string;
        sha?: string;
        domain?: 'image' | 'video' | 'game' | 'music';
        brief?: string;
        targetModel?: TargetModel;
        taskPack?: TaskPackId;
        mode?: CompileMode;
        aestheticModules?: string[];
        locks?: DesignLock[];
        includeFixedNai5Meta?: boolean;
        multiCharacter?: boolean;
        previousPrompt?: string;
        fastVariantDelta?: string;
      };

      if (!brief.trim() && !fastVariantDelta.trim()) {
        return res.status(400).json({ error: '请先输入创作需求或微调指令' });
      }

      const ai = createGeminiClient();

      // Load real L1 core + applicable image pipeline/task-pack slices from GitHub
      const pathsToLoad: Array<{ label: string; path: string }> = [
        { label: 'L1 HARNESS Core', path: 'bundle/HARNESS.md' },
      ];

      if (domain === 'image') {
        pathsToLoad.push({
          label: `L2 Task Pack (${taskPack})`,
          path: `bundle/task-packs/${taskPack}.md`,
        });

        if (targetModel === 'general') {
          pathsToLoad.push({
            label: 'visual-prompt-core',
            path: 'bundle/modules/visual-prompt-core.md',
          });
          pathsToLoad.push({
            label: 'general-image-prompt-adapter',
            path: 'bundle/modules/general-image-prompt-adapter.md',
          });
        } else if (
          targetModel === 'nai5' ||
          targetModel === 'anima' ||
          targetModel === 'moss' ||
          targetModel === 'moss-tags'
        ) {
          pathsToLoad.push({
            label: `Pipeline (${targetModel})`,
            path: `bundle/pipelines/${targetModel}.md`,
          });
        }

        const safeModules = Array.isArray(aestheticModules) ? aestheticModules.slice(0, 2) : [];
        for (const mod of safeModules) {
          if (/^[a-z0-9-]+$/.test(mod)) {
            pathsToLoad.push({
              label: `Module (${mod})`,
              path: `bundle/modules/${mod}.md`,
            });
          }
        }
      }

      const loadedSlices = await Promise.all(
        pathsToLoad.map(async (item) => {
          try {
            const text = await fetchRawGitHubText(repo, sha, item.path);
            const charLimit = item.label.startsWith('Pipeline (')
              ? 28000
              : item.label.startsWith('Module (')
                ? 14000
                : 14000;
            return { label: item.label, text: text.slice(0, charLimit), ok: true };
          } catch {
            return { label: item.label, text: '', ok: false };
          }
        })
      );

      const usedLiveContext = loadedSlices.some((s) => s.ok);
      const skillContextBlock = loadedSlices
        .filter((s) => s.ok)
        .map((s) => `=== ${s.label} ===\n${s.text}`)
        .join('\n\n');

      const activeLocks = (Array.isArray(locks) ? locks : []).filter((l) => l.active);
      const keepLocks = activeLocks.filter((l) => l.category !== 'avoid');
      const avoidLocks = activeLocks.filter((l) => l.category === 'avoid');

      const domainRuleBlock =
        domain === 'video'
          ? `当前为【电影感视频脚本】创作域（目标：${targetModel}）：
1. 若目标为 veo / kling / sora，promptBlock 输出可直接投喂该视频模型的纯英文导演级镜头提示词（按 0–2s 入画 → 2–5s 触发微变化 → 5–8s 余韵的三拍时间轴，含具体物理运镜、流动光线与克制环境音，禁止 cinematic 8k 等空泛词）。
2. 若目标为 storyboard，promptBlock 输出结构清晰的多镜导演脚本（Shot 01/02/03，每镜含中文导演意图 + 英文可复制 Prompt + 跨镜连续性锁）。
3. visualBrief 三个字段分别对应：镜头情绪命题、运镜与时间轴节拍、光影色温与环境声设计。candidateTags 返回空数组 []。`
          : domain === 'game'
            ? `当前为【游戏文档开发】创作域（目标：${targetModel}）：
1. promptBlock 直接输出高密度、可立刻用于研发与多轮迭代的中文 Markdown 游戏设计文档（拒绝空泛公关套话）：
   - gdd-core：玩家核心幻想（1句）→ 30秒/5分钟/单局三层循环 → 核心资源张力表 → MVP 边界（P0 vs Later）。
   - world-bible：世界核心法则与代价（3条）→ 视觉气质关键词 → 3方阵营利益掣肘表 → 3条可直接转化为关卡玩法的钩子。
   - narrative-script：场景气压与潜台词 → 3个性格明显分化的分支选项 → 状态变量变化与短分支收束。
2. visualBrief 三个字段分别对应：玩家核心情绪幻想、机制/结构骨架、风险回报张力与 MVP 边界。candidateTags 返回空数组 []。`
            : domain === 'music'
              ? `当前为【AI 音乐制作】创作域（目标：${targetModel}）：
1. 聚焦 2–4 件有材质触感的核心乐器 + BPM/律动 + 空间混响 + 克制人声质感，拒绝堆砌 10 种流派名词。
2. 若目标为 suno，promptBlock 输出清晰两块：\`Style of Music:\`（120–200 字符精炼英文）与 \`Structure / Lyrics Blueprint:\`（带 [Intro]/[Verse]/[Pre-Chorus]/[Chorus]/[Bridge]/[Outro] 元标签）。
3. 若目标为 udio 或 lyria，promptBlock 输出可直接粘贴的纯英文精细编曲/配乐提示词。
4. visualBrief 三个字段分别对应：听觉情绪与画面感、段落能量弧线、核心配器与混音空间。candidateTags 返回空数组 []。`
              : `当前为【AI 绘画提示词】创作域（目标：${targetModel}）：
1. 沟通语言为简体中文；但 promptBlock 必须按目标图像模型输出纯英文（不要混入中文注释，不要输出 Markdown 代码围栏）。
2. 默认只交付提示词文本，不生成图片。
3. NAI5 规则：当 includeFixedNai5Meta=false 时，严格省略界面已固定的画师串（artist:...）、年份/质量词（masterpiece, best quality, newest, year 202x）与 Negative Prompt；输出紧凑英文 Tags + 少量精准空间/动作自然语言短语。若为双人/多人场景（multiCharacter=true），清晰分块为：
Base: ...
Character 1: ...
Character 2: ...
4. Anima 规则：输出单块 Tag + 自然语言混合提示词，不要混入 NAI5 分角色语法。
5. MOSS 规则：moss 输出流畅且有画感的单段英文视觉 Caption（在无外部画师串时，显式锚定二次元线条/笔触或美学摄影质感、活人眼神火花、发衣反重力流动韵律与通透光色空气，严禁写成干瘪冷淡的裁缝/博物馆说明书）；纯艺术插画保持 ≥30% 干净留白与清晰正负形极性，严禁堆砌无因果古建筑/水池/光柱，严守单一自然机位避免解剖扭曲；moss-tags 输出干净逗号分隔标签。严禁出现 NAI5 的 Base / Character 1 分隔符。
6. 高频审美禁区：严禁无因果钟表、链条、蝴蝶、玫瑰花瓣、漂浮粒子、塑料皮肤，以及 35mm、cinematic lighting 等空泛标签；改用具体物理/绘画光源、构图比例、二次元服设剪裁结构、微表情和动作关系。匹配用户高频审美域（女画师约稿 / 二游立绘 / 日系亚萌亚文化 / 阴阳师东方妖异 / 美学摄影）。
7. 提取出提示词中值得用 Danbooru Tag Gate 核验的关键英文候选标签（最多 8 个），分别标注 group（characters / series / general）。`;

      const systemInstruction = `你是 Tera-Dark 专属的 Personal Agent Skills 多域提示词专辑编译引擎。
严格遵循以下从 ${repo} 加载的实时技能规范与领域规则：

${domainRuleBlock}

多轮动态演化规则（FAST VARIANT）：在 previousPrompt 基础上，仅改动用户指定的单一变量，其余所有已确认的设计锁、设定、风格与结构必须保持一致。

以下是本次任务实时加载的仓库技能切片：
${skillContextBlock}`;

      const userPrompt = [
        `创作域：${domain}`,
        `目标模型/文档类型：${targetModel}`,
        `任务卡：${taskPack}`,
        `编译模式：${mode}`,
        domain === 'image' ? `双人/多人分角色：${multiCharacter ? '是' : '否'}` : '',
        domain === 'image'
          ? `NAI5 是否展开固定画师/质量词：${includeFixedNai5Meta ? '是（用户明确要求展开）' : '否（默认省略）'}`
          : '',
        keepLocks.length > 0 ? `必须保留的设计锁：\n- ${keepLocks.map((l) => l.label).join('\n- ')}` : '必须保留的设计锁：无额外锁定',
        avoidLocks.length > 0 ? `明确规避项：\n- ${avoidLocks.map((l) => l.label).join('\n- ')}` : '',
        previousPrompt.trim() && fastVariantDelta.trim()
          ? `上一版结果：\n${previousPrompt.trim()}\n\n本次 FAST VARIANT 单变量微调指令：\n${fastVariantDelta.trim()}`
          : `本次原始需求：\n${brief.trim()}`,
      ]
        .filter(Boolean)
        .join('\n\n');

      const rawText = await generateJsonWithResilience(ai, {
        contents: userPrompt,
        systemInstruction,
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            promptBlock: {
              type: Type.STRING,
              description:
                '最终可直接复制的英文图像提示词正文（不要包裹 ``` 代码块）。',
            },
            visualBrief: {
              type: Type.OBJECT,
              properties: {
                thesis: { type: Type.STRING, description: '一句中文画面核心命题与作者感取舍' },
                framing: { type: Type.STRING, description: '镜头机位、主体比例与留白安排（中文）' },
                lightingAndColor: { type: Type.STRING, description: '物理光源、色块层次与材质对比（中文）' },
                preservedLocks: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: '本次严格保留的设计锁要点（中文）',
                },
              },
              required: ['thesis', 'framing', 'lightingAndColor', 'preservedLocks'],
            },
            candidateTags: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  candidate: { type: Type.STRING },
                  group: { type: Type.STRING, description: 'characters, series, or general' },
                },
                required: ['candidate', 'group'],
              },
              description: '用于 Danbooru Tag Gate 实时核验的 4-8 个核心英文标签',
            },
            appliedModules: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '本次实际生效的模块名称列表',
            },
            iterationTip: {
              type: Type.STRING,
              description: '一条简短具体的中文下一步 FAST VARIANT 微调建议',
            },
          },
          required: [
            'promptBlock',
            'visualBrief',
            'candidateTags',
            'appliedModules',
            'iterationTip',
          ],
        },
      });

      const parsed = JSON.parse(rawText);
      const normalizedTags = Array.isArray(parsed.candidateTags)
        ? parsed.candidateTags.slice(0, 8).map((t: { candidate?: string; group?: string }) => ({
            candidate: String(t.candidate ?? '').trim(),
            group: (['characters', 'series', 'general', 'artists', 'meta'].includes(
              String(t.group)
            )
              ? t.group
              : 'general') as TagGroup,
          }))
        : [];

      res.json({
        promptBlock: String(parsed.promptBlock ?? '').trim(),
        visualBrief: mode === 'PROMPT_ONLY' ? null : parsed.visualBrief ?? null,
        candidateTags: normalizedTags.filter((t: { candidate: string }) => t.candidate.length > 0),
        appliedModules:
          Array.isArray(parsed.appliedModules) && parsed.appliedModules.length > 0
            ? parsed.appliedModules
            : loadedSlices.filter((s) => s.ok).map((s) => s.label),
        iterationTip: String(parsed.iterationTip ?? '').trim(),
        usedLiveContext,
      });
    } catch (error) {
      const message = formatGeminiError(error, '提示词编译失败');
      console.error('[prompt/compile] Error:', error);
      res.status(500).json({ error: message });
    }
  });

  // 5. AI Skill Ergonomics Auditor (inspects a real module SKILL.md and proposes web-AI prompt improvements)
  app.post('/api/skills/audit', async (req, res) => {
    try {
      const {
        repo = DEFAULT_REPO,
        sha = 'main',
        moduleName = '',
      } = req.body as { repo?: string; sha?: string; moduleName?: string };

      if (!/^[a-z0-9-]+$/.test(moduleName)) {
        return res.status(400).json({ error: '无效的模块名称' });
      }

      const ai = createGeminiClient();
      const modulePath = `bundle/modules/${moduleName}.md`;
      const moduleContent = await fetchRawGitHubText(repo, sha, modulePath);

      const rawText = await generateJsonWithResilience(ai, {
        contents: `请审计 Tera-Dark/personal-agent-skills 中的模块 \`${moduleName}\`，目标是让它在 ChatGPT、Gemini 等网页端 AI 中编写提示词时「更聪明、更高效、更顺手、更少漏规则」。

以下是该模块当前的真实文件内容（截取前 14000 字符）：
${moduleContent.slice(0, 14000)}`,
        systemInstruction:
          '你是一位资深 Prompt Harness 与 Agent Skills 架构师。请用简洁务实的中文给出针对网页端 AI（ChatGPT/Gemini/Claude）可执行性的真实诊断：指出规则冗余、触发歧义、输出契约不够前置等问题，并给出一份可直接替换或追加到该模块顶部的「Quick Contract 速查块」Markdown 片段。',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING, description: '两句话总结当前模块在网页端 AI 的核心瓶颈' },
            webAiFrictionPoints: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '3 条具体卡点（结合模块真实内容）',
            },
            optimizationTips: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '3 条可直接落地的顺手化改造建议',
            },
            suggestedSnippet: {
              type: Type.STRING,
              description: '一段可直接复制进该 SKILL.md 顶部的精简 Markdown 速查契约',
            },
            estimatedTokenDelta: {
              type: Type.STRING,
              description: '预计对上下文注意力/Token 效率的改善说明（如 减少约 25% 重复扫描）',
            },
          },
          required: [
            'summary',
            'webAiFrictionPoints',
            'optimizationTips',
            'suggestedSnippet',
            'estimatedTokenDelta',
          ],
        },
      });

      const parsed = JSON.parse(rawText);
      res.json({
        moduleName,
        ...parsed,
      });
    } catch (error) {
      const message = formatGeminiError(error, '模块审计失败');
      console.error('[skills/audit] Error:', error);
      res.status(500).json({ error: message });
    }
  });

  // 6. Live A/B Test: Current GitHub v7.0 Skills vs Upgraded v8.0 Aesthetic Skills
  app.post('/api/upgrade/ab-test', async (req, res) => {
    try {
      const {
        repo = DEFAULT_REPO,
        sha = 'main',
        brief = '',
        targetModel = 'nai5',
        upgradedSmallArtist = '',
        upgradedDirector = '',
      } = req.body as {
        repo?: string;
        sha?: string;
        brief?: string;
        targetModel?: string;
        upgradedSmallArtist?: string;
        upgradedDirector?: string;
      };

      if (!brief.trim()) {
        return res.status(400).json({ error: '请输入用于对比测试的画面需求' });
      }

      const ai = createGeminiClient();

      // Fetch real current GitHub v7.0 files for authentic baseline comparison
      const [oldDirector, oldSmallArtist] = await Promise.all([
        fetchRawGitHubText(repo, sha, '00_core/aesthetic-director-core/SKILL.md').catch(() => ''),
        fetchRawGitHubText(repo, sha, '02_design/small-artist-brain/SKILL.md').catch(() => ''),
      ]);

      const normalizedModel = String(targetModel || 'nai5').toLowerCase();
      const modelRule =
        normalizedModel === 'nai5'
          ? '目标模型为 NAI5：严格省略界面已固定的画师串（artist:...）、年份/质量词（masterpiece, best quality, aesthetic, newest）与 Negative Prompt；输出纯英文可复制提示词（双人场景用 Base + Character 1 / Character 2 分块）。'
          : normalizedModel === 'moss'
            ? '目标模型为 MOSS-Image：输出流畅具体的单段英文视觉 Caption。'
            : '目标模型为 Anima：输出单块英文 Tag + 自然语言混合提示词。';

      const [oldRaw, newRaw] = await Promise.all([
        generateJsonWithResilience(ai, {
          contents: `需求：${brief.trim()}\n${modelRule}`,
          systemInstruction: `严格按照下面这份【旧版 v7.0】GitHub Skill 规范来编写英文提示词（遵循其流程与克制约束）：\n\n=== OLD aesthetic-director-core ===\n${oldDirector.slice(0, 4200)}\n\n=== OLD small-artist-brain ===\n${oldSmallArtist.slice(0, 4200)}`,
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              prompt: { type: Type.STRING, description: '纯英文可复制提示词' },
              aestheticNote: { type: Type.STRING, description: '一句中文概括该版本的构图与审美取向' },
            },
            required: ['prompt', 'aestheticNote'],
          },
        }),
        generateJsonWithResilience(ai, {
          contents: `需求：${brief.trim()}\n${modelRule}`,
          systemInstruction: `你是拥有一线小红书/米画师女性向审美直觉与高阶美术总监眼光的创作者。请按下面这份【升级版 v8.0】方向引导 Skill，充分释放你的艺术直觉与创意想象力，写出更有呼吸感、骨相血色、清透光色与克制情绪张力的纯英文提示词：\n\n=== NEW v8.0 aesthetic-director-core ===\n${upgradedDirector.slice(0, 4500)}\n\n=== NEW v8.0 small-artist-brain ===\n${upgradedSmallArtist.slice(0, 4800)}`,
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              prompt: { type: Type.STRING, description: '纯英文可复制提示词' },
              aestheticNote: { type: Type.STRING, description: '一句中文说明本次在呼吸感、骨相血色、光色或张力上的审美巧思' },
              keyElevations: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '3 条简短中文要点：升级版比旧版更聪明/更像小红书高审美小画师的具体提升',
              },
            },
            required: ['prompt', 'aestheticNote', 'keyElevations'],
          },
        }),
      ]);

      const oldParsed = JSON.parse(oldRaw);
      const newParsed = JSON.parse(newRaw);

      res.json({
        oldResult: {
          prompt: String(oldParsed.prompt ?? '').trim(),
          aestheticNote: String(oldParsed.aestheticNote ?? '').trim(),
        },
        newResult: {
          prompt: String(newParsed.prompt ?? '').trim(),
          aestheticNote: String(newParsed.aestheticNote ?? '').trim(),
          keyElevations: Array.isArray(newParsed.keyElevations) ? newParsed.keyElevations : [],
        },
        loadedLiveOldFiles: Boolean(oldDirector || oldSmallArtist),
      });
    } catch (error) {
      const message = formatGeminiError(error, 'A/B 审美对比运行失败');
      console.error('[upgrade/ab-test] Error:', error);
      res.status(500).json({ error: message });
    }
  });

  // Vite middleware in development, static files in production
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SkillForge server running at http://localhost:${PORT}`);
  });
}

startServer();
