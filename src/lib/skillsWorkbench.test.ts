import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeTagShardPath,
  lookupTagInShard,
  parseTagInputList,
  type TagShardPayload,
} from './tagGate';
import {
  analyzePromptIntent,
  analyzeRepoDiagnostics,
  calculateTokenBudget,
} from './routerEngine';
import { validatePromptOutput } from './outputContract';
import { buildWebBootstrapPrompt } from './bootstrapBuilder';
import { FALLBACK_MANIFEST, INITIAL_DESIGN_LOCKS } from './fallbackManifest';
import {
  UPGRADE_FILES,
  buildGitHubCommitBundle,
  estimateMarkdownTokens,
  validateSkillFrontmatter,
} from './aestheticUpgradePack';
import {
  CUPERTINO_DOC_ALIGNMENT_FILES,
  CUPERTINO_PERFECTION_TIERS,
  CUPERTINO_UPGRADE_FILES,
} from './cupertinoUpgradePack';
import {
  ALIGNMENT_AND_DOCS_FILES,
  CREATIVE_DOMAINS,
  MULTI_DOMAIN_UPGRADE_FILES,
} from './multiDomainPack';

test('tagGate computes exact shard paths per Tera-Dark prefix_rule and Windows reserved rule', () => {
  assert.equal(computeTagShardPath('haachama', 'characters'), 'bundle/tag-index/characters/ha.json');
  assert.equal(computeTagShardPath('artist:ciloranko', 'artists'), 'bundle/tag-index/artists/cil.json');
  assert.equal(computeTagShardPath('@wlop', 'artists'), 'bundle/tag-index/artists/wlo.json');
  assert.equal(computeTagShardPath('con', 'artists'), 'bundle/tag-index/artists/con-shard.json');
  assert.equal(computeTagShardPath('!!!weird', 'general'), 'bundle/tag-index/general/_special.json');
  assert.equal(computeTagShardPath('a-b', 'general'), 'bundle/tag-index/general/a_.json');
});

test('tagGate enforces exact -> unique alias -> ambiguous rejection -> unverified_to_nl', () => {
  const shard: TagShardPayload = {
    exact: {
      hatsune_miku: { canonical: 'hatsune_miku', count: 145000 },
    },
    aliases: {
      haachama: [{ canonical: 'akai_haato', count: 2687, origin: 'source_alias' }],
      ambiguous_name: [
        { canonical: 'char_a', count: 50 },
        { canonical: 'char_b', count: 40 },
      ],
    },
  };

  const exactRes = lookupTagInShard('Hatsune Miku', 'characters', shard);
  assert.equal(exactRes.status, 'exact');
  assert.equal(exactRes.canonical, 'hatsune_miku');

  const aliasRes = lookupTagInShard('haachama', 'characters', shard);
  assert.equal(aliasRes.status, 'alias');
  assert.equal(aliasRes.canonical, 'akai_haato');

  const ambRes = lookupTagInShard('ambiguous_name', 'characters', shard);
  assert.equal(ambRes.status, 'ambiguous');
  assert.deepEqual(ambRes.ambiguousCandidates, ['char_a', 'char_b']);

  const missRes = lookupTagInShard('unknown_oc_girl', 'characters', shard);
  assert.equal(missRes.status, 'unverified_to_nl');
  assert.equal(missRes.nlFallback, 'unknown oc girl');
});

test('parseTagInputList deduplicates comma, Chinese comma, and newline lists', () => {
  assert.deepEqual(
    parseTagInputList('haachama, hatsune_miku，\nhaachama; blue_eyes'),
    ['haachama', 'hatsune_miku', 'blue_eyes']
  );
});

test('routerEngine auto-routes NAI5 cinematic duo with small-artist-brain and PROMPT ONLY', () => {
  const route = analyzePromptIntent(
    '帮我写一条 NAI5 双人雨夜便利店抓拍，小画师审美，只要提示词'
  );
  assert.equal(route.targetModel, 'nai5');
  assert.equal(route.taskPack, 'cinematic-duo');
  assert.equal(route.mode, 'PROMPT_ONLY');
  assert.equal(route.multiCharacter, true);
  assert.ok(route.aestheticModules.includes('small-artist-brain'));
  assert.ok(route.aestheticModules.includes('japanese-cinematic-composition'));
});

