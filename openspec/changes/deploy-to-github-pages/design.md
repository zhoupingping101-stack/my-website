## Context

个人品牌站已完成所有功能开发（Hero、Navigation、Projects、About、SEO），现在需要部署到 GitHub Pages 实现公开访问。

## Goals / Non-Goals

**Goals:**
- 配置 Vite 的 `base` 选项为 `/my-website/`
- 添加 `gh-pages` 依赖和 deploy 脚本
- 初始化 Git 仓库并关联 GitHub 远程
- 执行部署到 GitHub Pages

**Non-Goals:**
- 不自定义域名配置
- 不做 CI/CD 自动化部署
- 不做多环境配置

## Decisions

### 1. Vite Base 配置
- **决策**: 在 `vite.config.ts` 中设置 `base: '/my-website/'`
- **理由**: GitHub Pages 托管在子路径下，需要配置 base 确保资源路径正确
- **替代方案**: 使用自定义域名 → 否决，当前使用免费 GitHub Pages 子域名

### 2. 部署工具
- **决策**: 使用 `gh-pages` npm 包
- **理由**: 官方推荐方案，简单可靠，一条命令完成部署
- **替代方案**: GitHub Actions → 否决，当前不需要自动化

### 3. 仓库命名
- **决策**: 仓库名为 `my-website`
- **理由**: 与 base path 一致，最终 URL 为 `username.github.io/my-website/`
- **替代方案**: 使用 `username.github.io` 仓库 → 否决，当前命名已确定

## Risks / Trade-offs

| 风险 | 缓解措施 |
|------|----------|
| 部署后资源路径 404 | 确保 base 配置正确，build 后检查 dist 目录 |
| 路由跳转后刷新 404 | GitHub Pages 支持 SPA，无需额外配置 |
| 部署脚本权限问题 | 使用 GitHub Token 或 SSH 认证 |

## Migration Plan

1. 安装 `gh-pages` 依赖
2. 配置 `vite.config.ts` base 选项
3. 添加 deploy 脚本到 `package.json`
4. 初始化 Git 并关联远程仓库
5. 执行 `npm run deploy`
