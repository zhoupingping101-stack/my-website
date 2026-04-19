# Claude Code + OpenSpec 实战入门：从零到一构建个人品牌站

> 本文档基于真实开发会话整理，展示如何使用 Claude Code CLI 结合 OpenSpec（规范驱动开发框架），通过结构化的工作流从零开始构建一个完整的个人品牌网站。所有步骤中的提示词均来自实际对话记录。

---

## 目录

- [1. OpenSpec 是什么](#1-openspec-是什么)
- [2. 环境准备](#2-环境准备)
- [3. 完整开发流程](#3-完整开发流程)
  - [3.1 创建项目 + 初始化 + 配置](#31-创建项目--初始化--配置)
  - [3.2 配置项目约束（优化 config.yaml）](#32-配置项目约束优化-configyaml)
  - [3.3 创建 CLAUDE.md 工作流规则](#33-创建-claudemd-工作流规则)
  - [3.4 Change 1: Hero Section](#34-change-1-hero-section)
  - [3.5 Change 2: Navigation](#35-change-2-navigation)
  - [3.6 Change 3: Projects Section](#36-change-3-projects-section)
  - [3.7 Change 4: About Section](#37-change-4-about-section)
  - [3.8 Change 5: SEO 优化](#38-change-5-seo-优化)
  - [3.9 Change 6: 部署到 GitHub Pages](#39-change-6-部署到-github-pages)
- [4. 命令速查表](#4-命令速查表)
- [5. 关键实践总结](#5-关键实践总结)

---

## 1. OpenSpec 是什么

[OpenSpec](https://github.com/Fission-AI/OpenSpec) 是一个专为 AI 编码助手打造的**规范驱动开发（SDD）框架**。它的核心理念是：**在写代码之前，先对齐要构建什么**。

### 为什么需要 OpenSpec

直接使用 AI 编程时，常见问题包括：
- 模糊的 prompt 导致不可预测的结果
- 聊天记录无法作为长期的需求参考
- AI 会自行补充或遗漏需求

OpenSpec 通过结构化的制品（artifacts）解决这些问题：

| 制品 | 作用 |
|------|------|
| `proposal.md` | 阐述 **为什么做**、**什么在变**、**什么不做**（out-of-scope） |
| `specs/<domain>/spec.md` | 记录需求和使用场景（Given/When/Then 格式） |
| `design.md` | 记录技术实现方案 |
| `tasks.md` | 实现清单，按 Phase 分组，AI 逐项执行并打勾 |

### 两种工作流模式

OpenSpec 提供两种配置模式：

| 模式 | 命令 | 适用场景 |
|------|------|----------|
| **Core（默认）** | `/propose` → `/apply` → `/archive` | 需求明确、快速迭代 |
| **Expanded（扩展）** | `/explore` → `/new` → `/continue` → `/ff` → `/apply` → `/verify` → `/archive` | 需求模糊、需要精细控制 |

### 如何启用扩展模式（包含 /verify）

`/verify` 命令属于扩展工作流集，默认 core 模式中不包含。启用方式：

```bash
# 在终端中执行，选择 expanded 配置
openspec config profile

# 刷新 AI 指引和命令文件
openspec update
```

启用后，`/opsx:verify` 即可在 Claude Code 聊天中使用。它会对照规划产物审计代码的 **Completeness**（完整性）、**Correctness**（正确性）和 **Coherence**（一致性），输出标记为 CRITICAL / WARNING / SUGGESTION 的审计结果，但不会阻断后续的归档流程。

---

## 2. 环境准备

### 安装 OpenSpec CLI（终端执行）

```bash
npm install -g openspec
```

这是唯一需要手动执行的安装命令。其余所有操作都通过 Claude Code 的聊天界面完成。

---

## 3. 完整开发流程

整个流程从创建目录开始，全部通过 Claude Code 的聊天界面完成。

### 3.1 创建项目 + 初始化 + 配置

```bash
mkdir my-website && cd my-website
```

进入目录后，启动 Claude Code：

```bash
claude
```

在 Claude Code 聊天窗口中，发送以下指令（原文照录）：

```
在本目录下，帮我先创建一个 React + Vite + Typescript 的项目，创建完成后，安装配置 Tailwind
Css v4， 然后确保项目可以正常启动，通过 pnpm dev 启动后，告诉我启动地址！！
```

Claude Code 会自动完成：
- `pnpm create vite . --template react-ts` 初始化项目
- `pnpm install` 安装依赖
- `pnpm add tailwindcss @tailwindcss/vite` 安装 Tailwind CSS v4
- 配置 `vite.config.ts` 注册 Tailwind 插件
- 配置 `src/index.css` 引入 Tailwind
- `pnpm dev` 启动开发服务器

启动成功后，Claude Code 会告知你启动地址（通常为 `http://localhost:5173/`）。

### 3.2 配置项目约束（优化 config.yaml）

项目启动成功后，先在终端初始化 OpenSpec：

```bash
openspec init
```

这会创建 `openspec/` 目录结构。然后在 Claude Code 聊天中发送：

```
请打开 openspec/config.yaml，帮我优化它的内容。
我需要的配置：

schema: spec-driven
context: |
    项目：个人品牌站（Personal Website）
    技术栈：React 19 + Vite 8 + TypeScript + Tailwind CSS v4
    部署：GitHub Pages，base path 为 /my-website/
    设计风格：科技感，动态粒子风，支持亮/暗切换
    性能：首屏加载 < 2 秒，所有图片使用 lazy loading
rules:
    proposal:
    - 必须明确写出 out-of-scope（不做什么）
    - 必须评估对现有功能的影响
    specs:
    - 使用 Given/When/Then 格式描述交互行为
    - 每个 spec 必须包含至少一个边界/异常场景
    tasks:
    - 每个任务粒度不超过 30 分钟
    - 按 Phase 分组，每个 Phase 结束后等待我确认
Languages: |
    Generate all artifacts in Simplified Chinese.
    Use English for code-related terms.
```

### 3.3 创建 CLAUDE.md 工作流规则

继续在 Claude Code 聊天中发送：

```
在项目根目录创建 CLAUDE.md 文件，内容如下：
# CLAUDE.md — OpenSpec 工作流规则

## 核心纪律

1. **先读后做**：执行任何 OpenSpec 命令前，先读取：
   - openspec/config.yaml（项目约束）
   - openspec/specs/ 目录下相关域的规范（当前系统行为）
   - openspec/changes/ 当前活跃的变更（如果存在）

2. **不要猜测需求**：如果 spec 中没有明确定义某个行为，问我，不要自行补充。

3. **out-of-scope 是红线**：proposal.md 中标注为 out-of-scope 的功能，严禁实现。

## Apply 阶段规则

1. 每完成一个 tasks.md 中的 Phase，停下来。
2. 总结当前阶段的代码变更（改了什么文件、为什么这么改）。
3. 等待我 review 并确认后，再继续下一 Phase。
4. 严禁一次性实现所有任务。

## 代码标准

- 所有组件使用 TypeScript + 函数式组件
- 样式全部使用 Tailwind CSS，禁止内联 style
- 支持暗色模式（dark: 前缀）
- 所有图片使用 lazy loading
- 组件文件名使用 PascalCase
```

至此，项目初始化阶段完成。接下来进入变更驱动的正式开发流程。

> **提示**：如果你想在每个变更归档前进行三维验证，需要在此时于终端中执行 `openspec config profile` 选择 expanded，然后 `openspec update`。否则 `/opsx:verify` 命令不可用。

---

### 3.4 Change 1: Hero Section

#### 第一步：探索需求

在 Claude Code 聊天中发送：

```
/opsx:explore 我要给个人品牌站添加 hero section， 想法是：
- 全屏高度的 hero ，可以居中显示我的名字、职业 还有一句话介绍我
- CTA按钮，可以跳转我的项目
- 背景色是动态科技粒子感的渐变色
- 支持 明亮/暗黑模式切换
你帮我想一下：你建议的技术方案有没有遗漏的边界情况
```

`/explore` 不会生成任何文件，它会帮你发现遗漏点，例如 CTA 按钮的目标地址类型（站内锚点 vs 外链）、暗色模式切换是自动跟随系统还是手动按钮等。

#### 第二步：生成变更提案

探索完成后，在 Claude Code 聊天中发送：

```
/opsx:propose add-hero-seciton

现在为我的个人品牌站添加 Hero Seciton
- 全屏高度的 hero ，可以居中显示我的名字、职业 还有一句话介绍我
- 背景：CSS 渐变底 + Canvas 粒子叠加
- 支持 明亮/暗黑模式切换,手动切换按钮
- "跳转我的项目"——是跳转到页内的 Projects section（后续会有）和外链到 GitHub 都有可能？
- 1个 CTA 按钮
out-of-scope（严禁开发）：
- 不做动画效果
- 不做导航栏
- 不做后端的API
```

这会生成 `openspec/changes/add-hero-seciton/` 目录，包含 proposal.md、spec.md、design.md、tasks.md 四个制品。

#### 第三步：审查制品

查看 `openspec/changes/add-hero-seciton/` 下的所有文件进行审查。确认提案范围、边界场景、技术选型、任务粒度是否合理。

#### 第四步：实现变更

审查通过后，在 Claude Code 聊天中发送：

```
/opsx:apply 请开始实现 add-hero-seciton 的变更，注意：严格按照 CLAUDE.md 中的规则，每完成一个 phase 就停下来等我确认后再继续！
```

AI 会按照 `tasks.md` 中的 Phase 逐项执行。CLAUDE.md 中定义了"每完成一个 Phase 停下来等待确认"的规则，这里再次强调以确保 AI 严格遵守。

#### 第五步：验证

在 Claude Code 聊天中发送：

```
/opsx:verify 请你对  add-hero-seciton  的变更进行三维验证：
1. 完整性：所有任务是否完成，所有的需求是否有读经的代码实现
2. 正确性：是否匹配 Spec的规格意图，是否正确处理边界条件
3. 一致性： 我的design.md 中的技术方案和技术细节是否逐一在代码中实现，以及命名方式是否一致
```

`/verify` 会扫描代码库，对照四个产物进行审计，输出 CRITICAL / WARNING / SUGGESTION 级别的报告。

#### 第六步：归档

验证通过后，在 Claude Code 聊天中发送：

```
/opsx:archive 请你给我归档 add-hero-seciton  的变更，归档完成后，请向我介绍OpenSpec结构的变化情况（对比归档前，哪些文件被更新了）
```

归档后：
- `openspec/changes/add-hero-seciton/` 被移至 `openspec/changes/archive/`
- `openspec/specs/hero-section/spec.md` 更新为当前系统行为基线
- 下一轮变更时，AI 会读取 specs 中的基线作为参考

---

### 3.5 Change 2: Navigation

#### 提出变更

在 Claude Code 聊天中发送：

```
/opsx:propose add-navigation 现在为我的个人品牌站添加顶部的导航栏
- 固定在页面的顶部
- 左侧可以显示个人的logo 或者名字
- 右侧的导航栏包括：首页、项目、联系我
- 点击到导航栏中的链接可以平滑的切换到对应的 section
- 切换的时候添加一下背景模糊的效果
out-of-scope（严禁开发）：
- 不做搜索
- 不做多级的下拉菜单
- 不做用户登陆和注册
```

#### 审查制品

在 Claude Code 聊天中发送：

```
请展示出 add-navigation 生成的所有制品，让我进行审查， 当我审查通过后， 开始分阶段的执行 apply，注意：严格按照 CLAUDE.md 中的规则，每完成一个 phase 就停下来等我确认后再继续！
```

#### 验证

在 Claude Code 聊天中发送：

```
/opsx:verify 请你对  add-navigation  的变更进行三维验证：
1. 完整性：所有任务是否完成，所有的需求是否有读经的代码实现
2. 正确性：是否匹配 Spec的规格意图，是否正确处理边界条件
3. 一致性： 我的design.md 中的技术方案和技术细节是否逐一在代码中实现，以及命名方式是否一致
```

#### 归档

在 Claude Code 聊天中发送：

```
/opsx:archive 请你给我归档 add-navigation  的变更，归档完成后，请向我介绍OpenSpec结构的变化情况（对比归档前，哪些文件被更新了）
```

---

### 3.6 Change 3: Projects Section

这个变更演示了 **Delta Spec** 的能力——新变更需要修改已有功能（Hero Section 的 CTA 按钮锚点要跳转到新的 Projects section）。

#### 提出变更

在 Claude Code 聊天中发送：

```
/opsx:propose add-project-section

现在为我的个人品牌站添加项目的展示区
- 显示在Hero Section 的下方
- 卡片式的布局，每个项目卡片的内容包括：项目的截图，项目的名称，项目的见解，Github链接
- 最少展示4个项目
- 特效：鼠标悬浮时有微特效
同时呢，你要进行功能修改：
- Hero Section 的 CTA 按钮的 锚点现在要跳转到这个新的 Section

out-of-scope（严禁开发）：
- 项目的详情页
- 项目搜索功能
```

#### 审查、实现、验证、归档

在 Claude Code 聊天中发送：

```
请展示出 add-project-section 生成的所有制品，让我进行审查， 当我审查通过后， 开始分阶段的执行 apply，同时：请你对  add-project-section  的变更进行三维验证：
1. 完整性：所有任务是否完成，所有的需求是否有读经的代码实现
2. 正确性：是否匹配 Spec的规格意图，是否正确处理边界条件
3. 一致性： 我的design.md 中的技术方案和技术细节是否逐一在代码中实现，以及命名方式是否一致
注意：严格按照 CLAUDE.md 中的规则，注意：你不再需要每完成一个 phase 就停下来等我确认后再继续，直接跑完所有任务！
```

对于这个变更，提示词中明确说明了"不再需要每完成一个 phase 就停下来"，AI 会一次性跑完所有任务，然后进行三维验证。

归档时发送：

```
/opsx:archive 请你给我归档 add-project-section   的变更，归档完成后，请向我介绍OpenSpec结构的变化情况（对比归档前，哪些文件被更新了）
```

---

### 3.7 Change 4: About Section

#### 提出变更

在 Claude Code 聊天中发送：

```
/opsx:propose add-about-section
现在为我的个人品牌站添加 "关于我" 区域
- 左侧：帮我生成一张萌化帅气的照片
- 右侧：帮我生成个人简介（3段文字）
- 下方：品牌标签：不学无术
out-of-scope（严禁开发）：
- 不要做联系我的表单
```

#### 审查、实现、验证、归档

在 Claude Code 聊天中发送：

```
请展示出 add-about-section 生成的所有制品，让我进行审查， 当我审查通过后， 开始分阶段的执行 apply，同时：请你对  add-about-section 的变更进行三维验证：
1. 完整性：所有任务是否完成，所有的需求是否有读经的代码实现
2. 正确性：是否匹配 Spec的规格意图，是否正确处理边界条件
3. 一致性： 我的design.md 中的技术方案和技术细节是否逐一在代码中实现，以及命名方式是否一致
注意：严格按照 CLAUDE.md 中的规则，注意：你不再需要每完成一个 phase 就停下来等我确认后再继续，直接跑完所有任务！
```

归档时发送：

```
/opsx:archive 请你给我归档 add-about-section 的变更，归档完成后，请向我介绍OpenSpec结构的变化情况（对比归档前，哪些文件被更新了）
```

---

### 3.8 Change 5: SEO 优化

#### 提出变更

在 Claude Code 聊天中发送：

```
/opsx:propose add-seo

现在为我的个人品牌站添加 SEO 的基础优化和社交身份支持
- 设置HTML的 tages（title/description）
- 语义化 HTML的审查
- 添加 robots.txt，允许 google 爬虫索引
```

#### 实现、验证、归档

在 Claude Code 聊天中发送：

```
开始自动的执行 apply，同时完成三维验证：
1. 完整性：所有任务是否完成，所有的需求是否有读经的代码实现
2. 正确性：是否匹配 Spec的规格意图，是否正确处理边界条件
3. 一致性： 我的design.md 中的技术方案和技术细节是否逐一在代码中实现，以及命名方式是否一致
```

归档时发送：

```
/opsx:archive 请你给我归档 add-seo 的变更，归档完成后，请向我介绍OpenSpec结构的变化情况（对比归档前，哪些文件被更新了）
```

---

### 3.9 Change 6: 部署到 GitHub Pages

部署涉及配置变更。在 Claude Code 聊天中发送：

```
我现在要部署我的个人品牌站上线，请参考：https://docs.github.com/en/pages
把我的应用品牌站部署上去
1. 你需要vite.config.ts中 配置 base：'my-website'
2. 在 package.json中添加 deploy脚本
3. 确保这个项目可以关联 Github 远程仓库， 如果没有，你要引导我创建并 上传我的项目
4. 你需要执行部署，并告诉我最终的访问地址
```

这个变更没有使用 OpenSpec 的 propose/apply 流程，而是直接以自然语言指令驱动 Claude Code 完成部署任务。Claude Code 会：

1. 修改 `vite.config.ts`，配置 `base: '/my-website/'`
2. 在 `package.json` 中添加 `deploy` 脚本
3. 检查是否有 GitHub 远程仓库，如果没有则引导你创建并推送
4. 执行部署并告知最终访问地址

部署完成后，访问地址为：`https://<username>.github.io/my-website/`

---

## 4. 命令速查表

### Slash Commands（在 Claude Code 聊天中使用）

| 命令 | 说明 | 模式 |
|------|------|------|
| `/opsx:explore [主题]` | 探索需求，不生成文件 | Expanded |
| `/opsx:propose [名称]` | 一步生成所有规划产物 | Core + Expanded |
| `/opsx:new [名称]` | 初始化空变更目录 | Expanded |
| `/opsx:continue [名称]` | 按依赖关系生成下一个产物 | Expanded |
| `/opsx:ff [名称]` | 快速连续生成所有产物 | Expanded |
| `/opsx:apply [名称]` | 执行 tasks 清单，逐项实现 | Core + Expanded |
| `/opsx:verify [名称]` | 对照产物审计代码 | Expanded |
| `/opsx:sync [名称]` | 将增量 spec 合并到主目录 | Expanded |
| `/opsx:archive [名称]` | 归档完工变更，更新 specs | Core + Expanded |
| `/opsx:bulk-archive [名称...]` | 批量归档，解决跨变更冲突 | Expanded |
| `/opsx:onboard` | 交互式教程 | 所有模式 |

### CLI Commands（在终端执行）

| 命令 | 说明 |
|------|------|
| `openspec init` | 初始化 OpenSpec 项目结构 |
| `openspec update` | 刷新 AI 指引和命令文件 |
| `openspec config profile` | 选择工作流配置（core / expanded） |

### 工作流选择指南

| 场景 | 推荐流程 |
|------|----------|
| 需求明确的小功能 | `/propose` → 审查制品 → `/apply` → `/archive` |
| 需求模糊、需要探索 | `/explore` → `/propose` → 审查 → `/apply` → `/verify` → `/archive` |
| 需要精细控制产物生成 | `/explore` → `/new` → `/continue` × N → 审查 → `/apply` → `/verify` → `/archive` |
| 多个并行变更 | `/new` + `/ff` 创建多个变更 → 分别 `/apply` → `/bulk-archive` |
| 完工前最终检查 | `/apply` → `/verify` → `/archive` |

---

## 5. 关键实践总结

### 5.1 out-of-scope 是保护机制

每个 `proposal.md` 都必须明确写出 **不做什么**。它防止范围蔓延（scope creep），是 AI 和开发者之间的契约。标注为 out-of-scope 的功能，AI 严禁实现。

### 5.2 specs 是活的基线

每次 archive 后，specs 目录成为系统当前行为的基线。下一轮 propose 时，AI 会读取 specs 来理解"系统现在是什么样"，从而正确评估新变更的影响。

### 5.3 Delta Spec 管理联动变更

当新变更需要修改已有功能时（如 Change 3 中修改 Hero 的 CTA 按钮），OpenSpec 会在 spec 中记录 delta（差异），而不是重写整个 spec。这保证了变更历史的可追溯性。

### 5.4 分阶段确认 vs 一次性跑完

- **大型变更**：在 apply 指令中加上"严格按照 CLAUDE.md 中的规则，每完成一个 phase 就停下来等我确认后再继续！"
- **小型变更**：在 apply 指令中加上"你不再需要每完成一个 phase 就停下来等我确认后再继续，直接跑完所有任务！"

两种方式可以并存，取决于变更的复杂度和风险。

### 5.5 先读后做

CLAUDE.md 中定义的"先读后做"规则是核心纪律：
1. 读 `config.yaml` 了解项目约束
2. 读 `specs/` 了解当前系统行为
3. 读 `changes/` 了解是否有并行的活跃变更

这确保 AI 在每次操作时都基于完整的上下文，而不是仅依赖 prompt 中的有限信息。

### 5.6 验证是可选但推荐的安全网

`/verify` 不是标准流程的必需步骤（core 模式不包含它），但强烈建议在归档前执行。它能捕获以下问题：
- 任务遗漏（Completeness）
- 实现与 spec 不匹配（Correctness）
- 技术方案未完全落实（Coherence）

验证结果分为三级：CRITICAL（必须修复）、WARNING（建议修复）、SUGGESTION（可选优化）。

### 5.7 在 apply/verify/归档指令中加上引导语

实践中，在 `/opsx:apply`、`/opsx:verify`、`/opsx:archive` 命令后面附加自然语言引导语效果更好：
- apply 后加上"严格按照 CLAUDE.md 规则"或"直接跑完所有任务"
- verify 后加上三维验证的具体要求
- archive 后加上"介绍 OpenSpec 结构的变化情况"

这能确保 AI 的行为与你的期望一致，减少来回沟通的轮次。

---

*本文档基于真实开发会话整理，所有提示词均为实际对话中使用的原文。OpenSpec 版本参考：github.com/Fission-AI/OpenSpec*