test('routerEngine calculates >90% token savings vs HARNESS-FULL', () => {
  const budget = calculateTokenBudget(FALLBACK_MANIFEST, 'portrait', 'nai5', ['small-artist-brain']);
  assert.ok(budget.totalPackTokens < 20000);
  assert.ok(budget.savedPercent > 90);
});

test('outputContract flags redundant NAI5 fixed tags and banned cliches', () => {
  const checks = validatePromptOutput(
    'masterpiece, best quality, 1girl, floating clocks, chains, looking at viewer',
    {
      targetModel: 'nai5',
      includeFixedNai5Meta: false,
      multiCharacter: false,
      locks: INITIAL_DESIGN_LOCKS,
    }
  );
  const nai5Check = checks.find((c) => c.id === 'nai5-fixed-omission');
  const clicheCheck = checks.find((c) => c.id === 'anti-cliche');
  assert.equal(nai5Check?.status, 'warn');
  assert.equal(clicheCheck?.status, 'warn');
});

test('bootstrapBuilder generates SHA-pinned links and inline compact pack', () => {
  const linkPrompt = buildWebBootstrapPrompt({
    platform: 'aistudio',
    deliveryStyle: 'links',
    manifest: { ...FALLBACK_MANIFEST, commitSha: 'abcdef123456', shortSha: 'abcdef1' },
    targetModel: 'nai5',
    taskPack: 'cinematic-duo',
    mode: 'PROMPT_ONLY',
    aestheticModules: ['small-artist-brain'],
    locks: INITIAL_DESIGN_LOCKS,
    userBrief: '雨夜便利店双人',
    includeFixedNai5Meta: false,
  });

  assert.ok(linkPrompt.includes('raw.githubusercontent.com/Tera-Dark/personal-agent-skills/abcdef123456/bundle/AISTUDIO.md'));
  assert.ok(linkPrompt.includes('bundle/task-packs/cinematic-duo.md'));
  assert.ok(linkPrompt.includes('bundle/pipelines/nai5.md'));
  assert.ok(linkPrompt.includes('PROMPT ONLY'));

  const diagnostics = analyzeRepoDiagnostics(FALLBACK_MANIFEST);
  assert.ok(diagnostics.length >= 3);
});

test('aestheticUpgradePack files satisfy repo frontmatter contract and web-first token discipline', () => {
  assert.equal(UPGRADE_FILES.length, 6);
  for (const file of UPGRADE_FILES) {
    assert.ok(file.repoPath.endsWith('.md'));
    const est = estimateMarkdownTokens(file.upgradedContent);
    const maxBudget = file.repoPath.includes('task-packs/') || file.repoPath.includes('quick-card')
      ? 1200
      : 3200;
    assert.ok(est < maxBudget, `${file.id} (${est}t) exceeded tiered web-first budget (${maxBudget}t)`);
    if (file.requiresFrontmatter) {
      const check = validateSkillFrontmatter(file.upgradedContent);
      assert.equal(check.valid, true, `${file.id} missing frontmatter keys: ${check.missing.join(', ')}`);
    }
  }

  const bundle = buildGitHubCommitBundle(
    UPGRADE_FILES.map((f) => ({ repoPath: f.repoPath, content: f.upgradedContent }))
  );
  assert.ok(bundle.includes('python3 scripts/build.py'));
  assert.ok(bundle.includes('02_design/small-artist-brain/SKILL.md'));
});

