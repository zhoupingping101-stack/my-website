## Why

将个人品牌站部署到 GitHub Pages，实现免费的静态网站托管，让全球访问者可以通过 URL 访问你的作品集。

## What Changes

- 配置 Vite 的 `base` 选项为 `'/my-website/'`
- 在 `package.json` 中添加 deploy 脚本
- 添加 `gh-pages` 依赖
- 初始化 Git 仓库并关联 GitHub 远程仓库
- 执行部署到 GitHub Pages

## Capabilities

### New Capabilities

- `deployment`: GitHub Pages 部署配置和脚本

### Modified Capabilities

- 无

## Impact

- 修改 `vite.config.ts` 添加 base 配置
- 修改 `package.json` 添加 scripts 和 dependencies
- 需要创建 GitHub 仓库
- 部署后网站地址：`https://your-username.github.io/my-website/`

## Out-of-Scope（严禁开发）

- 不做自定义域名配置
- 不做 CI/CD 自动化部署
- 不做多环境配置
