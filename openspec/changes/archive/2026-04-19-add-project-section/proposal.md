## Why

为个人品牌站添加项目展示区，展示个人作品和技术能力，让访问者快速了解你的项目经验和技术栈。这是个人品牌站的核心内容区域。

## What Changes

- 新增 Projects Section，位于 Hero Section 下方
- 卡片式布局展示项目（最少 4 个）
- 每个项目卡片包含：截图、名称、见解、GitHub 链接
- 鼠标悬浮时微特效
- 修改 Hero Section CTA 按钮锚点跳转到 Projects Section

## Capabilities

### New Capabilities

- `projects-section`: 项目展示区的布局、卡片展示、悬浮特效

### Modified Capabilities

- `hero-section`: CTA 按钮的锚点目标需要指向 Projects Section（之前是占位符）

## Impact

- 新增 `src/components/ProjectsSection.tsx` 组件
- 新增 `src/types/project.ts` 项目类型定义
- 修改 `src/App.tsx` 引入 Projects Section
- 需要 Hero Section 的 CTA 配置指向 `#projects` 锚点

## Out-of-Scope（严禁开发）

- 不做项目的详情页
- 不做项目搜索功能
- 不做项目分类/标签
- 不做项目数据 API（使用静态数据）