test('cupertinoUpgradePack fixes all 4 beginner pain points and multiDomainPack satisfies validate_skills.py rules', () => {
  // 1. Cupertino Craft v2.1 Perfection Pack
  assert.equal(CUPERTINO_PERFECTION_TIERS.length, 4);
  assert.equal(CUPERTINO_UPGRADE_FILES.length, 5);

  const litePrompt = CUPERTINO_UPGRADE_FILES.find((f) => f.id === 'cupertino-lite-prompt');
  assert.ok(litePrompt);
  const liteBytes = new TextEncoder().encode(litePrompt.upgradedContent).byteLength;
  assert.ok(liteBytes < 12 * 1024, `LITE-PROMPT.md (${liteBytes}B) must stay lightweight under 12KB`);

  const tokensCss = CUPERTINO_UPGRADE_FILES.find((f) => f.id === 'cupertino-tokens-css');
  const ref04 = CUPERTINO_UPGRADE_FILES.find((f) => f.id === 'cupertino-ref-04');
  const ref05 = CUPERTINO_UPGRADE_FILES.find((f) => f.id === 'cupertino-ref-05');
  const starter = CUPERTINO_UPGRADE_FILES.find((f) => f.id === 'cupertino-starter-component');

  assert.ok(tokensCss?.upgradedContent.includes('--color-surface-primary: var(--surface-primary)'));
  assert.ok(tokensCss?.upgradedContent.includes('--surface-canvas: #F5F5F7'));
  assert.ok(ref04?.upgradedContent.includes('--surface-canvas'));
  assert.ok(!ref04?.upgradedContent.includes('--bg-canvas'));
  assert.ok(ref05?.upgradedContent.includes('--ease-apple-snappy'));
  assert.ok(ref05?.upgradedContent.includes('React 19'));
  assert.ok(starter?.upgradedContent.includes('export function StarterSplitView'));

  // 2. Multi-Domain Personal Prompt Album (Image / Video / Game / Music)
  assert.deepEqual(Object.keys(CREATIVE_DOMAINS).sort(), ['game', 'image', 'music', 'video']);
  assert.equal(MULTI_DOMAIN_UPGRADE_FILES.length, 7);

  const validLayers = new Set(['00_core', '01_router', '02_design', '03_prompt', '04_analysis', '05_tools', '06_evaluation']);
  for (const file of MULTI_DOMAIN_UPGRADE_FILES) {
    assert.ok(file.repoPath.endsWith('.md'));
    if (file.requiresFrontmatter) {
      const check = validateSkillFrontmatter(file.upgradedContent);
      assert.equal(check.valid, true, `${file.id} missing frontmatter keys: ${check.missing.join(', ')}`);
      const folderLayer = file.repoPath.split('/')[0];
      assert.ok(validLayers.has(folderLayer), `${file.id} has invalid layer folder: ${folderLayer}`);
      assert.ok(file.upgradedContent.includes(`layer: "${folderLayer}"`), `${file.id} metadata.layer must match folder`);
      const descLine = file.upgradedContent.split('\n').find((l) => l.startsWith('description:')) || '';
      assert.ok(!descLine.includes('<') && !descLine.includes('>'), `${file.id} description must not contain < or >`);
    }
  }
});

