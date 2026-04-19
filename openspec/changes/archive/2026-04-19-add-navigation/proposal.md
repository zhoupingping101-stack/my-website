## Why

为个人品牌站添加顶部导航栏，提供全局导航能力，帮助用户快速定位到页面的各个 Section，提升用户体验和可访问性。

## What Changes

- 新增固定在页面顶部的导航栏组件
- 左侧显示个人 Logo/名字
- 右侧导航链接：首页、项目、联系我
- 点击链接平滑滚动到对应 Section
- 导航栏添加背景模糊效果（毛玻璃）
- **BREAKING**: 无（新增功能）

## Capabilities

### New Capabilities

- `navigation`: 顶部导航栏的展示、导航链接、平滑滚动交互

### Modified Capabilities

- `hero-section`: CTA 按钮的锚点跳转需要与导航栏共享平滑滚动行为（实现层面统一）

## Impact

- 新增 `src/components/Navigation.tsx` 组件
- 修改 `src/App.tsx` 引入 Navigation 组件
- 需要统一平滑滚动工具函数
- 导航栏需要固定在顶部（`position: fixed`），需调整页面布局避免内容被遮挡

## Out-of-Scope（严禁开发）

- 不做搜索功能
- 不做多级下拉菜单
- 不做用户登录和注册
- 不做移动端汉堡菜单（保持简单响应式）
