## Why

为个人品牌站添加 Hero Section 作为首页首屏视觉中心，在用户进入网站的第一时间展示个人身份信息和品牌定位，建立第一印象并提供明确的行动引导（CTA）。

## What Changes

- 新增全屏高度的 Hero Section 组件
- 居中显示姓名、职业、一句话介绍
- 背景采用 CSS 渐变 + Canvas 粒子动态叠加效果
- 支持明亮/暗黑模式手动切换按钮
- 添加 1 个 CTA 按钮，支持锚点跳转和外链两种模式
- **BREAKING**: 无（新增功能，不影响现有代码）

## Capabilities

### New Capabilities

- `hero-section`: Hero Section 的展示逻辑、交互行为、模式切换

### Modified Capabilities

- （无）

## Impact

- 新增 `src/components/HeroSection.tsx` 组件
- 修改 `src/App.tsx` 引入 Hero Section
- 可能需要新增 `src/hooks/useDarkMode.ts` 暗黑模式切换逻辑
- 依赖 Tailwind CSS 暗色模式配置

## Out-of-Scope（严禁开发）

- 不做动画效果（粒子背景除外）
- 不做导航栏
- 不做后端的 API
