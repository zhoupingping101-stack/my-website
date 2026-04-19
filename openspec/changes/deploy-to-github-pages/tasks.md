## Phase 1: 构建配置

- [x] 1.1 读取并修改 `vite.config.ts` 添加 `base: '/my-website/'`
- [x] 1.2 安装 `gh-pages` 依赖
- [x] 1.3 在 `package.json` 添加 deploy 脚本

## Phase 2: Git 仓库配置

- [x] 2.1 检查是否已存在 Git 仓库
- [x] 2.2 如果没有，初始化 Git 仓库
- [x] 2.3 引导用户创建 GitHub 远程仓库
- [x] 2.4 关联远程仓库 origin

## Phase 3: 部署执行

- [ ] 3.1 执行 `npm run build` 构建项目
- [ ] 3.2 执行 `npm run deploy` 部署到 GitHub Pages
- [ ] 3.3 验证部署成功并获取访问地址

## Phase 4: 验证

- [ ] 4.1 验证网站在 GitHub Pages 可访问
- [ ] 4.2 验证资源加载无 404
- [ ] 4.3 验证路由跳转正常
