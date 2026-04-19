## Context

个人品牌站需要项目展示区来展示个人作品。当前已有 Hero Section 和 Navigation 组件，需要添加 Projects Section 组件并更新 Hero Section 的 CTA 锚点配置。

## Goals / Non-Goals

**Goals:**
- 创建 ProjectsSection 组件，位于 Hero Section 下方
- 卡片式网格布局展示 4+ 项目
- 每个卡片包含：截图、名称、见解、GitHub 链接
- 鼠标悬浮微特效（上浮 + 阴影）
- 图片懒加载
- 支持明暗模式切换

**Non-Goals:**
- 不做项目详情页
- 不做项目搜索功能
- 不做项目分类/标签
- 不做项目数据 API

## Decisions

### 1. 项目数据结构
- **决策**: 使用 TypeScript 接口定义 Project 类型，组件内使用静态数组数据
- **理由**: 类型安全，无需后端 API，符合 out-of-scope 约束
- **替代方案**: 从 JSON 文件加载 → 否决，当前不需要动态数据

### 2. 卡片布局
- **决策**: 使用 CSS Grid 实现响应式网格（`grid-cols-1 md:grid-cols-2 lg:grid-cols-4`）
- **理由**: Tailwind 原生支持，响应式简单，性能优于 Flexbox
- **替代方案**: Flexbox 换行布局 → 否决，Grid 更适合等宽卡片

### 3. 图片懒加载
- **决策**: 使用原生 HTML `loading="lazy"` 属性
- **理由**: 无需额外依赖，浏览器原生支持，符合性能要求
- **替代方案**: Intersection Observer 手动加载 → 否决，原生方案更简单

### 4. 悬浮特效
- **决策**: 使用 Tailwind 的 `hover:-translate-y-1 hover:shadow-lg` 实现
- **理由**: 无需额外 CSS，过渡动画流畅
- **替代方案**: 自定义 CSS 动画 → 否决，Tailwind 已封装好

### 5. 项目数据配置
- **决策**: 在组件内定义静态项目数组，通过 Props 传递配置
- **理由**: 简单直接，便于后续扩展到从外部加载
- **替代方案**: 使用 Context 全局状态 → 否决，当前不需要全局共享

## Risks / Trade-offs

| 风险 | 缓解措施 |
|------|----------|
| 项目图片过多影响加载性能 | 使用 `loading="lazy"` 懒加载，仅可见图片加载 |
| 卡片内容过多导致高度不一致 | 使用 `h-full` 确保卡片等高，内容区域 `flex-grow` |
| GitHub 链接可能失效 | 在数据层维护链接，定期更新 |
| 移动端卡片过窄 | 响应式布局：移动端单列，平板双列，桌面四列 |
