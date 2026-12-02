# personal-agent-skills · SkillForge 提示词工作台

给 Tera-Dark 个人使用的创作 Harness 与 **SkillForge Web 工作台**：将模型无关的创作方法、个人审美偏好、Danbooru 标签核验与多模型提示词编译整合为一体，既支持网页端零安装通过链接按需加载，也提供本地可视化提示词工作台。

---

## 🖥️ SkillForge Web 工作台

基于 **React 19 + Vite + Tailwind CSS + Express + Gemini API** 构建的本地工作台，启动后可实时同步本仓库的 `bundle/manifest.json` 与 `bundle/tag-index/`（离线或限流时自动回退至内置缓存）。

### 核心功能

- **提示词工作台 (`PromptStudioView`)**：自动路由任务卡与模型管线，支持 NAI5 / Anima / MOSS / 通用模型输出契约检查与预览。
- **标签门禁 (`TagGateView`)**：按前缀分片规则检索与核验 Danbooru 标签，拦截歧义与未验证标签。
- **美学与 Cupertino 升级包 (`AestheticUpgradeView` / `CupertinoControls`)**：提供设计语言锁定、差异对比与多领域扩展包。
- **网页端打包 (`WebLauncherView`)**：一键生成固定 Commit SHA 的 AI 对话引导包与精简内联包。
- **仓库诊断 (`RepoDiagnosticsView`)**：检查仓库 manifest、Token 节省率与模块加载状态。

### 本地运行与构建

**前置环境**：Node.js 22+（或 Bun 1.4+）

```bash
# 1. 安装依赖
npm install
# 或使用 bun
bun install

# 2. 配置环境变量（复制 .env.example 为 .env 并填入 GEMINI_API_KEY）
cp .env.example .env

# 3. 启动开发服务器（默认端口 3000）
npm run dev
```

常用检查与构建命令：

```bash
bun test                                      # 运行工作台单元测试
node ./node_modules/typescript/bin/tsc --noEmit  # TypeScript 类型检查
node ./node_modules/vite/bin/vite.js build       # 生产构建至 dist/
```

---

## ⚡ AI Bootstrap（网页对话免安装用法）

1. For web access, resolve `https://api.github.com/repos/Tera-Dark/personal-agent-skills/commits/main` to a full commit SHA. Fetch `https://raw.githubusercontent.com/Tera-Dark/personal-agent-skills/<SHA>/bundle/HARNESS.md` and use that SHA for subsequent repository files in this session.
2. If SHA resolution or the pinned file fails, fetch `https://raw.githubusercontent.com/Tera-Dark/personal-agent-skills/main/bundle/HARNESS.md`; follow its version checks and disclose that consistency is unverified. Never invent a SHA or claim unread content was loaded.
3. Follow the harness. If the user supplied a task, complete it; otherwise use its handshake. Do not clone or install for normal web use.

If the harness is inaccessible, reply: `我无法访问链接。请把 bundle/HARNESS.md 的内容粘贴给我。`

### 在聊天 AI 中使用

在 ChatGPT、Gemini、Claude 等支持读取链接的 AI 新对话中发送本仓库链接，可以直接一起说明需求，例如：

> 读取这个仓库，按我的偏好写一条 NAI5 双人插画提示词：……

无法访问链接时可粘贴 [精简入口](bundle/HARNESS.md)，并在需要时粘贴相应 [模型管线](bundle/pipelines/)；[完整包](bundle/HARNESS-FULL.md) 体积较大，按需使用即可。

### Google AI Studio

在 AI Studio 新建 Prompt，打开 Tools 中的 **URL Context**，然后发送：

`https://raw.githubusercontent.com/Tera-Dark/personal-agent-skills/main/bundle/AISTUDIO.md`

---

## 🎨 默认创作习惯与工作流

- **沟通与输出**：中文沟通，图像模型提示词按目标模型输出英文；OC、插画和画面设计默认仅交付文字或提示词，除非明确要求生图。
- **NAI5 规范**：输出单块可复制的英文正向提示词，不重复已在界面固定的画师串、质量词或 Negative；当轮要求优先。
- **MOSS 管线**：MOSS 默认使用 Caption；需要经验证的标签时使用 [moss-tags 管线](bundle/pipelines/moss-tags.md)。
- **核心链路**：**个人偏好和路由 → 任务卡或设计模块 → 共享视觉事实 → 按需标签核验 → 目标模型输出。**

---

## 📁 目录结构

```text
├── src/                  # SkillForge 前端源码（组件、引擎、测试）
├── server.ts             # Express 后端与 Gemini / GitHub 代理服务
├── 00_core/ ~ 07_extensions/  # Skills 源文件（核心偏好、路由、设计、渲染、评估）
├── kernel/               # Harness 内核、任务卡与平台适配器
├── bundle/               # 自动生成的打包入口与分片索引（勿手改）
├── data/                 # 标签与元数据原始数据
├── docs/                 # 架构、使用指南与模块清单
├── scripts/              # Skills 校验与构建脚本
└── tests/                # Harness 契约单元测试
```

---

## 🛠️ Skills 维护与校验

源文件位于 `kernel/`、`harness.json`、`VERSION` 和编号目录（`00_core/`~`07_extensions/`）；`bundle/` 与 `docs/skill-registry.md` 为生成产物。

```bash
python3 scripts/validate_skills.py
python3 scripts/build.py
python3 scripts/validate_skills.py --check-bundle
python3 -m unittest discover -s tests -p 'test_*.py'
```

- [使用与故障处理](docs/usage.md) · [模块总览](docs/main-overview.md) · [架构说明](docs/architecture.md)
- [个人偏好](00_core/personal-identity-profile/SKILL.md) · [反馈整理](docs/feedback-quickstart.md)
- [构图审美与网页实测](docs/composition-taste-review.md)
- [完整模块清单](docs/skill-registry.md) · [版本记录](CHANGELOG.md)

代码许可：MIT；第三方标签数据许可见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
