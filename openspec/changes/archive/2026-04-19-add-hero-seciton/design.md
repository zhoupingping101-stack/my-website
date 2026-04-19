## Context

个人品牌站需要首屏 Hero Section 展示个人品牌信息。项目采用 React 19 + Vite 8 + TypeScript + Tailwind CSS v4 技术栈，需支持 GitHub Pages 部署和明暗色模式切换。

## Goals / Non-Goals

**Goals:**
- 创建可复用的 HeroSection 组件
- 实现 CSS 渐变 + Canvas 粒子背景效果
- 支持明暗色模式手动切换
- CTA 按钮支持锚点跳转和外链两种模式
- 首屏加载性能 < 2 秒

**Non-Goals:**
- 不做复杂动画效果（粒子背景除外）
- 不做导航栏
- 不做后端 API

## Decisions

### 1. 组件结构
- **决策**: 使用函数式组件 + TypeScript，Props 接口定义可配置项（姓名、职业、介绍、CTA 配置）
- **理由**: 与项目其他组件保持一致，Props 可配置便于后续维护
- **替代方案**: 硬编码内容 → 否决，不利于复用

### 2. 暗黑模式实现
- **决策**: 使用 Tailwind CSS 的 `dark:` 类 + React state 管理切换状态
- **理由**: Tailwind 原生支持，无需额外依赖，切换逻辑简单
- **替代方案**: CSS 变量方案 → 否决，与项目现有 Tailwind 方案不一致

### 3. 粒子背景实现
- **决策**: Canvas 绘制粒子 + requestAnimationFrame 动画，组件卸载时清理
- **理由**: 性能优于 DOM 节点方案，Canvas 更适合动态效果
- **替代方案**: 纯 CSS 动画 → 否决，无法实现动态粒子交互效果

### 4. CTA 按钮模式
- **决策**: Props 传入 `ctaType: 'anchor' | 'link'` 和 `ctaTarget` 区分模式
- **理由**: 类型安全，支持后续扩展

## Risks / Trade-offs

| 风险 | 缓解措施 |
|------|----------|
| Canvas 粒子影响性能 | 限制粒子数量（<50），低性能设备降级为纯 CSS 背景 |
| 暗黑模式切换闪烁 | 使用 React state + localStorage 持久化用户偏好 |
| GitHub Pages 部署后 base path 问题 | 使用相对路径，避免绝对路径引用 |
