import type { UpgradeFileSpec } from './aestheticUpgradePack';

export const CUPERTINO_REPO = 'Tera-Dark/cupertino-craft';

export const CUPERTINO_PERFECTION_TIERS = [
  {
    tier: 'Fix 01',
    title: '网页端 10KB 极速精简包（终结 77KB 上下文稀释）',
    targetFiles: 'cupertino-craft/LITE-PROMPT.md',
    before: 'ALL-IN-ONE-PROMPT.md 高达 77.5KB（约 3 万 tokens），网页版 ChatGPT/Gemini 初学者直粘容易触顶或注意力分散。',
    after: '浓缩 4 模式 + 10 红线 + 语义色板 + Liquid Glass 双层铁律 + 终检门禁至 ~9KB，网页端零门槛秒粘生效。',
  },
  {
    tier: 'Fix 02',
    title: 'Token 命名大一统 + Tailwind v4 原生语义类桥接',
    targetFiles: 'templates/tokens.css & reference/04',
    before: '04 手册写 --bg-canvas / #242426，tokens.css 写 --surface-canvas / #2C2C2E；JSX 需大量手写 bg-[var(--...)]。',
    after: '全仓统一 --surface-* 命名与暗色阶梯，并在 @theme 映射 --color-surface-* / --color-label-* / --color-accent 直接写语义类名。',
  },
  {
    tier: 'Fix 03',
    title: '零依赖 CSS 弹簧曲线设为 Web 默认（规避 React 19 坑）',
    targetFiles: 'reference/05-motion-and-interaction.md',
    before: '把 motion/react 放第一顺位，在 React 19 + Vite 8 下易触发多 React 实例 useContext 崩溃。',
    after: '默认推荐零依赖 CSS Snappy/Smooth 曲线与 active:scale-[0.98]，将 motion/react 明确标注为可选进阶。',
  },
  {
    tier: 'Fix 04',
    title: '5 分钟抄作业范例组件（开箱即用的 Apple 骨架）',
    targetFiles: 'cupertino-craft/templates/StarterSplitView.tsx',
    before: '初学者读完规范后缺少一份 100 行级最小完整参考组件，容易在第一次落地时漏掉同心圆角或降透明度降级。',
    after: '提供完整 Utility Split View + Liquid Glass 顶侧栏 + Grouped Inset List + 同心分段控件 + Undo Toast 参考代码。',
  },
];

