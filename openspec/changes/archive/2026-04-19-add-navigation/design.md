## Context

个人品牌站需要顶部导航栏以提供全局导航能力。当前已有 Hero Section 组件，需要添加 Navigation 组件并实现平滑滚动交互。

## Goals / Non-Goals

**Goals:**
- 创建固定在顶部的 Navigation 组件
- 实现左侧 Logo/名字、右侧导航链接布局
- 点击链接平滑滚动到对应 Section
- 滚动时高亮当前 Section 对应的导航链接
- 背景毛玻璃模糊效果
- 支持明暗模式切换

**Non-Goals:**
- 不做搜索功能
- 不做多级下拉菜单
- 不做用户登录注册
- 不做移动端汉堡菜单

## Decisions

### 1. 导航栏定位
- **决策**: 使用 `position: fixed` + `top: 0` + `w-full` 固定顶部
- **理由**: 简单可靠，兼容性好，Tailwind 原生支持
- **替代方案**: `position: sticky` → 否决，行为不如 fixed 可控

### 2. 毛玻璃效果
- **决策**: 使用 Tailwind 的 `backdrop-blur` 类实现背景模糊
- **理由**: 无需额外 CSS，支持暗色模式
- **替代方案**: 手动 CSS `backdrop-filter` → 否决，Tailwind 已封装好

### 3. 平滑滚动实现
- **决策**: 使用 CSS `scroll-behavior: smooth` + JS `scrollIntoView({ behavior: 'smooth' })`
- **理由**: 简单，兼容现代浏览器
- **替代方案**: 使用动画库（如 GSAP）→ 否决，增加不必要的依赖

### 4. 滚动高亮实现
- **决策**: 使用 Intersection Observer API 监听各 Section 可见性
- **理由**: 性能优于 scroll 事件监听，原生 API
- **替代方案**: `window.onscroll` 事件 + 节流 → 否决，性能较差

### 5. 导航栏高度
- **决策**: 固定高度 `h-16` (64px)，暗色/亮色模式一致
- **理由**: 足够容纳内容，符合常见导航栏高度

## Risks / Trade-offs

| 风险 | 缓解措施 |
|------|----------|
| `scroll-behavior: smooth` 在某些旧浏览器不支持 | JS fallback：使用 `scrollIntoView({ behavior: 'smooth' })` |
| `backdrop-blur` 在某些浏览器不支持 | 降级显示半透明背景，不影响功能 |
| Intersection Observer 在旧浏览器不支持 | 使用 polyfill 或降级为无高亮 |
| 固定导航栏可能遮挡内容 | 在 App 根容器添加 `pt-16` 顶部内边距 |
