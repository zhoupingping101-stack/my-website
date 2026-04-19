## MODIFIED Requirements

### Requirement: CTA 按钮交互
Hero Section 的 CTA 按钮 SHALL 使用统一的平滑滚动行为，与导航栏保持一致。

#### Scenario: 锚点跳转
- **WHEN** CTA 配置为站内锚点模式且用户点击按钮
- **THEN** 系统 SHALL 使用统一平滑滚动工具跳转到目标 Section

#### Scenario: 外链跳转
- **WHEN** CTA 配置为外链模式（如 GitHub）且用户点击按钮
- **THEN** 系统 SHALL 在新标签页打开外部链接

#### Scenario: 按钮悬浮效果
- **WHEN** 鼠标悬浮在 CTA 按钮上
- **THEN** 按钮 SHALL 显示悬浮态视觉反馈
