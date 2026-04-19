## ADDED Requirements

### Requirement: Vite Base 配置
系统 SHALL 配置 Vite 的 `base` 选项为 `/my-website/` 以适配 GitHub Pages 托管路径。

#### Scenario: 构建资源路径
- **WHEN** 执行 `npm run build`
- **THEN** dist 目录中所有资源路径以 `/my-website/` 开头

#### Scenario: 生产环境加载
- **WHEN** 网站在 `https://username.github.io/my-website/` 加载
- **THEN** JS/CSS 资源正确加载，无 404 错误

### Requirement: Deploy 脚本
系统 SHALL 在 `package.json` 中添加 deploy 脚本。

#### Scenario: 执行部署命令
- **WHEN** 运行 `npm run deploy`
- **THEN** 自动构建并推送 dist 目录到 gh-pages 分支

### Requirement: Git 仓库配置
系统 SHALL 初始化 Git 仓库并关联 GitHub 远程仓库。

#### Scenario: Git 仓库初始化
- **WHEN** 项目目录执行 `git init`
- **THEN** 创建本地 Git 仓库

#### Scenario: 远程仓库关联
- **WHEN** 添加 remote origin
- **THEN** 可以 push 到 GitHub 仓库

### Requirement: GitHub Pages 访问
系统 SHALL 部署完成后可通过 URL 访问。

#### Scenario: 主页访问
- **WHEN** 访问 `https://username.github.io/my-website/`
- **THEN** 正确显示个人品牌站首页

#### Scenario: 路由跳转
- **WHEN** 点击导航链接或 CTA 按钮
- **THEN** 页面内滚动正常，无 404 错误
