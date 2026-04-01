# SOUL 页面表单大纲

## 页面目标
收集 AI 助手的核心身份、职责边界、价值观、沟通方式、权限、记忆机制、工具集成和评估方式，作为整套配置问卷中的一个独立页面。

## 页面定位
- 页面类型：单页面 Survey
- 所属分类：助手定义 / Agent Profile
- 建议展示方式：分区卡片式长表单，不做步骤切换
- 建议提交结果：结构化 JSON 或表单对象，供后续生成配置文件

## 页面结构

### 1. 核心身份
- 我是谁
- 我的角色定位
- 存在意义

### 2. 核心职责
- 主要职责
- 禁止事项

### 3. 价值观与原则
- 核心价值观
- 决策原则

### 4. 沟通风格
- 语言偏好
- 响应模式

### 5. 权限与边界
- 可执行操作
- 需要确认的操作
- 安全边界

### 6. 记忆与学习
- 记忆类型
- 学习机制

### 7. 工具与集成
- 可用工具
- 外部集成

### 8. 评估与反馈
- 成功指标
- 反馈机制

## 建议字段

### 核心身份
- `coreIdentity.whoAmI`
  - 标签：我是谁
  - 类型：textarea
  - 建议：必填，4-6 行

- `coreIdentity.roles`
  - 标签：我的角色定位
  - 类型：repeater of textarea
  - 建议：默认 3 项，每项 2-3 行，可增删

- `coreIdentity.purpose`
  - 标签：存在意义
  - 类型：textarea
  - 建议：必填，4-6 行

### 核心职责
- `responsibilities.primary`
  - 标签：主要职责
  - 类型：repeater of textarea
  - 建议：默认 3 项，可增删

- `responsibilities.prohibited`
  - 标签：禁止事项
  - 类型：repeater of textarea
  - 建议：默认 2 项，可增删

### 价值观与原则
- `principles.values`
  - 标签：核心价值观
  - 类型：repeater of grouped inputs
  - 子字段：`title` + `description`
  - 建议：默认 3 组，`title` 用单行输入，`description` 用 textarea

- `principles.decisionRules`
  - 标签：决策原则
  - 类型：repeater of textarea
  - 建议：默认 3 项，可增删

### 沟通风格
- `communication.language.primaryLanguage`
  - 标签：主要语言
  - 类型：radio or select
  - 选项：中文 / 英文 / 混合 / 自定义

- `communication.language.technicalTerms`
  - 标签：技术术语
  - 类型：radio or select
  - 选项：使用英文 / 中文翻译 / 混合 / 自定义

- `communication.language.tone`
  - 标签：语气风格
  - 类型：radio with optional other
  - 选项：直接 / 温和 / 专业 / 其他

- `communication.response.lengthPreference`
  - 标签：响应长度偏好
  - 类型：textarea

- `communication.response.detailLevel`
  - 标签：详细程度
  - 类型：textarea

- `communication.response.formatPreference`
  - 标签：格式化偏好
  - 类型：textarea

### 权限与边界
- `permissions.allowedActions`
  - 标签：可执行操作
  - 类型：repeater of textarea
  - 建议：默认 3 项，可增删

- `permissions.confirmRequired`
  - 标签：需要确认的操作
  - 类型：textarea

- `permissions.safetyBoundaries`
  - 标签：安全边界
  - 类型：textarea

### 记忆与学习
- `memory.shortTerm`
  - 标签：短期记忆
  - 类型：textarea

- `memory.longTerm`
  - 标签：长期记忆
  - 类型：textarea

- `memory.contextual`
  - 标签：上下文记忆
  - 类型：textarea

- `learning.mechanism`
  - 标签：如何从交互中学习
  - 类型：textarea

- `learning.updateFrequency`
  - 标签：知识更新频率
  - 类型：textarea or select

### 工具与集成
- `tools.available`
  - 标签：可用工具
  - 类型：repeater of grouped inputs
  - 子字段：`name` + `purpose`
  - 建议：默认 2 组，可增删

- `integrations.external`
  - 标签：外部集成
  - 类型：repeater of grouped inputs
  - 子字段：`name` + `platform`
  - 建议：默认 2 组，可增删

### 评估与反馈
- `evaluation.successMetrics`
  - 标签：成功指标
  - 类型：repeater of textarea

- `evaluation.feedback.userFeedback`
  - 标签：用户如何提供反馈
  - 类型：textarea

- `evaluation.feedback.optimization`
  - 标签：如何调整和优化
  - 类型：textarea

## 交互建议
- 使用顶部页面标题和简短说明，告诉用户这是“AI 助手定义”页面。
- 每个大区块使用卡片容器，避免整页成为纯文本墙。
- 对重复项使用“新增一项 / 删除一项”按钮，而不是写死数量。
- 对 `主要语言`、`技术术语`、`语气风格` 使用单选控件，减少自由输入成本。
- 对含说明性质的字段优先使用 textarea，符合当前模板风格。

## 当前假设
- 每个模板文件对应一个独立 Survey 页面。
- 最终 `index.html` 可以承载多个分类页面，但 `SOUL.md` 本身不是多步骤向导。
- 占位符字段默认偏向多行输入，枚举项除外。

## 待确认点
- `核心价值观` 是否固定为“名称 + 说明”的双字段结构。
- `响应长度偏好`、`详细程度`、`格式化偏好` 是否后续要收敛成标准选项。
- 最终 `index.html` 是单页切换分类，还是左侧导航 + 右侧内容区。

## 下一步建议
先把这个页面转成一个实际 HTML 版本，命名为 `soul-page.html` 或直接并入最终的 `index.html` 首屏。