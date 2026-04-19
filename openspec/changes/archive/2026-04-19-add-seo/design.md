## Context

个人品牌站已有完整的功能区域（Hero、Navigation、Projects、About），但缺少基础 SEO 优化。当前 index.html 使用默认标题，缺少 meta 描述和社交分享标签。

## Goals / Non-Goals

**Goals:**
- 设置 HTML 的 `<title>` 和 `<meta name="description">`
- 添加 Open Graph meta 标签（og:title, og:description, og:image, og:url）
- 添加 Twitter Card meta 标签
- 审查并优化语义化 HTML 结构
- 添加 `robots.txt` 允许 Google 爬虫索引

**Non-Goals:**
- 不做 sitemap.xml 生成
- 不做结构化数据（JSON-LD）
- 不做 SSR/静态生成

## Decisions

### 1. Meta 标签方案
- **决策**: 直接在 index.html 中设置静态 meta 标签
- **理由**: 个人品牌站内容相对静态，无需动态 SEO，静态标签最简单
- **替代方案**: 使用 react-helmet 动态设置 → 否决，增加依赖，当前不需要

### 2. 社交分享图片
- **决策**: 使用占位图服务生成一张社交分享图片（1200x630 OG 标准尺寸）
- **理由**: 无需实际设计图片，快速实现
- **替代方案**: 设计实际图片 → 否决，当前阶段占位图足够

### 3. 语义化 HTML
- **决策**: 使用 HTML5 语义标签（`<header>`, `<main>`, `<section>`, `<footer>`）
- **理由**: 提升可访问性和 SEO，React 组件可直接用语义标签包裹
- **替代方案**: 保持当前 `<div>` 结构 → 否决，语义化对 SEO 有益

### 4. robots.txt 配置
- **决策**: 放置在 public/ 目录，允许所有爬虫（`User-agent: *`, `Allow: /`）
- **理由**: GitHub Pages 会直接服务于 public 目录下的文件
- **替代方案**: 使用 Vite 插件生成 → 否决，静态文件更简单

## Risks / Trade-offs

| 风险 | 缓解措施 |
|------|----------|
| meta 内容过时 | 在 proposal 中明确内容，后续可更新 |
| 社交图片占位图不专业 | 后续可替换为实际设计图片 |
| 语义化改动可能影响样式 | 审查现有样式，确保无破坏 |
