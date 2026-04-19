## ADDED Requirements

### Requirement: 关于我区域布局
系统 SHALL 在 Projects Section 下方显示关于我区域，采用左右布局（左侧照片、右侧简介）。

#### Scenario: 正常加载显示
- **WHEN** 用户滚动到关于我区域
- **THEN** 显示左右布局：左侧形象照片，右侧个人简介

#### Scenario: 暗黑模式切换
- **WHEN** 用户切换暗黑模式
- **THEN** 背景和文字颜色正确切换

#### Scenario: 响应式布局（边界场景）
- **WHEN** 屏幕宽度小于 768px
- **THEN** 布局从左右降级为垂直堆叠（照片在上，简介在下）

### Requirement: 形象照片展示
左侧 SHALL 展示一张萌化美丽可爱的形象照片。

#### Scenario: 照片加载显示
- **WHEN** 照片区域进入视口
- **THEN** 使用 lazy loading 加载萌化形象照片

#### Scenario: 照片比例保持
- **WHEN** 屏幕尺寸变化
- **THEN** 照片使用 object-cover 保持比例，不变形

### Requirement: 个人简介内容
右侧 SHALL 展示 3 段个人简介文字。

#### Scenario: 简介内容显示
- **WHEN** 关于我区域渲染完成
- **THEN** 显示 3 段个人简介文字

#### Scenario: 文字可读性
- **WHEN** 切换暗黑模式
- **THEN** 文字颜色与背景保持足够对比度

### Requirement: 品牌标签展示
下方 SHALL 展示品牌标签区域。

#### Scenario: 标签显示
- **WHEN** 关于我区域渲染完成
- **THEN** 在简介下方显示品牌标签（如"不学无术"）

#### Scenario: 标签样式
- **WHEN** 用户查看品牌标签
- **THEN** 标签以 badge/chip 样式显示，视觉清晰
