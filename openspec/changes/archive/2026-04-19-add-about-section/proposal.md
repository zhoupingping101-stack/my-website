## Why

为个人品牌站添加"关于我"区域，让访问者更深入了解你的个人背景、技术热情与品牌特色。这是个人品牌站建立情感连接的核心区域。

## What Changes

- 新增 About Section，位于 Projects Section 下方
- 左右布局：左侧展示萌化形象照片，右侧展示个人简介（3 段文字）
- 下方展示品牌标签区域
- 支持明暗模式切换

## Capabilities

### New Capabilities

- `about-section`: 关于我区域的布局、形象展示、个人简介、品牌标签

### Modified Capabilities

- 无

## Impact

- 新增 `src/components/AboutSection.tsx` 组件
- 修改 `src/App.tsx` 引入 About Section
- 使用静态数据（照片 URL + 简介文本）
- 图片使用 lazy loading

## Out-of-Scope（严禁开发）

- 不做联系表单功能
- 不做社交媒体链接
- 不做技能进度条/技术栈图标
- 不做简历下载功能
