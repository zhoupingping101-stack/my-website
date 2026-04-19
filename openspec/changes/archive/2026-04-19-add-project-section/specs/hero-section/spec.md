## MODIFIED Requirements

### Requirement: CTA 按钮交互
Hero Section 的 CTA 按钮 SHALL 跳转到 Projects Section（而非之前的占位符位置）。

#### Scenario: 锚点跳转
- **WHEN** 用户点击 Hero Section 的 CTA 按钮
- **THEN** 系统 SHALL 平滑滚动跳转到 Projects Section（id="projects"）

#### Scenario: 外链跳转
- **WHEN** CTA 配置为外链模式（如 GitHub）且用户点击按钮
- **THEN** 系统 SHALL 在新标签页打开外部链接

#### Scenario: 按钮悬浮效果
- **WHEN** 鼠标悬浮在 CTA 按钮上
- **THEN** 按钮 SHALL 显示悬浮态视觉反馈