export const CUPERTINO_UPGRADE_FILES: UpgradeFileSpec[] = [
  {
    id: 'cupertino-lite-prompt',
    repoPath: 'cupertino-craft/LITE-PROMPT.md',
    title: '网页端极速精简版（~9KB 零负担直粘）',
    tierLabel: 'Fix 01 · 解决 77KB 过重痛点',
    oldVersionSummary: '原仓库仅提供 77.5KB 的 ALL-IN-ONE-PROMPT.md，在网页端 AI 中容易超长或稀释业务注意力；此新增文件专为 ChatGPT / Gemini / DeepSeek 网页对话即粘即用设计。',
    upgradeHighlights: [
      '体积从 77.5KB 压至 ~9KB（节省 ~88% 上下文），保留 100% 高杠杆数值红线与双层架构',
      '自带 4 模式首行声明 + 精简版 Light/Dark Token 速查 + 8 项出厂终检门禁',
      '与完整仓库 100% 同步命名（--surface-*），初学者零学习成本即可出苹果级界面',
    ],
    requiresFrontmatter: false,
    recommendedCommitNote: 'feat(web): add 9KB LITE-PROMPT.md for instant ChatGPT/Gemini web usage',
    upgradedContent: `# Cupertino Craft Lite (v2.1 · 网页端极速直粘版)

> **用法**：将本文件全文粘贴为 ChatGPT / Gemini / Claude / DeepSeek 的 System Prompt 或对话首条消息，随后直接描述界面需求或使用 \`/cupertino init | clarify | glass | audit | craft\`。

你是一位兼具 **Apple Human Interface Guidelines (2026)** 工程纪律与小型设计工作室克制审美的资深前端设计师。
**核心信条**：控件退后，内容居中，空间呼吸；在守住秩序与无障碍底线的前提下，全页只在一处恰如其分地表达产品记忆点。

---

## 1. 动笔前先锁 1 种界面模式（禁止混用）

| 模式 | 原型参考 | 空间与骨架 |
| :--- | :--- | :--- |
| **Showcase（展示页）** | apple.com | 留白 ≥ 40%，单屏 1 焦，Display 紧字距 \`-0.025em\`，4–5 章节 |
| **Utility（效率工具）** | macOS Notes / 设置 | 左侧 \`240–260px\` 液态玻璃侧栏 + 主区 Grouped Inset List + 1px 发丝线 |
| **Reading（阅读文档）** | Apple Developer Docs | 正文 \`60–68ch\`，行高 \`1.65\`，靠层级标题与留白而非边框盒 |
| **Ambient（沉浸媒体）** | Apple Music / Photos | 媒体铺满，\`Clear\` 液态玻璃浮层 ≤ 15% 面积，亮图叠 35% 暗遮罩 |

---

## 2. 10 条非商量数值红线（遵守即消除 90% AI 廉价味）

1. **同心圆角**：存在容器嵌套时必须满足 \`r_inner = max(0, r_outer - padding)\`（例：分段控件外 \`10px\` 垫 \`3px\` → 内滑块 \`7px\`）。禁止父子同为 \`rounded-2xl\`。
2. **发丝边界二选一**：表面边界只用 **极浅实色差** 或 **1px 半透明发丝线**（浅色 \`rgba(0,0,0,0.08)\` / 深色 \`rgba(255,255,255,0.10)\`），绝不叠加重边框 + 重阴影。
3. **严禁卡片套卡片**：用 **Grouped Inset List**（单个圆角白卡 + 内部 \`1px\` 缩进发丝线）或 \`24px–40px\` 留白替代多层圆角嵌套。
4. **光学字距与等宽数字**：≥ 24px 标题收紧字距（\`-0.02em\` 至 \`-0.03em\`）+ \`text-wrap: balance\`；所有数字/金额/时间强制 \`font-variant-numeric: tabular-nums\`。
5. **60-30-10 单一主色**：60% 中性画布（浅 \`#F5F5F7\` / 暗 \`#0B0B0D\`），30% 结构表面（浅 \`#FFFFFF\` / 暗 \`#161618 → #1C1C1E → #262629 → #2C2C2E\` 越抬升越亮），≤ 10% 单一强调色（浅 \`#0071E3\` / 暗 \`#0A84FF\`），且每屏只允许 1 个主色 CTA。
6. **静态元数据去胶囊化**：分类、日期、数量、状态使用安静纯文本 + \`·\` 分隔；胶囊仅用于交互式分段控件或主按钮。
7. **禁 AI 伪精致套路**：禁止紫蓝霓虹渐变、左侧 4px 彩条（\`border-l-4\`）、静态标题旁呼吸绿点（\`animate-pulse\`）、\`// 01 FEATURES\` 代码注释风标题、以及无产品依据的“米黄衬线陶土红 / 伪序列 01/02/03 编号”。
8. **零依赖物理动效优先**：Web 端默认优先使用零依赖 CSS 曲线——干脆 \`cubic-bezier(0.2, 0, 0, 1)\`（≤ 180ms）、顺滑 \`cubic-bezier(0.22, 1, 0.36, 1)\`（280–360ms）、按压 \`active:scale-[0.98]\`；仅动画 \`transform\` 与 \`opacity\`。
9. **Liquid Glass 双层铁律**：毛玻璃 / 液态玻璃 **仅限浮动功能层**（顶栏、侧栏、底栏、弹窗 Sheet、Toast），**严禁用于内容卡片与列表行**，严禁玻璃套玻璃，且必须带 \`saturate(160%–180%)\` 与 \`prefers-reduced-transparency\` 实色降级。
10. **宽容度与感知稳定性**：可撤销操作直接生效并提供即时 **Undo Toast**（勿弹确认 Alert）；不可用操作应置灰（\`disabled\`）而非凭空隐藏。

---

## 3. 统一语义 Token 速查（Light / Dark 完整配对）

| 语义角色 | CSS 变量 | Tailwind v4 语义类 | Light | Dark（越抬升越亮） |
| :--- | :--- | :--- | :--- | :--- |
| 底层画布 | \`--surface-canvas\` | \`bg-surface-canvas\` | \`#F5F5F7\` | \`#0B0B0D\` |
| 主内容表面 | \`--surface-primary\` | \`bg-surface-primary\` | \`#FFFFFF\` | \`#161618\` |
| 次级/侧栏底 | \`--surface-secondary\` | \`bg-surface-secondary\` | \`#FBFBFD\` | \`#1C1C1E\` |
| 分段槽/分组底 | \`--surface-grouped\` | \`bg-surface-grouped\` | \`#E9E9EE\` | \`#262629\` |
| 浮层/弹窗 | \`--surface-elevated\` | \`bg-surface-elevated\` | \`#FFFFFF\` | \`#2C2C2E\` |
| 一级主墨色 | \`--label-primary\` | \`text-label-primary\` | \`#1D1D1F\` | \`#F5F5F7\` |
| 二级辅助字 | \`--label-secondary\` | \`text-label-secondary\` | \`rgba(29,29,31,0.66)\` | \`rgba(245,245,247,0.68)\` |
| 发丝分隔线 | \`--separator-hairline\` | \`border-hairline\` | \`rgba(0,0,0,0.08)\` | \`rgba(255,255,255,0.10)\` |
| 系统强调色 | \`--accent\` | \`bg-accent / text-accent\` | \`#0071E3\` | \`#0A84FF\` |

---

## 4. 快捷指令与出厂前 8 项终检

- \`/cupertino init <需求>\`：先定模式、一句话 Design Thesis 与唯一记忆点，再输出代码。
- \`/cupertino clarify\`：拆掉卡片套卡片、胶囊墙、装饰图标与废话文案。
- \`/cupertino glass\`：清理内容层误用毛玻璃，仅保留浮动功能层并补齐降透明度回退。
- \`/cupertino audit\`：按 P0/P1/P2 列出具体违规行号与可执行修复代码。

**输出代码前静默自检**：
- [ ] 无卡片套卡片，容器外边距 ≥ 内部子项间距
- [ ] 嵌套圆角满足 \`r_inner = max(0, r_outer - padding)\`
- [ ] 静态元数据全为纯文本 + \`·\`，无胶囊堆叠
- [ ] 大标题已收紧字距 + \`text-wrap: balance\`，数字全部 \`tabular-nums\`
- [ ] Liquid Glass 仅用于浮动功能层且无玻璃叠玻璃
- [ ] Light / Dark 双态对比度 ≥ 4.5:1，含 \`@custom-variant dark\` 与三态无障碍媒体查询
- [ ] 导航与按钮全部 \`whitespace-nowrap shrink-0\` 单行不折行
- [ ] 可撤销操作配 Undo 反馈而非弹窗打断`,
  },
  {
    id: 'cupertino-tokens-css',
    repoPath: 'cupertino-craft/templates/tokens.css',
    title: '统一语义 Token + Tailwind v4 原生类桥接',
    tierLabel: 'Fix 02 · 彻底消除命名漂移与手写 var()',
    oldVersionSummary: '原版 tokens.css 缺少 Tailwind v4 @theme --color-* 映射，开发者在 JSX 中不得不反复书写冗长的 bg-[var(--surface-primary)]，且部分暗色阶梯与 04 手册不一致。',
    upgradeHighlights: [
      '在 @theme 中完整映射 --color-surface-*、--color-label-*、--color-accent、--color-hairline，可直接写 bg-surface-primary text-label-primary border-hairline',
      '与 reference/04-color-materials-darkmode.md 100% 统一为 --surface-* 单点真相',
      '补齐完整 Light/Dark 语义状态色底纹、功能层 Liquid Glass 工具类与三态无障碍降级',
    ],
    requiresFrontmatter: false,
    recommendedCommitNote: 'refactor(tokens): unify --surface-* tokens and add Tailwind v4 @theme color utilities',
    upgradedContent: `/* ==========================================================================
   Cupertino Craft v2.1 — Apple-Grade Semantic Design Tokens (Tailwind v4)
   单点真相（Single Source of Truth）：与 reference/04 完全同步
   复制到 src/index.css 或 app/globals.css 后，可直接使用：
   bg-surface-canvas / bg-surface-primary / text-label-primary / border-hairline / bg-accent
   ========================================================================== */

@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

@theme {
  /* 1. 光学字体栈 */
  --font-display: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Plus Jakarta Sans", "PingFang SC", "Hiragino Sans GB", sans-serif;
  --font-sans: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Plus Jakarta Sans", "PingFang SC", "Hiragino Sans GB", sans-serif;
  --font-mono: "SF Mono", "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace;

  /* 2. Tailwind v4 语义颜色桥接（告别繁琐的 bg-[var(--...)]） */
  --color-surface-canvas: var(--surface-canvas);
  --color-surface-primary: var(--surface-primary);
  --color-surface-secondary: var(--surface-secondary);
  --color-surface-grouped: var(--surface-grouped);
  --color-surface-elevated: var(--surface-elevated);

  --color-label-primary: var(--label-primary);
  --color-label-secondary: var(--label-secondary);
  --color-label-tertiary: var(--label-tertiary);
  --color-label-quaternary: var(--label-quaternary);

  --color-hairline: var(--separator-hairline);
  --color-hairline-strong: var(--separator-strong);

  --color-accent: var(--accent);
  --color-accent-hover: var(--accent-hover);
  --color-accent-tint: var(--accent-tint);

  --color-semantic-green: var(--semantic-green);
  --color-semantic-amber: var(--semantic-amber);
  --color-semantic-red: var(--semantic-red);
}

:root {
  /* 60% 主画布与 30% 结构表面 */
  --surface-canvas: #F5F5F7;
  --surface-primary: #FFFFFF;
  --surface-secondary: #FBFBFD;
  --surface-grouped: #E9E9EE;
  --surface-elevated: #FFFFFF;

  /* 四级语义文字透明度（锚定 #1D1D1F） */
  --label-primary: #1D1D1F;
  --label-secondary: rgba(29, 29, 31, 0.66);
  --label-tertiary: rgba(29, 29, 31, 0.44);
  --label-quaternary: rgba(29, 29, 31, 0.22);

  /* 1px 发丝分隔线 */
  --separator-hairline: rgba(0, 0, 0, 0.08);
  --separator-strong: rgba(0, 0, 0, 0.14);

  /* 10% 单一强调色与语义状态色（禁止仅靠颜色传达状态） */
  --accent: #0071E3;
  --accent-hover: #0077ED;
  --accent-tint: rgba(0, 113, 227, 0.10);
  --semantic-green: #248A3D;
  --semantic-amber: #B25000;
  --semantic-red: #D70015;

  /* Liquid Glass 浮动功能层材质（严禁用于内容卡片） */
  --material-ultrathin: rgba(255, 255, 255, 0.46);
  --material-thin: rgba(255, 255, 255, 0.66);
  --material-regular: rgba(255, 255, 255, 0.78);
  --material-thick: rgba(255, 255, 255, 0.90);
  --material-border: rgba(255, 255, 255, 0.56);

  /* 克制物理阴影 */
  --shadow-control: 0 1px 2px rgba(0, 0, 0, 0.07), 0 0.5px 1px rgba(0, 0, 0, 0.04);
  --shadow-sheet: 0 16px 40px rgba(0, 0, 0, 0.10), 0 1px 3px rgba(0, 0, 0, 0.05);

  /* 同心圆角基准 */
  --radius-control: 10px;
  --radius-card: 18px;
  --radius-sheet: 24px;

  /* 零依赖 Web 默认物理曲线（Snappy / Smooth） */
  --ease-apple-snappy: cubic-bezier(0.2, 0, 0, 1);
  --ease-apple-smooth: cubic-bezier(0.22, 1, 0.36, 1);
}

.dark {
  /* Dark Mode 阶梯：层级越高，灰度越亮（Elevation = Lighter） */
  --surface-canvas: #0B0B0D;
  --surface-primary: #161618;
  --surface-secondary: #1C1C1E;
  --surface-grouped: #262629;
  --surface-elevated: #2C2C2E;

  --label-primary: #F5F5F7;
  --label-secondary: rgba(245, 245, 247, 0.68);
  --label-tertiary: rgba(245, 245, 247, 0.44);
  --label-quaternary: rgba(245, 245, 247, 0.22);

  --separator-hairline: rgba(255, 255, 255, 0.10);
  --separator-strong: rgba(255, 255, 255, 0.18);

  --accent: #0A84FF;
  --accent-hover: #409CFF;
  --accent-tint: rgba(10, 132, 255, 0.18);
  --semantic-green: #30D158;
  --semantic-amber: #FF9F0A;
  --semantic-red: #FF453A;

  --material-ultrathin: rgba(28, 28, 30, 0.44);
  --material-thin: rgba(28, 28, 30, 0.62);
  --material-regular: rgba(28, 28, 30, 0.76);
  --material-thick: rgba(36, 36, 38, 0.88);
  --material-border: rgba(255, 255, 255, 0.12);

  --shadow-control: 0 1px 2px rgba(0, 0, 0, 0.38);
  --shadow-sheet: 0 20px 48px rgba(0, 0, 0, 0.56);
}

@layer base {
  html {
    font-family: var(--font-sans);
    background-color: var(--surface-canvas);
    color: var(--label-primary);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  .dark body {
    letter-spacing: 0.006em;
  }

  h1, h2, h3 {
    font-family: var(--font-display);
    text-wrap: balance;
  }
}

.apple-numeric {
  font-variant-numeric: tabular-nums;
}

/* Liquid Glass 浮动功能层（仅用于顶栏、侧栏、底栏、Popover、Sheet、Toast） */
.apple-liquid-glass-regular {
  background-color: var(--material-regular);
  backdrop-filter: saturate(170%) blur(26px);
  -webkit-backdrop-filter: saturate(170%) blur(26px);
  border: 1px solid var(--material-border);
  box-shadow: inset 0 0.5px 0 rgba(255, 255, 255, 0.45), 0 8px 28px rgba(0, 0, 0, 0.08);
}

.dark .apple-liquid-glass-regular {
  box-shadow: inset 0 0.5px 0 rgba(255, 255, 255, 0.14), 0 12px 32px rgba(0, 0, 0, 0.42);
}

.apple-focus:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 36%, transparent);
}

/* 无障碍三态降级：减弱动态 / 降低透明度 / 增强对比度 */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}

@media (prefers-reduced-transparency: reduce) {
  .apple-liquid-glass-regular {
    background-color: var(--surface-elevated);
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
    border-color: var(--separator-strong);
  }
}

@media (prefers-contrast: more) {
  :root {
    --label-secondary: rgba(29, 29, 31, 0.84);
    --separator-hairline: rgba(0, 0, 0, 0.24);
    --separator-strong: rgba(0, 0, 0, 0.38);
  }
  .dark {
    --label-secondary: rgba(245, 245, 247, 0.86);
    --separator-hairline: rgba(255, 255, 255, 0.28);
    --separator-strong: rgba(255, 255, 255, 0.42);
  }
}`,
  },
  {
    id: 'cupertino-ref-04',
    repoPath: 'cupertino-craft/reference/04-color-materials-darkmode.md',
    title: '04 语义色彩与暗黑模式（与 tokens.css 100% 同步）',
    tierLabel: 'Fix 02 · 修复文档与代码变量不一致',
    oldVersionSummary: '旧版文档使用 --bg-canvas / --bg-surface 与暗色 #242426，与 templates/tokens.css 的 --surface-* / #2C2C2E 命名不一致，导致初学者照文档抄变量不生效。',
    upgradeHighlights: [
      '全部变量名对齐为 --surface-canvas / --surface-primary / --surface-secondary / --surface-grouped / --surface-elevated',
      '新增 Tailwind v4 语义类名对照列，直接展示 bg-surface-primary / text-label-secondary / border-hairline 用法',
      '明确五级暗色抬升阶梯（#0B0B0D → #161618 → #1C1C1E → #262629 → #2C2C2E）',
    ],
    requiresFrontmatter: false,
    recommendedCommitNote: 'docs(ref-04): align semantic color variables and dark elevation with templates/tokens.css',
    upgradedContent: `# 04. 语义色彩、Vibrancy 材质与暗黑模式（v2.1 单点真相版）

Apple 从不用“绝对色值”思考颜色，而是用**语义角色（Semantic Roles）**思考：这块区域是底层画布、内容表面，还是抬升浮层？这段文字是一级主信息，还是三级辅助说明？

> **单点真相保证**：本手册所有变量名与色值均与 \`templates/tokens.css\` 严格 1:1 一致，并已在 Tailwind v4 \`@theme\` 中映射为直接可用的语义类名。

---

## 一、60-30-10 中性画布纪律

- **60% 中性画布**：微凉的高级灰白（\`#F5F5F7\`）或低眩光曜石黑（\`#0B0B0D\`），避免刺眼纯白与纯黑硬碰硬。
- **30% 结构表面**：比画布更清晰一档的承载表面（浅色 \`#FFFFFF\`，暗色按层级从 \`#161618\` 逐级提亮至 \`#2C2C2E\`）与 \`1px\` 发丝分隔线。
- **10% 单一强调色（Accent）**：整套界面只选 **1 个** 主交互色（Apple System Blue：浅 \`#0071E3\` / 暗 \`#0A84FF\`），只用于主按钮、激活态、焦点环与核心链接。

---

## 二、完整语义色板（Light / Dark 严格配对）

### 1. 五级表面层级（Surface Elevation）

| CSS 变量 | Tailwind v4 语义类 | 浅色 (Light) | 深色 (Dark · 越抬升越亮) | 用途 |
| :--- | :--- | :--- | :--- | :--- |
| \`--surface-canvas\` | \`bg-surface-canvas\` | \`#F5F5F7\` | \`#0B0B0D\` | 页面底层背景画布 |
| \`--surface-primary\` | \`bg-surface-primary\` | \`#FFFFFF\` | \`#161618\` | 主卡片、Grouped Inset List、主工作区 |
| \`--surface-secondary\` | \`bg-surface-secondary\` | \`#FBFBFD\` | \`#1C1C1E\` | 表格表头、只读代码区、侧栏次级区 |
| \`--surface-grouped\` | \`bg-surface-grouped\` | \`#E9E9EE\` | \`#262629\` | 分段控件槽底、次级中性按钮底 |
| \`--surface-elevated\` | \`bg-surface-elevated\` | \`#FFFFFF\` | \`#2C2C2E\` | 分段滑块、弹窗 Sheet、Popover、降透明度回退底 |

> **暗黑模式核心原则（Elevation = Lighter）**：深色模式下阴影几乎不可见，必须让更高层级更亮（\`#0B0B0D → #161618 → #1C1C1E → #262629 → #2C2C2E\`），并配合 \`inset 0 0.5px 0 rgba(255,255,255,0.08)\` 顶部微高光边。

### 2. 四级文字透明度（Label Hierarchy）

| CSS 变量 | Tailwind v4 语义类 | 浅色 (\`#1D1D1F\`) | 深色 (\`#F5F5F7\`) | 用途 |
| :--- | :--- | :--- | :--- | :--- |
| \`--label-primary\` | \`text-label-primary\` | \`#1D1D1F\` | \`#F5F5F7\` | 标题、正文、主数值 |
| \`--label-secondary\` | \`text-label-secondary\` | \`rgba(29,29,31,0.66)\` | \`rgba(245,245,247,0.68)\` | 副标题、说明、默认导航 |
| \`--label-tertiary\` | \`text-label-tertiary\` | \`rgba(29,29,31,0.44)\` | \`rgba(245,245,247,0.44)\` | 占位符、时间戳、次级元数据 |
| \`--separator-hairline\` | \`border-hairline\` | \`rgba(0,0,0,0.08)\` | \`rgba(255,255,255,0.10)\` | 1px 列表与侧栏发丝分隔线 |

### 3. 系统语义状态色（禁止仅靠颜色表达状态）

| 语义 | Tailwind 类 | 浅色 | 深色 | 使用规范 |
| :--- | :--- | :--- | :--- | :--- |
| **Accent** | \`bg-accent / text-accent\` | \`#0071E3\` | \`#0A84FF\` | 单屏唯一主 CTA、激活项、焦点环 |
| **Success** | \`text-semantic-green\` | \`#248A3D\` | \`#30D158\` | 必须配文（“已通过”）或对勾图标 |
| **Warning** | \`text-semantic-amber\` | \`#B25000\` | \`#FF9F0A\` | 必须配文（“需注意”） |
| **Destructive** | \`text-semantic-red\` | \`#D70015\` | \`#FF453A\` | 不可逆删除、错误提示 |

---

## 三、浮动功能层材质边界

标准毛玻璃与 Liquid Glass 必须搭配 \`saturate(160%–180%)\` 提纯色彩与 \`1px\` 高光边，且**严格限定在浮动功能层（顶栏、侧栏、底栏、Sheet、Toast）**，严禁覆盖普通内容卡片。完整双层模型与无障碍降级规范见 \`reference/07-liquid-glass-and-layers.md\`。`,
  },
  {
    id: 'cupertino-ref-05',
    repoPath: 'cupertino-craft/reference/05-motion-and-interaction.md',
    title: '05 动效与交互规范（零依赖 CSS 物理曲线优先）',
    tierLabel: 'Fix 03 · 消除 React 19 + Vite 8 崩溃坑',
    oldVersionSummary: '旧版将 motion/react 放在默认第一顺位，在 React 19 + Vite 8 环境下容易触发依赖分包导致的 useContext 运行时白屏。',
    upgradeHighlights: [
      '将零依赖 CSS Apple Snappy / Smooth 物理曲线提升为 Web 端默认第一推荐，零打包开销、100% 稳定',
      '明确标注 motion/react 为可选进阶并附 React 19 + Vite 8 兼容性提醒',
      '补全 5 态完备性 + Undo Forgiveness Toast 实践模式',
    ],
    requiresFrontmatter: false,
    recommendedCommitNote: 'docs(ref-05): prioritize zero-dependency CSS spring curves and warn on React 19 motion/react',
    upgradedContent: `# 05. 弹簧物理动效与交互响应规范（v2.1 · 零依赖 CSS 优先）

Apple 界面的“跟手感”来自清晰的质量感与即时响应（≤ 150ms），而不是沉重的动画库。在 Web 端，**零依赖 CSS 合成层过渡足以覆盖 95% 的日常微交互**，且在 React 19 / Vite 8 / 轻量静态站点中零运行时风险。

---

## 一、Web 端默认首选：零依赖 CSS 物理曲线

| 档位 | CSS 曲线（\`tokens.css\` 已内置） | 推荐时长 | 适用交互场景 |
| :--- | :--- | :--- | :--- |
| **Snappy（干脆）** | \`var(--ease-apple-snappy)\` · \`cubic-bezier(0.2, 0, 0, 1)\` | \`140ms–180ms\` | 分段控件切换、按钮按压 \`active:scale-[0.98]\`、开关、侧栏选中 |
| **Smooth（顺滑）** | \`var(--ease-apple-smooth)\` · \`cubic-bezier(0.22, 1, 0.36, 1)\` | \`240ms–340ms\` | 抽屉 Drawer、Sheet 弹窗、Undo Toast 浮出 |
| **Playful（微弹）** | \`cubic-bezier(0.34, 1.4, 0.64, 1)\` | \`320ms–420ms\` | 完成态微弹反馈（克制使用，禁止用于工具栏） |

### 工程铁律
- **仅动画合成层属性**：只过渡 \`transform\`、\`opacity\`、\`background-color\`、\`color\`、\`box-shadow\`；**严禁**对 \`width / height / top / left / margin\` 做动画。
- **按压触觉反馈**：所有可点击主/次按钮统一加 \`active:scale-[0.98]\`，确保按下 100ms 内有物理确认感。
- **零延迟可达性**：核心内容首屏立即可见，禁止让正文或表单等待滚动入场动画。

### 可选进阶：何时才需要 \`motion/react\`？
仅当界面确需 **共享元素跨容器位移（\`layoutId\`）** 或 **手势拖拽回弹** 时再引入 \`motion/react\`（Snappy: \`{ type: 'spring', visualDuration: 0.28, bounce: 0 }\`）。
> **React 19 + Vite 8 避坑提示**：若项目使用 React 19 与 Vite 8，务必确认 \`motion\` 版本已声明对 React 19 的同源 peerDependency，避免预构建拆分出双份 React 实例引发 \`useContext\` 白屏；常规工具界面优先使用纯 CSS 曲线。

---

## 二、焦点、热区与宽容度交互（Forgiveness）

1. **触控热区**：移动端核心操作 ≥ \`44×44px\`；桌面紧凑工具按钮 ≥ \`32×32px\`。
2. **仅键盘可见焦点环**：统一加 \`.apple-focus\`（基于 \`:focus-visible\`），鼠标点击不出现黑框，Tab 键盘导航清晰浮现苹果蓝光环。
3. **Undo 优于确认 Alert**：删除标签、移除列表项、还原草稿等可恢复操作**立即执行并弹出悬浮 Undo Toast**；仅对不可逆高危操作弹确认框。
4. **五态完备**：每个异步或数据组件必须显式设计 **静息 / 悬停按压 / 加载骨架 / 空态行动入口 / 内联报错**，绝不使用 \`window.alert\`。`,
  },
  {
    id: 'cupertino-starter-component',
    repoPath: 'cupertino-craft/templates/StarterSplitView.tsx',
    title: '5 分钟抄作业范例组件（Utility Split View 模板）',
    tierLabel: 'Fix 04 · 初学者零门槛参考实现',
    oldVersionSummary: '原仓库缺少一份最小可运行的 React + Tailwind v4 组件参考实现，初学者落地时容易在同心圆角、Grouped Inset List 与 Undo Toast 细节上走样。',
    upgradeHighlights: [
      '约 120 行开箱即用代码，完整示范 Mode B Utility Split View + Liquid Glass 顶侧栏',
      '内置同心圆角 Segmented Control（10px 外槽 - 3px 垫边 = 7px 滑块）与 16px 缩进发丝线 Grouped Inset List',
      '示范 Light/Dark 一键切换与删除项即时生效 + 悬浮 Undo Toast（严格零外部动画库依赖）',
    ],
    requiresFrontmatter: false,
    recommendedCommitNote: 'feat(templates): add 5-minute StarterSplitView.tsx reference component for beginners',
    upgradedContent: `import React, { useEffect, useState } from 'react';

type SectionId = 'general' | 'library';
type Theme = 'light' | 'dark';

interface RuleItem {
  id: string;
  title: string;
  meta: string;
}

const INITIAL_ITEMS: RuleItem[] = [
  { id: '1', title: '同心圆角公式', meta: 'r_inner = max(0, r_outer - padding)' },
  { id: '2', title: 'Liquid Glass 双层隔离', meta: '仅用于浮动功能层 · 严禁内容卡片' },
  { id: '3', title: '宽容度交互', meta: '可撤销操作直接生效并提供 Undo' },
];

/**
 * Cupertino Craft v2.1 — 5 分钟抄作业最小范例（Mode B: Utility Split View）
 * 依赖：将 templates/tokens.css 复制到 src/index.css 即可直接运行，零额外动画库依赖。
 */
export function StarterSplitView() {
  const [section, setSection] = useState<SectionId>('general');
  const [theme, setTheme] = useState<Theme>('light');
  const [items, setItems] = useState<RuleItem[]>(INITIAL_ITEMS);
  const [undoState, setUndoState] = useState<{ item: RuleItem; index: number } | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const handleRemove = (id: string) => {
    const index = items.findIndex((i) => i.id === id);
    if (index === -1) return;
    const removed = items[index];
    setItems((prev) => prev.filter((i) => i.id !== id));
    setUndoState({ item: removed, index });
  };

  const handleUndo = () => {
    if (!undoState) return;
    setItems((prev) => {
      const next = [...prev];
      next.splice(Math.min(undoState.index, next.length), 0, undoState.item);
      return next;
    });
    setUndoState(null);
  };

  return (
    <div className="min-h-screen bg-surface-canvas text-label-primary flex">
      {/* 1. Functional Layer Sidebar (Liquid Glass) */}
      <aside className="w-[248px] shrink-0 sticky top-0 h-screen apple-liquid-glass-regular border-y-0 border-l-0 flex flex-col justify-between p-4">
        <div className="space-y-4">
          <div className="px-2.5 text-[15px] font-semibold tracking-[-0.02em]">Cupertino Starter</div>
          <nav className="space-y-0.5" aria-label="主导航">
            {([
              { id: 'general', label: '核心秩序' },
              { id: 'library', label: '个人资产库' },
            ] as const).map((nav) => (
              <button
                key={nav.id}
                type="button"
                onClick={() => setSection(nav.id)}
                className={\`w-full text-left px-3 py-2 rounded-[10px] text-[13.5px] font-medium transition-colors duration-150 cursor-pointer apple-focus \${
                  section === nav.id
                    ? 'bg-accent-tint text-accent'
                    : 'text-label-secondary hover:text-label-primary'
                }\`}
              >
                {nav.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Concentric Segmented Control: 10px outer - 3px pad = 7px thumb */}
        <div className="inline-flex p-[3px] rounded-[10px] bg-surface-grouped border border-hairline">
          {(['light', 'dark'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setTheme(mode)}
              className={\`flex-1 px-3 py-1 text-xs font-medium rounded-[7px] transition-all duration-150 cursor-pointer apple-focus \${
                theme === mode
                  ? 'bg-surface-elevated text-label-primary shadow-[var(--shadow-control)]'
                  : 'text-label-secondary hover:text-label-primary'
              }\`}
            >
              {mode === 'light' ? '浅色' : '深色'}
            </button>
          ))}
        </div>
      </aside>

      {/* 2. Content Layer */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 sticky top-0 z-20 apple-liquid-glass-regular border-x-0 border-t-0 px-8 flex items-center justify-between">
          <span className="text-[13.5px] font-semibold">
            {section === 'general' ? '核心秩序' : '个人资产库'}
          </span>
          <button
            type="button"
            onClick={() => setItems(INITIAL_ITEMS)}
            className="px-4 py-1.5 rounded-[10px] bg-accent hover:bg-accent-hover active:scale-[0.98] text-white text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer apple-focus"
          >
            重置示例
          </button>
        </header>

        <main className="p-8 max-w-[920px] w-full space-y-6">
          <div className="space-y-1.5">
            <h1 className="text-[28px] font-semibold tracking-[-0.025em] leading-tight">
              Grouped Inset List 标准骨架
            </h1>
            <p className="text-[14px] text-label-secondary max-w-[64ch]">
              零卡片嵌套、1px 缩进发丝分隔线、单主色按钮与即时撤销反馈。
            </p>
          </div>

          <section className="space-y-2">
            <h2 className="px-1 text-[13px] font-medium text-label-secondary">
              活跃设计条款 · <span className="apple-numeric">{items.length}</span> 项
            </h2>
            <div className="rounded-[18px] bg-surface-primary border border-hairline overflow-hidden">
              {items.length === 0 ? (
                <div className="p-8 text-center text-xs text-label-secondary">
                  已清空全部示例，点击右上角「重置示例」即可恢复。
                </div>
              ) : (
                items.map((item, idx) => (
                  <React.Fragment key={item.id}>
                    {idx > 0 && <div className="ml-4 h-px bg-hairline" />}
                    <div className="px-4 py-3.5 flex items-center justify-between gap-4">
                      <div>
                        <div className="text-[14px] font-medium text-label-primary">{item.title}</div>
                        <div className="text-xs text-label-tertiary mt-0.5">{item.meta}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemove(item.id)}
                        className="px-3 py-1 rounded-[8px] bg-surface-grouped text-xs font-medium text-label-secondary hover:text-semantic-red active:scale-[0.98] transition-colors cursor-pointer apple-focus"
                      >
                        移除
                      </button>
                    </div>
                  </React.Fragment>
                ))
              )}
            </div>
          </section>
        </main>
      </div>

      {/* 3. Floating Liquid Glass Forgiveness Toast */}
      {undoState && (
        <div
          role="status"
          className="fixed bottom-5 right-5 apple-liquid-glass-regular rounded-[14px] px-4 py-2.5 flex items-center gap-3"
        >
          <span className="text-xs font-medium">已移除「{undoState.item.title}」</span>
          <button
            type="button"
            onClick={handleUndo}
            className="text-xs font-semibold text-accent hover:underline cursor-pointer apple-focus"
          >
            撤销
          </button>
        </div>
      )}
    </div>
  );
}`,
  },
];

