import type { ContractCheckItem, DesignLock, TargetModel } from './types';

export interface ContractValidationOptions {
  targetModel: TargetModel;
  includeFixedNai5Meta: boolean;
  multiCharacter: boolean;
  locks: DesignLock[];
}

const BANNED_CLICHES = [
  { pattern: /\b(floating\s+)?clocks?\b|\bclockwork\b/i, label: '无因果钟表 (clock/clockwork)' },
  { pattern: /\bchains?\b/i, label: '无因果链条 (chains)' },
  { pattern: /\bbutterfl(y|ies)\b/i, label: '无因果蝴蝶 (butterflies)' },
  { pattern: /\brose\s+petals?\b|\bfloating\s+roses?\b/i, label: '无因果玫瑰/花瓣 (rose petals)' },
  { pattern: /\bfloating\s+particles?\b|\bglowing\s+particles?\b/i, label: '空泛漂浮粒子 (particles)' },
  { pattern: /\b(35mm|cinematic\s+lighting|masterpiece|best\s+quality)\b/i, label: '空泛修饰词 (35mm/cinematic/quality)' },
];

export function validatePromptOutput(
  promptText: string,
  options: ContractValidationOptions
): ContractCheckItem[] {
  const checks: ContractCheckItem[] = [];
  const trimmed = promptText.trim();

  if (!trimmed) {
    return [
      {
        id: 'empty',
        label: '非空提示词检查',
        status: 'fail',
        detail: '提示词内容为空。',
      },
    ];
  }

  // 1. English-only image prompt check (excluding NAI5 section labels if any)
  const hasChinese = /[\u4e00-\u9fff]/.test(trimmed);
  checks.push({
    id: 'english-only',
    label: '英文输出契约',
    status: hasChinese ? 'warn' : 'pass',
    detail: hasChinese
      ? '检测到提示词正文混入中文字符，建议改写为纯英文视觉标签或自然语言。'
      : '提示词正文为纯英文，可直接粘贴至生图前端。',
  });

  // 2. NAI5 fixed UI omission check (2026-10-15 preference)
  if (options.targetModel === 'nai5' && !options.includeFixedNai5Meta) {
    const redundantFixed = /\b(masterpiece|best quality|very aesthetic|absurdres|newest|year 202\d)\b|artist:|negative\s*prompt/i.test(
      trimmed
    );
    checks.push({
      id: 'nai5-fixed-omission',
      label: 'NAI5 界面固定词省略',
      status: redundantFixed ? 'warn' : 'pass',
      detail: redundantFixed
        ? '检测到画师串、质量词、年份或 Negative 字段；按你 2026-10-15 的 NAI5 固定设置默认应省略。'
        : '已遵循 NAI5 习惯：省略界面固定的画师串、质量词与 Negative，保持精简。',
    });
  }

  // 3. Cross-model syntax isolation
  if (options.targetModel === 'moss' || options.targetModel === 'moss-tags') {
    const hasNaiSyntax = /character\s*1\s*:|base\s*prompt\s*:|\|\s*char/i.test(trimmed);
    checks.push({
      id: 'model-syntax-isolation',
      label: 'MOSS 语法隔离',
      status: hasNaiSyntax ? 'fail' : 'pass',
      detail: hasNaiSyntax
        ? '检测到 NAI5 分角色分隔语法混入 MOSS 输出，请合并为单段 Caption 或逗号 Tags。'
        : '无跨模型语法污染，符合 MOSS 单段格式规范。',
    });
  } else if (options.targetModel === 'nai5' && options.multiCharacter) {
    const hasMultiStructure = /(base|character\s*1|char\s*1)/i.test(trimmed);
    checks.push({
      id: 'nai5-multi-char',
      label: 'NAI5 多人分角色结构',
      status: hasMultiStructure ? 'pass' : 'warn',
      detail: hasMultiStructure
        ? '已按 NAI5 多人规范区分 Base 与 Character 区块，减少人物特征串色。'
        : '当前为双人场景，建议区分 Base + Character 1 / Character 2 字段以防发色与服装互相污染。',
    });
  }

  // 4. Anti-cliché / high-frequency ban guard
  const activeAvoidAndLocksText = options.locks
    .filter((l) => l.active && l.category !== 'avoid')
    .map((l) => l.label.toLowerCase())
    .join(' ');

  const hitCliches = BANNED_CLICHES.filter(
    (item) => item.pattern.test(trimmed) && !item.pattern.test(activeAvoidAndLocksText)
  );
  checks.push({
    id: 'anti-cliche',
    label: '高频审美禁区检查',
    status: hitCliches.length > 0 ? 'warn' : 'pass',
    detail:
      hitCliches.length > 0
        ? `命中高频禁区词：${hitCliches.map((c) => c.label).join('、')}。若无明确视觉因果建议剔除。`
        : '未发现无因果钟表、链条、蝴蝶、玫瑰、漂浮粒子或空泛修饰词。',
  });

  // 5. Verified tag & lock count summary
  const activeTagLocks = options.locks.filter((l) => l.active && l.category === 'tag');
  if (activeTagLocks.length > 0) {
    const missingTags = activeTagLocks.filter(
      (lock) => !trimmed.toLowerCase().includes(lock.label.toLowerCase().replace(/_/g, ' ')) &&
        !trimmed.toLowerCase().includes(lock.label.toLowerCase())
    );
    checks.push({
      id: 'tag-lock-preservation',
      label: '已核验标签锁定保留',
      status: missingTags.length > 0 ? 'warn' : 'pass',
      detail:
        missingTags.length > 0
          ? `以下锁定标签未在正文直接出现：${missingTags.map((m) => m.label).join(', ')}。`
          : `全部 ${activeTagLocks.length} 个锁定标签均已保留在提示词中。`,
    });
  }

  return checks;
}