test('pre-commit parity: KERNEL placeholders, harness.json, project map, READMEs, and CI test anchors all align', () => {
  const allSkills = [...UPGRADE_FILES, ...MULTI_DOMAIN_UPGRADE_FILES, ...ALIGNMENT_AND_DOCS_FILES];
  const byPath = new Map(allSkills.map((f) => [f.repoPath, f.upgradedContent]));

  // 1. kernel/KERNEL.md preserves all 9 scripts/build.py placeholders + web session test anchors
  const kernel = byPath.get('kernel/KERNEL.md') || '';
  for (const token of [
    '{{VERSION}}',
    '{{BUILD_DATE}}',
    '{{MODULE_COUNT}}',
    '{{HANDSHAKE}}',
    '{{RAW_BASE}}',
    '{{MANIFEST_TABLE}}',
    '{{PIPELINE_PACK_TABLE}}',
    '{{TASK_PACK_TABLE}}',
    '{{FAILURE_POLICY_TABLE}}',
    'commits/main',
    'same SHA instead of `main`',
    'disclose unverified consistency',
    "If the user's first message includes a task, skip the handshake",
    'otherwise complete the task',
    'reuse its embedded active modules and references',
    'tag-index-unavailable',
    'evidence-based visual-taste protocol',
  ]) {
    assert.ok(kernel.includes(token), `kernel/KERNEL.md missing required token: ${token}`);
  }

  // 2. Regression anchors in small-artist-brain, quick card, director, router & L1 quickstart
  const smallArtist = byPath.get('02_design/small-artist-brain/SKILL.md') || '';
  for (const s of ['zheng-transferable-grammar.md', '铃兰', '不授权通用模式每张图加樱花', '活人互动']) {
    assert.ok(smallArtist.includes(s), `small-artist-brain missing anchor: ${s}`);
  }

  const quickCard = byPath.get('02_design/small-artist-brain/references/composition-quick-card.md') || '';
  for (const s of ['不得声称已读完整模块', 'never add props', 'Centered or quiet portraits']) {
    assert.ok(quickCard.includes(s), `composition-quick-card missing anchor: ${s}`);
  }

  const director = byPath.get('00_core/aesthetic-director-core/SKILL.md') || '';
  for (const s of ['references/visual-taste-evidence-protocol.md', '仍由本导演唯一拥有创意决定', 'N/A', '双格人物面部', '矿物/水墨淡入', '人物传', '同人']) {
    assert.ok(director.includes(s), `aesthetic-director-core missing anchor: ${s}`);
  }

  const routerSkill = byPath.get('01_router/creative-skill-router/SKILL.md') || '';
  const routerQuick = byPath.get('01_router/creative-skill-router/references/router-quickstart.md') || '';
  for (const s of ['visual-taste-evidence-protocol.md', 'evaluation-loop']) {
    assert.ok(routerSkill.includes(s), `creative-skill-router missing: ${s}`);
    assert.ok(routerQuick.includes(s), `router-quickstart missing: ${s}`);
  }
  for (const s of ['composition-quick-card.md', 'asks to read the full module', 'Other explicitly requested aesthetics load their named module', 'Never claim a file or image was read if it was not', 'FAST VARIANT changes only the named dimension', 'video-script', 'game-doc', 'music-prompt']) {
    assert.ok(routerQuick.includes(s), `router-quickstart missing: ${s}`);
  }

  // 3. harness.json valid JSON registering all 7 L2 task packs
  const harnessCfg = JSON.parse(byPath.get('harness.json') || '{}');
  assert.deepEqual(
    Object.keys(harnessCfg.knowledge_tiers.task_packs).sort(),
    ['cinematic-duo', 'concept-poster', 'fast-variant', 'game-doc', 'music-prompt', 'portrait', 'video-script']
  );

  // 4. Project map (docs/main-overview.md), README.md, and tests/test_tiered_loading.py aligned
  const mapDoc = byPath.get('docs/main-overview.md') || '';
  assert.ok(mapDoc.includes('24 个，7 层'));
  assert.ok(mapDoc.includes('cinematic-video-director') && mapDoc.includes('game-design-architect') && mapDoc.includes('ai-music-producer'));

  const pasReadme = byPath.get('README.md') || '';
  assert.ok(pasReadme.includes('## ⚡ AI bootstrap'));
  assert.ok(pasReadme.includes('电影感视频脚本') && pasReadme.includes('游戏文档开发') && pasReadme.includes('AI 音乐提示词'));

  const pyTest = byPath.get('tests/test_tiered_loading.py') || '';
  assert.ok(pyTest.includes('"video-script"') && pyTest.includes('"game-doc"') && pyTest.includes('"music-prompt"'));

  // 5. Cupertino Craft v2.1 READMEs aligned (22 files, LITE-PROMPT, StarterSplitView, zero stale #242426 / 20 份)
  assert.equal(CUPERTINO_DOC_ALIGNMENT_FILES.length, 2);
  for (const doc of CUPERTINO_DOC_ALIGNMENT_FILES) {
    assert.ok(doc.upgradedContent.includes('v2.1'), `${doc.repoPath} must specify v2.1`);
    assert.ok(doc.upgradedContent.includes('22 份'), `${doc.repoPath} must specify 22 份`);
    assert.ok(doc.upgradedContent.includes('LITE-PROMPT.md'), `${doc.repoPath} must mention LITE-PROMPT.md`);
    assert.ok(doc.upgradedContent.includes('StarterSplitView.tsx'), `${doc.repoPath} must mention StarterSplitView.tsx`);
    assert.ok(!doc.upgradedContent.includes('20 份'), `${doc.repoPath} still has stale 20 份`);
    assert.ok(!doc.upgradedContent.includes('#242426'), `${doc.repoPath} still has stale #242426`);
  }
});