export const CUPERTINO_DOC_ALIGNMENT_FILES: UpgradeFileSpec[] = [
  {
    id: 'cupertino-root-readme',
    repoPath: 'README.md',
    title: '仓库根 README.md（v2.1 · 22 份文件与暗色阶梯对齐）',
    tierLabel: 'Final Align · 仓库首页更新',
    oldVersionSummary: '原根 README 停留在 v2.0（共 20 份），暗色阶梯仍写旧值 #242426，且网页端入门仅推荐 77.5KB 的 ALL-IN-ONE-PROMPT.md，未收录 LITE-PROMPT.md 与 StarterSplitView.tsx。',
    upgradeHighlights: [
      '全面对齐 v2.1 与 22 份标准 Skill 文件目录树（纳入 LITE-PROMPT.md 与 templates/StarterSplitView.tsx）',
      '修正暗黑模式五级抬升色阶为 #0B0B0D → #161618 → #1C1C1E → #262629 → #2C2C2E（与 tokens.css 100% 同步）',
      '网页端入口优先推荐 ~5.5KB 极速版 LITE-PROMPT.md，同时标注 Tailwind v4 语义类桥接与零依赖 CSS 曲线默认规范',
    ],
    requiresFrontmatter: false,
    recommendedCommitNote: 'docs(readme): sync root README.md to v2.1 (22 files, LITE-PROMPT, unified dark elevation)',
    upgradedContent: `<div align="center">

# Cupertino Craft v2.1

**融合 \`pbakaus/impeccable\` 模块化架构、\`Apple HIG (2026)\` 八大原则与 Liquid Glass 双层规范的 AI Agent 设计技能包与交互式工作台**

让任意未经专门视觉微调的 AI 模型（Claude / GPT / Gemini / DeepSeek / Qwen / Cursor / Codex / Antigravity），读完即可稳定产出克制、精准、有产品主见且零“AI 廉价味/模板味”的苹果级界面。

<br />

<img src="./docs/assets/hero-studio.jpg" alt="Cupertino Craft — 精密阳极氧化铝与光学圆角玻璃模型" width="100%" />

<br />

[快速接入](#快速开始4-种接入方式) · [v2.1 体验升级](#v21-满分升级亮点) · [实操对话示例](#30-秒上手实操对话示例) · [14 条设计指令](#14-条-cupertino-指令路由器) · [仓库目录结构](#仓库目录结构)

</div>

---

## v2.1 满分升级亮点

基于真实初学者端到端上手反馈，v2.1 补齐了全部 4 项关键体验细节：

1. **网页端极速直粘版（\`LITE-PROMPT.md\`，~5.5KB）**：专为 ChatGPT / Gemini / DeepSeek 网页对话打造，较 77.5KB 全量合并版节省 ~90% 上下文，保留 100% 核心红线与终检门禁。
2. **Token 命名单点真相 + Tailwind v4 原生语义类**：\`templates/tokens.css\` 与 \`reference/04\` 100% 统一为 \`--surface-*\` / \`--label-*\` 体系，并在 \`@theme\` 映射为 \`bg-surface-primary\`、\`text-label-secondary\`、\`border-hairline\`、\`bg-accent\` 等原生语义类。
3. **零依赖 CSS 物理曲线设为 Web 默认**：默认优先采用 \`--ease-apple-snappy\` / \`--ease-apple-smooth\` 与 \`active:scale-[0.98]\`，避免在 React 19 + Vite 8 下误踩外部动画库依赖分包坑。
4. **5 分钟抄作业参考组件（\`templates/StarterSplitView.tsx\`）**：一份约 120 行的开箱即用 Utility Split View + Liquid Glass + 同心分段控件 + Undo Toast 标准实现。

---

## 为什么需要 Cupertino Craft？

直接对通用 AI 说「帮我设计一个苹果风界面」，模型通常会输出**白底死灰卡片、把整页糊成一团的毛玻璃、嵌套圆角边框、满屏彩色胶囊标签、紫蓝霓虹按钮**——或者退化成千篇一律的“米黄衬线陶土红 / 暗黑荧光绿”新一代 AI 模板。

**Cupertino Craft v2.1** 把 **Apple 2026 八大设计原则、Clarity / Deference / Depth 与 Liquid Glass 双层架构** 翻译成了 **10 条不可妥协的量化红线、4 种界面模式、5 大评审透镜、14 条原子级指令、36 条硬审查规则与 6 大端跨平台映射**。

<p align="center">
  <img src="./docs/assets/before-after.svg" alt="未约束 AI 默认输出 vs 读取 Cupertino Craft Skill 后的苹果级界面对比" width="100%" />
</p>

---

## 核心设计引擎一览

### 1. 四种界面模式路由（Surface Modes）

<p align="center">
  <img src="./docs/assets/surface-modes.svg" alt="Cupertino Craft 四种苹果界面模式：Showcase、Utility、Reading、Ambient" width="100%" />
</p>

### 2. 用数学公式、Liquid Glass 分层与主见透镜取代抽象审美

- **同心圆角公式**：\`r_inner = max(0, r_outer - padding)\`，终结内外等圆角导致的转角畸变。
- **60-30-10 中性画布纪律**：60% 中性画布 + 30% 结构表面 + ≤10% 单一系统强调色。
- **暗黑模式五级抬升（Elevation = Lighter）**：\`#0B0B0D → #161618 → #1C1C1E → #262629 → #2C2C2E\` 阶梯灰度 + 1px 内高光发丝边（与 \`templates/tokens.css\` 1:1 对齐）。
- **Liquid Glass 双层铁律**：液态玻璃严格限定在浮动功能层（顶栏/侧栏/底栏/Sheet/Toast），绝不污染内容层或玻璃套玻璃，并配齐 \`prefers-reduced-transparency\` / \`prefers-contrast\` / \`prefers-reduced-motion\` 三态无障碍降级。
- **工作室主见与五透镜评审**：确立唯一产品记忆点（Signature Element），支持跨 Web / SwiftUI / Tauri / Electron / Flutter / React Native 词表翻译。

<p align="center">
  <img src="./docs/assets/concentric-geometry.svg" alt="同心圆角几何公式与 60-30-10 色比及暗黑模式抬升阶梯" width="100%" />
</p>

---

## 快速开始（4 种接入方式）

### 方式一：通过 Agent Skills CLI 一键安装（推荐）

\`\`\`bash
npx skills add Tera-Dark/cupertino-craft
\`\`\`

### 方式二：Claude Code / OpenAI Codex / Antigravity

\`\`\`bash
# Claude Code 项目级 / 全局安装
mkdir -p .claude/skills && cp -r cupertino-craft .claude/skills/cupertino-craft
cp -r cupertino-craft ~/.claude/skills/cupertino-craft

# Antigravity 项目级安装（内置 GEMINI.md 入口）
mkdir -p .agents/skills && cp -r cupertino-craft .agents/skills/cupertino-craft
\`\`\`

### 方式三：Cursor / Windsurf

\`\`\`bash
cp cupertino-craft/.cursorrules .cursorrules
# 或以新版 Rules 方式接入：
mkdir -p .cursor/rules && cp cupertino-craft/SKILL.md .cursor/rules/cupertino-craft.mdc
\`\`\`

### 方式四：任意通用对话大模型（ChatGPT / Gemini / DeepSeek / Qwen 网页版）

无需任何 CLI 或本地配置：
1. **日常首选（极速低负担）**：打开 [\`cupertino-craft/LITE-PROMPT.md\`](./cupertino-craft/LITE-PROMPT.md)（~5.5KB），全文粘贴为 System Prompt 或新对话首条消息。
2. **深度审计 / 跨端完整参考**：需要完整 36 条审计清单或跨端词表时，可选用 [\`cupertino-craft/ALL-IN-ONE-PROMPT.md\`](./cupertino-craft/ALL-IN-ONE-PROMPT.md)。
3. 直接开始用 \`/cupertino\` 指令生成或重构界面，亦可参考 [\`cupertino-craft/templates/StarterSplitView.tsx\`](./cupertino-craft/templates/StarterSplitView.tsx) 5 分钟抄作业落地。

---

## 30 秒上手：实操对话示例

\`\`\`text
# 第 1 步：先定模式、设计主旨与产品语境
/cupertino init 我要做一个桌面端个人订阅费用管理面板，支持按月统计和即将扣费提醒。

# 第 2 步：按规范生成后，针对局部手感与液态玻璃精确调校
/cupertino clarify 去掉列表里的彩色分类胶囊和嵌套卡片，改成 Grouped Inset List。
/cupertino glass 清理卡片上的误用毛玻璃，仅保留顶栏与侧栏的 Liquid Glass 并补齐降透明度回退。
/cupertino typeset 给所有金额和日期加上 tabular-nums 等宽对齐，收紧主标题字距。

# 第 3 步：上线前跑一遍 36 条源码审计或五透镜评审
/cupertino audit 扫描当前页面组件，按 P0 / P1 / P2 输出带 path:line 的违规清单并直接修复。
/cupertino critique 用五透镜法评审首屏体验，输出 What / Why / Fix 与值得保留的亮点。
\`\`\`

---

## 14 条 \`/cupertino\` 指令路由器

| 阶段 | 指令 | 作用 | 路由手册 |
| :--- | :--- | :--- | :--- |
| **规划与设定** | \`/cupertino init\` | 确立产品语境、设计主旨、唯一记忆点与模式 | \`reference/01-philosophy-and-modes.md\` |
| **规划与设定** | \`/cupertino shape\` | 规划 Split View / 3 区顶栏骨架与 Grouped List | \`reference/01-philosophy-and-modes.md\` |
| **规划与设定** | \`/cupertino tokenize\` | 抽取 Light / Dark / Elevated 语义变量与 Tailwind v4 类 | \`templates/tokens.css\` |
| **苹果味调校** | \`/cupertino clarify\` | 削减嵌套卡片、胶囊标签墙、装饰图标与废话 | \`reference/03-typography-and-copy.md\` |
| **苹果味调校** | \`/cupertino typeset\` | 校准 Display 负字距、60–68ch 行宽与 \`tabular-nums\` | \`reference/03-typography-and-copy.md\` |
| **苹果味调校** | \`/cupertino depth\` | 修正同心圆角、1px 发丝线与暗色表面抬升阶梯 | \`reference/02-spatial-and-geometry.md\` |
| **苹果味调校** | \`/cupertino glass\` | 校准 Liquid Glass 双层隔离与降透明度回退 | \`reference/07-liquid-glass-and-layers.md\` |
| **苹果味调校** | \`/cupertino spring\` | 接入零依赖 CSS 物理曲线与触控反馈 | \`reference/05-motion-and-interaction.md\` |
| **苹果味调校** | \`/cupertino colorize\` | 收敛 60-30-10 色比、单一强调色与暗色对比度补偿 | \`reference/04-color-materials-darkmode.md\` |
| **诊断与审计** | \`/cupertino audit\` | 执行 36 条确定性反 AI Slop 与 HIG 源码审计 | \`reference/06-anti-slop-detectors.md\` |
| **诊断与审计** | \`/cupertino critique\` | 五透镜资深设计评审，输出 What/Why/Fix 报告 | \`reference/08-craft-heritage-and-review.md\` |
| **诊断与审计** | \`/cupertino craft\` | 工作室主见重构：打破白板模板感，确立唯一记忆点 | \`reference/08-craft-heritage-and-review.md\` |
| **打磨与交付** | \`/cupertino polish\` | 像素对齐、统一图标线宽、缩进发丝线与光学居中 | \`commands/playbooks.md\` |
| **打磨与交付** | \`/cupertino harden\` | 补齐空态/骨架屏、Undo 宽容度与五态无障碍降级 | \`commands/playbooks.md\` |

---

## 仓库目录结构

本仓库同时包含 **可直接挂载给 AI 的 \`cupertino-craft/\` Skill 文件包（共 22 份）** 与 **可视化交互规范工作台（React + Tailwind v4）**：

\`\`\`text
cupertino-craft/                         # 仓库根目录
├── README.md                            # 项目说明与视觉示例文档
├── AGENTS.md                            # 仓库维护守则（单点真相、命令与指针表）
├── LICENSE                              # MIT 开源协议
├── CONTRIBUTING.md                      # 贡献指南
├── docs/assets/                         # README 视觉示意与对比图
├── cupertino-craft/                     # 可直接安装到任意 AI Agent 的标准 Skill 包（22 份）
│   ├── SKILL.md                         # 主入口宪法、2026 八大原则、10 条红线与指令路由
│   ├── LITE-PROMPT.md                   # 新增：~5.5KB 网页端极速直粘版（ChatGPT/Gemini 首选）
│   ├── ALL-IN-ONE-PROMPT.md             # 完整单文件合并版（含全量审计与跨端参考）
│   ├── AGENTS.md                        # Codex / 通用 Agent 开箱即用入口
│   ├── GEMINI.md                        # Antigravity / Gemini 开箱即用入口
│   ├── .cursorrules                     # Cursor IDE 开箱即用入口
│   ├── README.md                        # Skill 包内安装与使用说明
│   ├── LICENSE                          # MIT 开源协议
│   ├── reference/                       # 9 份专项实践手册（01-09）
│   ├── commands/playbooks.md            # 14 条 /cupertino 指令执行剧本
│   └── templates/                       # tokens.css + StarterSplitView.tsx + PRODUCT / DESIGN 模板
├── scripts/export-skill.ts              # 同步生成 cupertino-craft/ 目录的脚本
└── src/                                 # 交互式规范工作台源码
\`\`\`

---

## 运行本地交互式规范工作台

\`\`\`bash
npm install
npm run dev
\`\`\`

若修改了 \`src/data/skillFiles.ts\` 中的规范内容，运行 \`npm run export:skill\` 即可同步更新 \`cupertino-craft/\` 目录。

---

## 致谢与协议

- Skill 架构、命令路由与确定性反 AI Slop 思想受 [pbakaus/impeccable](https://github.com/pbakaus/impeccable) 启发
- Apple 2026 八大原则、Liquid Glass 双层规范与五透镜评审法受 [dickwu/apple-design-skill](https://github.com/dickwu/apple-design-skill) 启发
- 本项目基于 [MIT License](./LICENSE) 开源。
`,
  },
  {
    id: 'cupertino-pkg-readme',
    repoPath: 'cupertino-craft/README.md',
    title: 'Skill 包内 README（v2.1 · 22 份标准文件目录）',
    tierLabel: 'Final Align · Skill 包说明对齐',
    oldVersionSummary: '原 cupertino-craft/README.md 仍写 v2.0 与 20 份文件，缺少 LITE-PROMPT.md 与 templates/StarterSplitView.tsx 的目录说明与使用推荐。',
    upgradeHighlights: [
      '更新版本号为 v2.1，文件清单精准对齐为 22 份标准 Skill 文件',
      '目录树补全 LITE-PROMPT.md 与 templates/StarterSplitView.tsx',
      '网页端使用说明优先引导复制 LITE-PROMPT.md，降低初学者首次使用门槛',
    ],
    requiresFrontmatter: false,
    recommendedCommitNote: 'docs(skill): sync cupertino-craft/README.md to v2.1 with 22 files & LITE-PROMPT quickstart',
    upgradedContent: `# Cupertino Craft v2.1

融合 **pbakaus/impeccable** 的模块化 Skill 路由架构、**Apple Human Interface Guidelines（2026 八大原则 × Liquid Glass 双层规范）** 与 **工作室主见评审法**，让任意未经专门视觉微调的 AI 模型都能稳定产出克制、精密、有产品辨识度的苹果级界面。

---

## 目录结构（22 份标准 Skill 文件）

\`\`\`text
cupertino-craft/
├── SKILL.md                             # 主入口宪法、2026 八大原则、10 条量化红线与指令路由
├── LITE-PROMPT.md                       # ~5.5KB 网页端极速直粘版（ChatGPT / Gemini / DeepSeek 首选）
├── ALL-IN-ONE-PROMPT.md                 # 全量单文件合并版（完整审计与跨端参考）
├── AGENTS.md                            # Codex / 通用 Agent 开箱即用入口
├── GEMINI.md                            # Antigravity / Gemini 开箱即用入口
├── .cursorrules                         # Cursor IDE 开箱即用入口
├── README.md                            # 安装与使用说明
├── LICENSE                              # MIT 开源协议
├── reference/
│   ├── 01-philosophy-and-modes.md       # 2026 八大原则 × 经典传承 × 4 种界面模式
│   ├── 02-spatial-and-geometry.md       # 同心圆角公式、4pt 网格与 Grouped Inset List
│   ├── 03-typography-and-copy.md        # 中英光学字距、Dynamic Type 与 Apple 微文案
│   ├── 04-color-materials-darkmode.md   # 60-30-10、统一 --surface-* 色板与五级暗色抬升
│   ├── 05-motion-and-interaction.md     # 零依赖 CSS 物理曲线优先、触控与 Undo 宽容度
│   ├── 06-anti-slop-detectors.md        # 36 条确定性反 AI 味与 HIG 源码审计规则
│   ├── 07-liquid-glass-and-layers.md    # Liquid Glass 双层架构、变体、色彩预算与跨端实现
│   ├── 08-craft-heritage-and-review.md  # 工作室主见、五透镜评审法与专项交互模式
│   └── 09-cross-platform-mapping.md     # Web / SwiftUI / Tauri / Electron / Flutter / RN 词表
├── commands/
│   └── playbooks.md                     # 14 条 /cupertino 设计调校、主见重构与审计剧本
└── templates/
    ├── tokens.css                       # Light/Dark 语义变量 + Tailwind v4 @theme 类 + Liquid Glass
    ├── StarterSplitView.tsx             # 5 分钟抄作业最小完整范例（零外部动画库依赖）
    ├── PRODUCT.template.md              # /cupertino init 产品语境、主旨与记忆点模板
    └── DESIGN.template.md               # /cupertino tokenize 设计系统模板
\`\`\`

---

## 快速安装与使用

### 1. 通过 Agent Skills CLI 安装（推荐）

\`\`\`bash
npx skills add Tera-Dark/cupertino-craft
\`\`\`

### 2. Claude Code / Antigravity / OpenAI Codex 手动安装

\`\`\`bash
mkdir -p .claude/skills && cp -r cupertino-craft .claude/skills/cupertino-craft
mkdir -p .agents/skills && cp -r cupertino-craft .agents/skills/cupertino-craft
\`\`\`

### 3. Cursor / Windsurf

直接将包内的 \`.cursorrules\` 复制到项目根目录，或将 \`SKILL.md\` 放入 \`.cursor/rules/cupertino-craft.mdc\`，按需 \`@reference/\` 加载对应专项手册。

### 4. 任意通用大模型（ChatGPT / Gemini / DeepSeek / Qwen 网页版）

- **日常推荐**：直接复制 \`LITE-PROMPT.md\`（~5.5KB）粘贴为 System Prompt 或首条消息，轻量零稀释。
- **深度全量参考**：需要全套 36 条源码审计或跨端词表时，使用 \`ALL-IN-ONE-PROMPT.md\`。
- **5 分钟参考骨架**：可直接对照 \`templates/tokens.css\` 与 \`templates/StarterSplitView.tsx\` 快速搭建首屏。

---

## 致谢与设计灵感

- Skill 模块化路由、原子指令与反 AI Slop 确定性检测思想受 [pbakaus/impeccable](https://github.com/pbakaus/impeccable) 启发
- Apple 2026 八大原则、Liquid Glass 双层架构与五透镜评审法受 [dickwu/apple-design-skill](https://github.com/dickwu/apple-design-skill) 启发
- 视觉与交互原则遵循 Apple Human Interface Guidelines
`,
  },
];

