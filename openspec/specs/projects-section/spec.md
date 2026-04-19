# projects-section Specification

## Purpose
TBD - created by archiving change add-project-section. Update Purpose after archive.
## Requirements
### Requirement: 项目展示区布局
系统 SHALL 在 Hero Section 下方显示项目展示区，采用卡片式布局展示最少 4 个项目。

#### Scenario: 正常加载显示
- **WHEN** 页面滚动到项目展示区
- **THEN** 显示网格布局的项目卡片，最少 4 个

#### Scenario: 暗黑模式切换
- **WHEN** 用户切换暗黑模式
- **THEN** 项目卡片背景色和文字颜色正确切换

#### Scenario: 响应式布局（边界场景）
- **WHEN** 屏幕宽度小于 768px
- **THEN** 卡片布局从网格降级为单列垂直堆叠

### Requirement: 项目卡片内容
每个项目卡片 SHALL 包含项目截图、名称、见解、GitHub 链接。

#### Scenario: 卡片内容显示
- **WHEN** 项目卡片渲染完成
- **THEN** 显示项目截图、名称、见解描述、GitHub 链接图标

#### Scenario: 图片懒加载
- **WHEN** 项目卡片进入视口
- **THEN** 项目截图使用 lazy loading 加载

### Requirement: 悬浮特效
系统 SHALL 在鼠标悬浮时显示微特效。

#### Scenario: 鼠标悬浮效果
- **WHEN** 鼠标悬浮在项目卡片上
- **THEN** 卡片轻微上浮并显示阴影效果

#### Scenario: GitHub 链接悬浮
- **WHEN** 鼠标悬浮在 GitHub 链接图标上
- **THEN** 图标颜色变化提供视觉反馈

