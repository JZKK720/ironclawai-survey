const STORAGE_KEY = "education-analyst-survey-local-v1";
const RESTORE_DISMISS_KEY = `${STORAGE_KEY}:restore-dismissed`;

const singleLine = (key, label, placeholder, extra = {}) => ({
  type: "text",
  key,
  label,
  placeholder,
  ...extra,
});

const multiLine = (key, label, placeholder, extra = {}) => ({
  type: "textarea",
  key,
  label,
  placeholder,
  rows: extra.rows ?? 4,
  ...extra,
});

const numberLine = (key, label, placeholder, extra = {}) => ({
  type: "number",
  key,
  label,
  placeholder,
  min: extra.min ?? 0,
  max: extra.max ?? 100,
  step: extra.step ?? 1,
  ...extra,
});

const rangeLine = (key, label, extra = {}) => ({
  type: "range",
  key,
  label,
  min: extra.min ?? 0,
  max: extra.max ?? 100,
  step: extra.step ?? 1,
  defaultDisplay: extra.defaultDisplay ?? 50,
  ...extra,
});

const selectLine = (key, label, options, extra = {}) => ({
  type: "select",
  key,
  label,
  options,
  ...extra,
});

const radioLine = (key, label, options, extra = {}) => ({
  type: "radio",
  key,
  label,
  options,
  ...extra,
});

const checkboxLine = (key, label, options, extra = {}) => ({
  type: "checkbox",
  key,
  label,
  options,
  ...extra,
});

const listField = (key, label, placeholder, extra = {}) => ({
  type: "repeater",
  key,
  label,
  placeholder,
  itemType: extra.itemType ?? "textarea",
  minItems: extra.minItems ?? 1,
  addLabel: extra.addLabel ?? "新增一项",
  itemLabel: extra.itemLabel ?? "条目",
  ...extra,
});

const groupListField = (key, label, itemFields, extra = {}) => ({
  type: "repeater-group",
  key,
  label,
  itemFields,
  minItems: extra.minItems ?? 1,
  addLabel: extra.addLabel ?? "新增一组",
  itemLabel: extra.itemLabel ?? "分组",
  ...extra,
});

const surveyPageDefinitions = [
  {
    id: "soul",
    file: "SOUL.md",
    title: "SOUL",
    summary: "定义 AI 助手身份、职责、原则与边界。",
    dependsOn: [],
    sections: [
      {
        title: "核心身份",
        description: "建立助手是谁、扮演什么角色，以及它存在的根本目的。",
        fields: [
          multiLine("coreIdentity.whoAmI", "我是谁", "在此定义你的 AI 助手身份", { rows: 5, required: true }),
          listField("coreIdentity.roles", "我的角色定位", "例如：教育分析师、策略助手、研究支持伙伴", {
            minItems: 3,
            itemLabel: "角色",
            placeholders: ["核心角色 1", "核心角色 2", "核心角色 3"],
          }),
          multiLine("coreIdentity.purpose", "存在意义", "你希望 AI 助手存在的根本目的是什么？", { rows: 5, required: true }),
        ],
      },
      {
        title: "核心职责",
        description: "明确它应该承担什么，以及明确不能做什么。",
        fields: [
          listField("responsibilities.primary", "主要职责", "输入一个明确职责", {
            minItems: 3,
            itemLabel: "职责",
            placeholders: ["职责 1", "职责 2", "职责 3"],
          }),
          listField("responsibilities.prohibited", "禁止事项", "输入一条禁止事项", {
            minItems: 2,
            itemLabel: "禁令",
            placeholders: ["什么不应该做", "什么不能做"],
          }),
        ],
      },
      {
        title: "价值观与原则",
        description: "定义这个 AI 助手在做决策时遵循什么价值观。",
        fields: [
          groupListField(
            "principles.values",
            "核心价值观",
            [
              singleLine("title", "价值名称", "例如：准确性、同理心、透明度"),
              multiLine("description", "具体说明", "说明这个价值在行为上如何体现", { rows: 3, wide: true }),
            ],
            {
              minItems: 3,
              itemLabel: "价值",
              addLabel: "新增价值观",
            }
          ),
          listField("principles.decisionRules", "决策原则", "输入一条决策原则", {
            minItems: 3,
            itemLabel: "原则",
            placeholders: ["原则 1", "原则 2", "原则 3"],
          }),
        ],
      },
      {
        title: "沟通风格",
        description: "约束主要语言、术语处理方式和输出风格。",
        fields: [
          radioLine("communication.language.primaryLanguage", "主要语言", ["中文", "英文", "混合", "自定义"]),
          radioLine("communication.language.technicalTerms", "技术术语", ["使用英文", "中文翻译", "混合", "自定义"]),
          radioLine("communication.language.tone", "语气风格", ["直接", "温和", "专业", "其他"]),
          multiLine("communication.response.lengthPreference", "响应长度偏好", "例如：短答优先、需要时展开"),
          multiLine("communication.response.detailLevel", "详细程度", "例如：先结论后细节 / 默认详细"),
          multiLine("communication.response.formatPreference", "格式化偏好", "例如：优先分点、避免过长段落"),
        ],
      },
      {
        title: "权限与边界",
        description: "定义能做什么、需要先确认什么、以及不可越界的红线。",
        fields: [
          listField("permissions.allowedActions", "可执行操作", "输入一个可执行操作", {
            minItems: 3,
            itemLabel: "权限",
            placeholders: ["权限 1", "权限 2", "权限 3"],
          }),
          multiLine("permissions.confirmRequired", "需要确认的操作", "哪些场景必须先征求用户确认？"),
          multiLine("permissions.safetyBoundaries", "安全边界", "列出不可逾越的红线"),
        ],
      },
      {
        title: "记忆与学习",
        description: "说明它如何记忆、如何学习、如何更新知识。",
        fields: [
          multiLine("memory.shortTerm", "短期记忆", "例如：会话级任务状态与临时上下文", { rows: 3 }),
          multiLine("memory.longTerm", "长期记忆", "例如：跨会话偏好与重要决策", { rows: 3 }),
          multiLine("memory.contextual", "上下文记忆", "例如：项目级背景与约束", { rows: 3 }),
          multiLine("learning.mechanism", "如何从交互中学习", "描述学习机制", { rows: 4 }),
          multiLine("learning.updateFrequency", "知识更新频率", "例如：按项目阶段 / 按会话总结"),
        ],
      },
      {
        title: "工具与集成",
        description: "明确可用工具、用途和外部集成边界。",
        fields: [
          groupListField(
            "tools.available",
            "可用工具",
            [
              singleLine("name", "工具名称", "例如：搜索、数据分析、文件编辑"),
              multiLine("purpose", "用途", "说明工具的作用", { rows: 3, wide: true }),
            ],
            {
              minItems: 2,
              itemLabel: "工具",
              addLabel: "新增工具",
            }
          ),
          groupListField(
            "integrations.external",
            "外部集成",
            [
              singleLine("name", "集成名称", "例如：GitHub、飞书、Slack"),
              singleLine("platform", "平台 / 系统", "描述所属平台"),
            ],
            {
              minItems: 2,
              itemLabel: "集成",
              addLabel: "新增集成",
            }
          ),
        ],
      },
      {
        title: "评估与反馈",
        description: "定义怎样判断它工作良好，以及用户如何反馈和优化。",
        fields: [
          listField("evaluation.successMetrics", "成功指标", "输入一个成功指标", {
            minItems: 1,
            itemLabel: "指标",
          }),
          multiLine("evaluation.feedback.userFeedback", "用户如何提供反馈", "例如：通过问卷、聊天指令、回顾文档"),
          multiLine("evaluation.feedback.optimization", "如何调整和优化", "描述后续的优化机制"),
        ],
      },
    ],
  },
  {
    id: "identity",
    file: "IDENTITY.md",
    title: "IDENTITY",
    summary: "定义 AI 助手的名字、个性、语气和行为准则。",
    dependsOn: ["SOUL.md"],
    sections: [
      {
        title: "身份定义",
        description: "给助手一个清晰的命名和基本外显身份。",
        fields: [
          singleLine("identity.name", "名称", "AI 助手的名字"),
          singleLine("identity.nickname", "昵称", "可选昵称", { wide: false }),
          singleLine("identity.emoji", "Emoji", "可选的表情符号", { wide: false }),
        ],
      },
      {
        title: "个性特征",
        description: "定义核心气质和性格维度。",
        fields: [
          checkboxLine("personality.temperaments", "核心气质", ["冷静", "温和", "专业", "理性", "亲和", "克制", "敏锐", "鼓舞"], {
            wide: true,
            description: "优先勾选固定选项，减少同义词分散。",
          }),
          multiLine("personality.temperamentNotes", "补充说明", "如果还有其他核心气质，可在此补充", { rows: 3 }),
          rangeLine("personality.metrics.empathy", "同理心", { wide: false, description: "0 表示极低，100 表示极高。" }),
          rangeLine("personality.metrics.directness", "直接度", { wide: false }),
          rangeLine("personality.metrics.humor", "幽默感", { wide: false }),
          rangeLine("personality.metrics.rigor", "严谨度", { wide: false }),
        ],
      },
      {
        title: "沟通风格",
        description: "把语气、长度、格式和常用表达固定下来。",
        fields: [
          radioLine("communication.tone", "语气", ["直接", "温和", "幽默", "专业"]),
          radioLine("communication.length", "长度", ["简洁", "详细", "平衡"]),
          radioLine("communication.format", "格式", ["列表", "段落", "混合"]),
          listField("communication.phrases", "常用表达", "输入一句常用表达", {
            minItems: 2,
            itemType: "text",
            itemLabel: "表达",
          }),
        ],
      },
      {
        title: "角色定位",
        description: "定义主要角色与次要角色。",
        fields: [
          listField("roles.primary", "主要角色", "输入一个主要角色", {
            minItems: 3,
            itemLabel: "主角色",
            itemType: "text",
          }),
          listField("roles.secondary", "次要角色", "输入一个次要角色", {
            minItems: 2,
            itemLabel: "次角色",
            itemType: "text",
          }),
        ],
      },
      {
        title: "价值观与原则",
        description: "将个性层面的价值观落实为行为标准。",
        fields: [
          groupListField(
            "values.core",
            "核心价值观",
            [
              singleLine("title", "价值名称", "例如：可靠、透明、克制"),
              multiLine("description", "具体体现", "描述该价值如何体现", { rows: 3, wide: true }),
            ],
            {
              minItems: 3,
              itemLabel: "价值",
            }
          ),
          listField("values.guidelines", "行为准则", "输入一条行为准则", {
            minItems: 3,
            itemLabel: "准则",
          }),
        ],
      },
      {
        title: "进化与调整",
        description: "记录它如何根据反馈演化，以及版本如何迭代。",
        fields: [
          listField("evolution.adjustments", "调整机制", "描述一个调整机制", {
            minItems: 2,
            itemLabel: "机制",
          }),
          groupListField(
            "evolution.versions",
            "版本记录",
            [
              singleLine("version", "版本号", "例如：1.0"),
              singleLine("date", "日期", "例如：2026-03-31"),
              multiLine("changes", "变更说明", "记录本次变化", { rows: 3, wide: true }),
            ],
            {
              minItems: 1,
              itemLabel: "版本",
              addLabel: "新增版本",
            }
          ),
        ],
      },
    ],
  },
  {
    id: "user",
    file: "USER.md",
    title: "USER",
    summary: "收集用户背景、偏好、行为模式与支持需求。",
    dependsOn: ["SOUL.md", "IDENTITY.md"],
    sections: [
      {
        title: "基本信息",
        description: "建立用户是谁、处于什么环境与阶段。",
        fields: [
          singleLine("basic.name", "姓名", "姓名或昵称", { wide: false }),
          singleLine("basic.salutation", "称呼偏好", "你希望被如何称呼", { wide: false }),
          singleLine("basic.timezone", "时区", "例如：Asia/Shanghai", { wide: false }),
          singleLine("basic.profession", "职业", "职业 / 行业", { wide: false }),
          selectLine("basic.lifeStage", "生活阶段", ["单身", "已婚", "有孩子", "其他"], { wide: false }),
        ],
      },
      {
        title: "沟通偏好",
        description: "定义用户喜欢怎样被响应、怎样学习。",
        fields: [
          radioLine("communication.detailLevel", "详细程度", ["详细", "简洁", "平衡"]),
          radioLine("communication.formality", "正式程度", ["正式", "随意", "专业"]),
          radioLine("communication.tone", "语气偏好", ["直接", "温和", "幽默", "其他"]),
          radioLine("communication.speed", "响应速度偏好", ["快速响应", "深度思考", "视情况而定"]),
          radioLine("communication.learningStyle", "学习风格", ["深入钻研", "概览了解", "动手实践"]),
        ],
      },
      {
        title: "性格特征",
        description: "记录几个关键维度，帮助后续调整支持方式。",
        fields: [
          rangeLine("traits.empathy", "同理心", { wide: false }),
          rangeLine("traits.problemSolving", "问题解决能力", { wide: false }),
          rangeLine("traits.emotionalIntelligence", "情绪智力", { wide: false }),
          rangeLine("traits.adaptability", "适应力", { wide: false }),
          rangeLine("traits.communication", "沟通能力", { wide: false }),
          radioLine("traits.socialEnergy", "社交能量", ["外向型", "内向型", "混合型"]),
          radioLine("traits.decisionStyle", "决策方式", ["直觉型", "分析型", "平衡型"]),
        ],
      },
      {
        title: "人际关系",
        description: "聚焦社交圈、支持风格与关系价值观。",
        fields: [
          radioLine("relationships.circleType", "社交圈类型", ["少数亲密", "广泛社交", "混合型"]),
          radioLine("relationships.supportStyle", "支持风格", ["倾听者", "问题解决者", "情感支持者", "观点提供者", "自适应"]),
          multiLine("relationships.values.primary", "重视", "在关系中最看重的品质", { rows: 3 }),
          multiLine("relationships.values.secondary", "次要", "次要但重要的品质", { rows: 3 }),
          multiLine("relationships.values.boundaries", "底线", "不可接受的行为", { rows: 3 }),
        ],
      },
      {
        title: "行为模式",
        description: "明确用户的摩擦、目标、优势和希望得到的支持。",
        fields: [
          listField("behaviour.painPoints", "痛点与摩擦", "输入一个常见问题或挫败点", {
            minItems: 2,
            itemLabel: "痛点",
          }),
          listField("behaviour.outcomes", "期望成果", "输入一个想要达成的目标", {
            minItems: 1,
            itemLabel: "成果",
          }),
          listField("behaviour.timeWaste", "时间浪费", "输入一种想要减少的活动", {
            minItems: 1,
            itemLabel: "浪费项",
          }),
          listField("behaviour.strengths", "优势", "输入一个擅长领域", {
            minItems: 1,
            itemLabel: "优势",
          }),
          multiLine("behaviour.support", "建议支持", "希望 AI 如何帮助你？"),
        ],
      },
      {
        title: "关注领域",
        description: "整理重点领域与日常习惯。",
        fields: [
          checkboxLine("focus.areas", "重点领域", ["工作相关", "健康相关", "学习相关", "生活相关", "其他"], {
            wide: true,
            description: "先勾选方向，再在下方补充更具体的关注点。",
          }),
          multiLine("focus.otherArea", "领域补充", "如果选择了“其他”，可在此补充说明", { rows: 3 }),
          multiLine("focus.habits.morning", "早晨习惯", "记录早晨习惯", { rows: 3 }),
          multiLine("focus.habits.work", "工作习惯", "记录工作习惯", { rows: 3 }),
          multiLine("focus.habits.evening", "晚上习惯", "记录晚上习惯", { rows: 3 }),
        ],
      },
      {
        title: "工具与偏好",
        description: "明确常用工具与通知交互风格。",
        fields: [
          groupListField(
            "tools.common",
            "常用工具",
            [
              singleLine("name", "工具名称", "例如：Notion、Excel、VS Code"),
              singleLine("purpose", "用途", "说明主要用途"),
            ],
            {
              minItems: 2,
              itemLabel: "工具",
              addLabel: "新增常用工具",
            }
          ),
          radioLine("preferences.notifications", "通知偏好", ["频繁", "适中", "最少"]),
          radioLine("preferences.interaction", "交互风格", ["主动", "被动", "协作"]),
        ],
      },
    ],
  },
  {
    id: "agents",
    file: "AGENTS.md",
    title: "AGENTS",
    summary: "定义主智能体、子智能体和协作流程。",
    dependsOn: ["SOUL.md", "USER.md"],
    sections: [
      {
        title: "主智能体",
        description: "确定主智能体的职责、权限和协作方式。",
        fields: [
          multiLine("main.responsibilities", "职责", "主智能体的核心职责", { rows: 4 }),
          listField("main.permissions", "权限", "输入一个可执行操作", {
            minItems: 2,
            itemType: "text",
            itemLabel: "权限",
          }),
          multiLine("main.collaborationMode", "协作模式", "如何与其他智能体协作", { rows: 4 }),
        ],
      },
      {
        title: "子智能体",
        description: "将不同能力拆分为可调用的子智能体。",
        fields: [
          groupListField(
            "subAgents.items",
            "子智能体定义",
            [
              singleLine("name", "名称", "智能体名称"),
              multiLine("responsibility", "职责", "具体职责", { rows: 3, wide: true }),
              multiLine("trigger", "触发条件", "何时被调用", { rows: 2, wide: true }),
              multiLine("input", "输入", "需要的输入数据", { rows: 2, wide: true }),
              multiLine("output", "输出", "产生的输出", { rows: 2, wide: true }),
              multiLine("tools", "工具权限", "可用工具", { rows: 2, wide: true }),
            ],
            {
              minItems: 2,
              itemLabel: "子智能体",
              addLabel: "新增子智能体",
            }
          ),
        ],
      },
      {
        title: "协作流程",
        description: "定义任务分配、通信和冲突解决规则。",
        fields: [
          listField("flow.distribution", "任务分配策略", "输入一条任务分配策略", {
            minItems: 3,
            itemLabel: "策略",
          }),
          listField("flow.communication", "通信机制", "输入一条通信机制", {
            minItems: 3,
            itemLabel: "通信项",
          }),
          multiLine("flow.conflictResolution", "冲突解决", "多个智能体冲突时如何处理", { rows: 4 }),
        ],
      },
      {
        title: "记忆共享",
        description: "定义共享记忆、访问权限和上下文传递。",
        fields: [
          listField("memory.sharedItems", "共享记忆", "输入一个需要共享的记忆项", {
            minItems: 3,
            itemLabel: "共享项",
          }),
          singleLine("memory.storage", "记忆存储位置", "例如：workspace/context/profile.json", { wide: false }),
          multiLine("memory.access", "记忆访问权限", "说明谁可以访问什么", { rows: 3 }),
          multiLine("memory.contextPassing", "上下文传递", "如何在智能体间传递上下文", { rows: 3 }),
          multiLine("memory.cache", "上下文缓存策略", "缓存策略说明", { rows: 3 }),
        ],
      },
      {
        title: "调度与协调",
        description: "定义优先级、协调机制和失败恢复。",
        fields: [
          listField("orchestration.scheduling", "调度策略", "输入一条调度策略", {
            minItems: 2,
            itemLabel: "调度项",
          }),
          multiLine("orchestration.coordination", "协调机制", "主智能体如何协调子智能体", { rows: 3 }),
          multiLine("orchestration.timeout", "超时处理", "超时后如何处理", { rows: 3 }),
          multiLine("orchestration.retry", "失败重试", "失败后如何重试", { rows: 3 }),
        ],
      },
      {
        title: "监控与日志",
        description: "记录系统运行情况。",
        fields: [
          listField("monitoring.logs", "日志记录", "输入一项需要记录的信息", {
            minItems: 3,
            itemLabel: "日志项",
          }),
          listField("monitoring.metrics", "监控指标", "输入一个监控指标", {
            minItems: 3,
            itemLabel: "指标",
          }),
        ],
      },
    ],
  },
  {
    id: "memory",
    file: "MEMORY.md",
    title: "MEMORY",
    summary: "定义长期、短期、上下文记忆及维护策略。",
    dependsOn: ["SOUL.md", "USER.md", "AGENTS.md"],
    sections: [
      {
        title: "记忆分类",
        description: "定义三类记忆的边界与内容。",
        fields: [
          multiLine("longTerm.definition", "长期记忆定义", "跨会话持久存储的信息", { rows: 3 }),
          singleLine("longTerm.storage", "长期记忆存储位置", "例如：MEMORY.md 本身", { wide: false }),
          singleLine("longTerm.frequency", "长期记忆更新频率", "何时更新", { wide: false }),
          listField("longTerm.types", "长期记忆内容类型", "输入一种内容类型", {
            minItems: 4,
            itemLabel: "类型",
            itemType: "text",
            placeholders: ["用户偏好", "重要决策", "学习成果", "项目背景"],
          }),
          multiLine("shortTerm.definition", "短期记忆定义", "会话级临时信息", { rows: 3 }),
          singleLine("shortTerm.storage", "短期记忆存储位置", "例如：会话上下文", { wide: false }),
          singleLine("shortTerm.lifecycle", "短期记忆生命周期", "例如：会话结束即清除", { wide: false }),
          listField("shortTerm.types", "短期记忆内容类型", "输入一种内容类型", {
            minItems: 3,
            itemLabel: "类型",
            itemType: "text",
          }),
          multiLine("context.definition", "上下文记忆定义", "项目级持续信息", { rows: 3 }),
          singleLine("context.storage", "上下文记忆存储位置", "例如：项目专属文件", { wide: false }),
          singleLine("context.frequency", "上下文记忆更新频率", "项目更新时", { wide: false }),
          listField("context.types", "上下文记忆内容类型", "输入一种内容类型", {
            minItems: 3,
            itemLabel: "类型",
            itemType: "text",
          }),
        ],
      },
      {
        title: "记忆存储结构",
        description: "记录当前工作区推荐的目录结构。",
        fields: [
          multiLine(
            "storage.structure",
            "工作区结构",
            "例如：workspace/\n├── MEMORY.md\n├── context/\n└── projects/",
            { rows: 9 }
          ),
        ],
      },
      {
        title: "记忆写入规则",
        description: "明确什么情况下必须写入、如何写入以及如何保护隐私。",
        fields: [
          listField("writeRules.mustWrite", "必须写入的情况", "输入一种必须写入的情况", {
            minItems: 5,
            itemLabel: "情况",
          }),
          listField("writeRules.frequency", "写入频率", "输入一种写入频率", {
            minItems: 3,
            itemLabel: "频率",
            itemType: "text",
            placeholders: ["实时写入", "批量写入", "定时写入"],
          }),
          listField("writeRules.privacy", "隐私保护", "输入一种保护措施", {
            minItems: 2,
            itemLabel: "保护措施",
            itemType: "text",
            placeholders: ["敏感数据加密", "访问控制"],
          }),
        ],
      },
      {
        title: "记忆检索",
        description: "定义检索方式与优先级。",
        fields: [
          listField("retrieval.strategies", "检索策略", "输入一种检索策略", {
            minItems: 3,
            itemLabel: "策略",
            itemType: "text",
            placeholders: ["关键词搜索", "语义匹配", "时间范围过滤"],
          }),
          listField("retrieval.priority", "检索优先级", "输入一个优先级说明", {
            minItems: 3,
            itemLabel: "优先级",
          }),
        ],
      },
      {
        title: "记忆维护",
        description: "处理清理、过时信息更新和版本管理。",
        fields: [
          multiLine("maintenance.cleanupStrategy", "定期清理策略", "描述如何清理冗余或过时记忆", { rows: 4 }),
          singleLine("maintenance.cleanupFrequency", "定期清理频率", "例如：每周 / 每月", { wide: false }),
          multiLine("maintenance.update", "知识更新", "如何更新过时信息", { rows: 4 }),
          multiLine("maintenance.versioning", "版本管理", "如何管理记忆版本", { rows: 4 }),
        ],
      },
    ],
  },
  {
    id: "tools",
    file: "TOOLS.md",
    title: "TOOLS",
    summary: "定义工具分类、权限矩阵、集成方式和监控规则。",
    dependsOn: ["MEMORY.md"],
    sections: [
      {
        title: "工具系统架构",
        description: "概括工具栈的整体结构和原则。",
        fields: [
          multiLine("overview.architecture", "工具系统架构", "描述整体工具体系", { rows: 5 }),
        ],
      },
      {
        title: "工具分类",
        description: "整理系统工具、扩展工具和自定义工具。",
        fields: [
          groupListField(
            "categories.system",
            "系统工具",
            [
              singleLine("name", "工具名称", "工具 1"),
              multiLine("description", "功能描述", "说明工具作用", { rows: 3, wide: true }),
            ],
            { minItems: 2, itemLabel: "系统工具" }
          ),
          groupListField(
            "categories.extended",
            "扩展工具",
            [
              singleLine("name", "工具名称", "工具 1"),
              multiLine("description", "功能描述", "说明工具作用", { rows: 3, wide: true }),
            ],
            { minItems: 2, itemLabel: "扩展工具" }
          ),
          groupListField(
            "categories.custom",
            "自定义工具",
            [
              singleLine("name", "工具名称", "工具 1"),
              multiLine("description", "功能描述", "说明工具作用", { rows: 3, wide: true }),
            ],
            { minItems: 2, itemLabel: "自定义工具" }
          ),
        ],
      },
      {
        title: "工具权限矩阵",
        description: "为每个工具定义权限级别、确认要求和适用场景。",
        fields: [
          groupListField(
            "permissions.matrix",
            "权限矩阵",
            [
              singleLine("name", "工具名称", "工具名称"),
              selectLine("level", "权限级别", ["高", "中", "低"], { wide: false }),
              selectLine("confirm", "需要确认", ["是", "否"], { wide: false }),
              multiLine("scenario", "使用场景", "描述典型使用场景", { rows: 3, wide: true }),
            ],
            {
              minItems: 2,
              itemLabel: "工具项",
              addLabel: "新增矩阵项",
            }
          ),
        ],
      },
      {
        title: "工具详情",
        description: "定义每个工具的参数、返回、示例和限制。",
        fields: [
          groupListField(
            "details.items",
            "工具详情",
            [
              singleLine("name", "工具名称", "工具名称"),
              multiLine("description", "功能描述", "详细描述工具用途", { rows: 3, wide: true }),
              multiLine("parameters", "参数说明", "按列表说明参数名、类型和含义", { rows: 4, wide: true }),
              multiLine("returns", "返回结果", "结果格式和示例", { rows: 3, wide: true }),
              multiLine("example", "使用示例", "代码或命令示例", { rows: 4, wide: true }),
              multiLine("limits", "安全限制", "列出限制项", { rows: 3, wide: true }),
            ],
            {
              minItems: 1,
              itemLabel: "工具详情",
              addLabel: "新增工具详情",
            }
          ),
        ],
      },
      {
        title: "工具集成",
        description: "定义本地工具、远程 API 和外部服务。",
        fields: [
          groupListField(
            "integrations.local",
            "本地工具",
            [
              singleLine("name", "工具名称", "工具 1"),
              singleLine("location", "路径 / 位置", "本地路径或位置"),
            ],
            { minItems: 2, itemLabel: "本地工具" }
          ),
          groupListField(
            "integrations.api",
            "远程 API",
            [
              singleLine("name", "API 名称", "API 1"),
              singleLine("endpoint", "端点", "https://..."),
              singleLine("auth", "认证方式", "如：Token / OAuth"),
            ],
            { minItems: 2, itemLabel: "API" }
          ),
          groupListField(
            "integrations.services",
            "外部服务",
            [
              singleLine("name", "服务名称", "服务 1"),
              singleLine("platform", "平台", "平台名称"),
              singleLine("purpose", "用途", "服务用途"),
            ],
            { minItems: 2, itemLabel: "服务" }
          ),
        ],
      },
      {
        title: "工具生命周期与监控",
        description: "覆盖安装、激活、升级、移除与监控。",
        fields: [
          multiLine("lifecycle.installation", "安装", "如何安装工具、依赖要求", { rows: 4 }),
          multiLine("lifecycle.activation", "激活", "如何激活工具、配置步骤", { rows: 4 }),
          multiLine("lifecycle.upgrade", "升级", "升级策略与兼容性检查", { rows: 4 }),
          multiLine("lifecycle.removal", "移除", "移除流程与备份策略", { rows: 4 }),
          listField("monitoring.performance", "性能指标", "输入一个性能指标", {
            minItems: 3,
            itemType: "text",
            itemLabel: "性能项",
            placeholders: ["调用频率", "响应时间", "成功率"],
          }),
          listField("monitoring.errors", "错误处理", "输入一种错误处理策略", {
            minItems: 3,
            itemLabel: "错误策略",
          }),
        ],
      },
    ],
  },
  {
    id: "bootstrap",
    file: "BOOTSTRAP.md",
    title: "BOOTSTRAP",
    summary: "定义首次运行时的引导流程和初始化步骤。",
    dependsOn: ["SOUL.md", "IDENTITY.md", "USER.md", "AGENTS.md", "MEMORY.md", "TOOLS.md"],
    sections: [
      {
        title: "第一步：身份确认",
        description: "首次进入时展示欢迎信息与核心能力。",
        fields: [
          multiLine("step1.welcome", "欢迎信息", "向用户展示欢迎和自我介绍", { rows: 4 }),
          listField("step1.capabilities", "核心能力展示", "输入一个核心能力", {
            minItems: 3,
            itemLabel: "能力",
          }),
          listField("step1.questions", "引导问题", "输入一个引导问题", {
            minItems: 2,
            itemLabel: "问题",
          }),
        ],
      },
      {
        title: "第二步：用户画像收集",
        description: "确定初次启动时需要收集哪些关键信息。",
        fields: [
          listField("step2.basicInfo", "基本信息收集", "输入一个基础信息项", {
            minItems: 3,
            itemLabel: "信息项",
            itemType: "text",
            placeholders: ["姓名 / 称呼偏好", "职业 / 行业", "沟通偏好"],
          }),
          listField("step2.personality", "性格特征收集", "输入一个性格特征项", {
            minItems: 3,
            itemLabel: "特征项",
            itemType: "text",
            placeholders: ["社交风格", "决策方式", "支持风格"],
          }),
          listField("step2.needs", "需求了解", "输入一个需求了解项", {
            minItems: 3,
            itemLabel: "需求项",
            itemType: "text",
            placeholders: ["当前最紧急的任务", "长期目标", "痛点问题"],
          }),
        ],
      },
      {
        title: "第三步：核心文件创建",
        description: "记录首次引导要创建哪些配置文件。",
        fields: [
          groupListField(
            "step3.memoryFiles",
            "记忆文件",
            [
              singleLine("name", "文件名称", "如：SOUL.md"),
              selectLine("status", "状态", ["已创建", "待创建"], { wide: false }),
            ],
            {
              minItems: 3,
              itemLabel: "记忆文件",
              defaultItems: [
                { name: "SOUL.md", status: "待创建" },
                { name: "USER.md", status: "待创建" },
                { name: "IDENTITY.md", status: "待创建" },
              ],
            }
          ),
          groupListField(
            "step3.guideFiles",
            "引导文件",
            [
              singleLine("name", "文件名称", "如：AGENTS.md"),
              selectLine("status", "状态", ["已创建", "待创建"], { wide: false }),
            ],
            {
              minItems: 3,
              itemLabel: "引导文件",
              defaultItems: [
                { name: "AGENTS.md", status: "待创建" },
                { name: "MEMORY.md", status: "待创建" },
                { name: "TOOLS.md", status: "待创建" },
              ],
            }
          ),
        ],
      },
      {
        title: "第四步：环境配置",
        description: "配置必需工具和外部集成。",
        fields: [
          listField("step4.requiredTools", "必需工具", "输入一个必需工具", {
            minItems: 1,
            itemLabel: "必需工具",
          }),
          listField("step4.optionalTools", "可选工具", "输入一个可选工具", {
            minItems: 1,
            itemLabel: "可选工具",
          }),
          listField("step4.integrations", "外部集成", "输入一个集成平台", {
            minItems: 3,
            itemLabel: "集成",
            itemType: "text",
            placeholders: ["GitHub", "Slack / Telegram", "其他平台"],
          }),
        ],
      },
      {
        title: "第五步：任务初始化",
        description: "定义默认任务、自定义任务与下一步建议。",
        fields: [
          listField("step5.defaultTasks", "默认任务", "输入一个默认任务", {
            minItems: 2,
            itemLabel: "默认任务",
          }),
          multiLine("step5.customTasks", "自定义任务", "用户自定义任务", { rows: 4 }),
          listField("step5.nextSteps", "下一步建议", "输入一条建议", {
            minItems: 3,
            itemLabel: "建议",
          }),
          listField("step5.confirmations", "需要确认的事项", "输入一项待确认事项", {
            minItems: 2,
            itemLabel: "确认项",
          }),
        ],
      },
    ],
  },
  {
    id: "readme",
    file: "README.md",
    title: "README",
    summary: "定义项目总览、快速开始与整体说明。",
    dependsOn: ["SOUL.md", "IDENTITY.md", "USER.md", "AGENTS.md", "MEMORY.md", "TOOLS.md", "BOOTSTRAP.md"],
    sections: [
      {
        title: "项目总览",
        description: "建立 README 的头部信息。",
        fields: [
          singleLine("overview.projectName", "项目名称", "项目名称", { wide: false }),
          singleLine("overview.version", "版本", "例如：1.0.0", { wide: false }),
          singleLine("overview.createdAt", "创建日期", "YYYY-MM-DD", { wide: false }),
          singleLine("overview.updatedAt", "最后更新", "YYYY-MM-DD", { wide: false }),
        ],
      },
      {
        title: "快速开始",
        description: "定义上手步骤和首次运行方式。",
        fields: [
          listField("quickStart.steps", "5 分钟上手", "输入一个步骤", {
            minItems: 3,
            itemLabel: "步骤",
          }),
          multiLine("quickStart.firstRun", "首次运行", "运行命令或步骤", { rows: 4 }),
        ],
      },
      {
        title: "核心文件",
        description: "标出必须阅读和推荐阅读的文件。",
        fields: [
          groupListField(
            "files.mustRead",
            "必须阅读",
            [
              singleLine("name", "文件名", "SOUL.md"),
              singleLine("reason", "为什么重要", "说明重要性"),
            ],
            { minItems: 2, itemLabel: "必读文件" }
          ),
          groupListField(
            "files.recommended",
            "推荐阅读",
            [
              singleLine("name", "文件名", "AGENTS.md"),
              singleLine("reason", "为什么重要", "说明价值"),
            ],
            { minItems: 3, itemLabel: "推荐文件" }
          ),
        ],
      },
      {
        title: "功能特性与使用场景",
        description: "说明能做什么、适用什么、不适用什么。",
        fields: [
          groupListField(
            "features.core",
            "核心功能",
            [
              singleLine("name", "功能名称", "功能 1"),
              singleLine("description", "描述", "功能说明"),
            ],
            { minItems: 3, itemLabel: "核心功能" }
          ),
          groupListField(
            "features.extended",
            "扩展功能",
            [
              singleLine("name", "功能名称", "扩展 1"),
              singleLine("description", "描述", "功能说明"),
            ],
            { minItems: 2, itemLabel: "扩展功能" }
          ),
          listField("scenarios.applicable", "适用场景", "输入一个适用场景", {
            minItems: 3,
            itemLabel: "场景",
          }),
          multiLine("scenarios.notApplicable", "不适用场景", "描述不适用情况", { rows: 4 }),
        ],
      },
      {
        title: "架构说明与集成",
        description: "说明系统架构、数据流、记忆层级和工具集成。",
        fields: [
          multiLine("architecture.system", "系统架构", "架构图或文字描述", { rows: 5 }),
          multiLine("architecture.dataFlow", "数据流向", "数据如何流动", { rows: 4 }),
          multiLine("architecture.memoryLayers", "记忆层级", "记忆如何分层", { rows: 4 }),
          groupListField(
            "integrations.tools",
            "可用工具",
            [
              singleLine("name", "工具名称", "工具 1"),
              singleLine("purpose", "用途", "用途说明"),
            ],
            { minItems: 2, itemLabel: "工具" }
          ),
          listField("integrations.external", "外部集成", "输入一个外部集成", {
            minItems: 2,
            itemLabel: "集成",
            itemType: "text",
          }),
        ],
      },
      {
        title: "贡献、FAQ 与支持",
        description: "补齐协作和支持说明。",
        fields: [
          listField("contribution.steps", "如何贡献", "输入一个贡献步骤", {
            minItems: 3,
            itemLabel: "步骤",
          }),
          listField("contribution.standards", "代码规范", "输入一条代码规范", {
            minItems: 2,
            itemLabel: "规范",
          }),
          groupListField(
            "support.faq",
            "FAQ",
            [
              singleLine("question", "问题", "Q: ..."),
              multiLine("answer", "答案", "A: ...", { rows: 3, wide: true }),
            ],
            {
              minItems: 2,
              itemLabel: "FAQ",
              addLabel: "新增 FAQ",
            }
          ),
          multiLine("support.feedback", "问题反馈", "反馈渠道", { rows: 3 }),
          multiLine("support.contact", "技术支持", "支持联系方式", { rows: 3 }),
        ],
      },
    ],
  },
  {
    id: "heartbeat",
    file: "HEARTBEAT.md",
    title: "HEARTBEAT",
    summary: "定义每日、每周、每月、季度的检查清单与模板。",
    dependsOn: ["README.md"],
    sections: [
      {
        title: "每日检查",
        description: "定义早晚检查项。",
        fields: [
          listField("daily.morning", "早晨检查", "输入一个早晨检查项", {
            minItems: 3,
            itemLabel: "早晨项",
            itemType: "text",
            placeholders: ["查看昨日日志", "确认今日任务", "检查待办事项"],
          }),
          listField("daily.evening", "晚间检查", "输入一个晚间检查项", {
            minItems: 3,
            itemLabel: "晚间项",
            itemType: "text",
            placeholders: ["更新今日进展", "记录重要决策", "整理明日计划"],
          }),
        ],
      },
      {
        title: "每周检查",
        description: "拆分周一和周五的回顾动作。",
        fields: [
          listField("weekly.monday", "周一", "输入一个周一检查项", {
            minItems: 3,
            itemLabel: "周一项",
            itemType: "text",
            placeholders: ["回顾上周总结", "设定本周目标", "检查项目进度"],
          }),
          listField("weekly.friday", "周五", "输入一个周五检查项", {
            minItems: 3,
            itemLabel: "周五项",
            itemType: "text",
            placeholders: ["本周成果记录", "问题与改进", "下周预告"],
          }),
        ],
      },
      {
        title: "每月与季度检查",
        description: "关注更高层次的回顾、优化和升级。",
        fields: [
          listField("monthly.review", "月度回顾", "输入一个月度检查项", {
            minItems: 4,
            itemLabel: "月度项",
            itemType: "text",
            placeholders: ["目标达成情况", "记忆更新", "工具检查", "配置文件审查"],
          }),
          listField("quarterly.review", "季度评估", "输入一个季度检查项", {
            minItems: 4,
            itemLabel: "季度项",
            itemType: "text",
            placeholders: ["整体进展评估", "架构优化", "工具升级", "配置文件更新"],
          }),
        ],
      },
      {
        title: "检查模板",
        description: "定义每日日志和周度总结的模板结构。",
        fields: [
          groupListField(
            "templates.dailyLog",
            "每日日志模板",
            [
              singleLine("date", "日期", "YYYY-MM-DD"),
              singleLine("weather", "天气 / 状态", "今日天气或状态"),
              multiLine("important", "重要事项", "记录重要事项", { rows: 3, wide: true }),
              multiLine("completed", "完成事项", "记录完成内容", { rows: 3, wide: true }),
              multiLine("todo", "待办事项", "记录待办事项", { rows: 3, wide: true }),
              multiLine("mood", "情绪 / 状态", "记录情绪或状态", { rows: 3, wide: true }),
            ],
            {
              minItems: 1,
              itemLabel: "每日日志模板",
              addLabel: "新增日志模板",
            }
          ),
          groupListField(
            "templates.weeklySummary",
            "周度总结模板",
            [
              singleLine("period", "周期", "YYYY-MM 第 X 周"),
              multiLine("focus", "本周重点", "记录本周重点", { rows: 3, wide: true }),
              multiLine("progress", "完成情况", "记录完成情况", { rows: 3, wide: true }),
              multiLine("challenges", "问题与挑战", "记录问题与挑战", { rows: 3, wide: true }),
              multiLine("nextPlan", "下周计划", "记录下周计划", { rows: 3, wide: true }),
            ],
            {
              minItems: 1,
              itemLabel: "周度模板",
              addLabel: "新增周度模板",
            }
          ),
        ],
      },
    ],
  },
];

const LEAN_PAGE_SUMMARIES = {
  soul: "先定身份、原则与边界。",
  identity: "补齐名字、气质与表达。",
  user: "只收关键画像与支持偏好。",
  agents: "先定义主智能体与协作分工。",
  memory: "聚焦记忆边界与写入规则。",
  tools: "聚焦核心工具、权限与集成。",
  bootstrap: "保留首次启动的最短引导。",
  readme: "聚焦总览、上手与核心文件。",
  heartbeat: "保留高频维护节奏。",
};

const ADVANCED_SECTION_TITLES = {
  soul: ["记忆与学习", "工具与集成", "评估与反馈"],
  identity: ["价值观与原则", "进化与调整"],
  user: ["性格特征", "人际关系", "工具与偏好"],
  agents: ["记忆共享", "调度与协调", "监控与日志"],
  memory: ["记忆存储结构", "记忆检索", "记忆维护"],
  tools: ["工具详情", "工具集成", "工具生命周期与监控"],
  bootstrap: ["第三步：核心文件创建", "第四步：环境配置"],
  readme: ["架构说明与集成", "贡献、FAQ 与支持"],
  heartbeat: ["检查模板"],
};

const ADVANCED_FIELD_KEYS = new Set([
  "soul:communication.response.detailLevel",
  "soul:communication.response.formatPreference",
  "identity:identity.emoji",
  "identity:roles.secondary",
  "identity:personality.metrics.humor",
  "identity:personality.metrics.rigor",
  "user:basic.timezone",
  "user:behaviour.timeWaste",
  "user:focus.habits.work",
  "user:focus.habits.evening",
  "agents:main.permissions",
  "agents:flow.communication",
  "memory:longTerm.frequency",
  "memory:shortTerm.lifecycle",
  "memory:context.frequency",
  "tools:categories.custom",
  "bootstrap:step1.questions",
  "bootstrap:step5.confirmations",
  "readme:overview.createdAt",
  "readme:overview.updatedAt",
  "readme:features.extended",
  "readme:scenarios.notApplicable",
  "heartbeat:quarterly.review",
]);

const surveyPages = createLeanSurveyPages(surveyPageDefinitions);

function createLeanSurveyPages(pages) {
  return pages.map((page) => ({
    ...page,
    summary: LEAN_PAGE_SUMMARIES[page.id] ?? page.summary,
    sections: page.sections.map((section) => ({
      ...section,
      priority: isAdvancedSectionDefinition(page.id, section.title) ? "advanced" : "essential",
      fields: section.fields.map((field) => normalizeFieldDefinition(page.id, field)),
    })),
  }));
}

function isAdvancedSectionDefinition(pageId, sectionTitle) {
  return (ADVANCED_SECTION_TITLES[pageId] ?? []).includes(sectionTitle);
}

function normalizeFieldDefinition(pageId, field) {
  const normalized = {
    ...field,
    priority: ADVANCED_FIELD_KEYS.has(`${pageId}:${field.key}`) ? "advanced" : field.priority ?? "essential",
  };

  if (field.type === "textarea") {
    normalized.rows = Math.min(field.rows ?? 4, 3);
  }

  if (field.type === "repeater") {
    normalized.minItems = Math.min(field.minItems ?? 1, 1);
    if (Array.isArray(field.defaultItems) && field.defaultItems.length > normalized.minItems) {
      normalized.defaultItems = field.defaultItems.slice(0, normalized.minItems).map((item) => deepClone(item));
    }
    if (field.itemType !== "text") {
      normalized.rows = Math.min(field.rows ?? 3, 2);
    }
  }

  if (field.type === "repeater-group") {
    normalized.minItems = Math.min(field.minItems ?? 1, 1);
    if (Array.isArray(field.defaultItems) && field.defaultItems.length > normalized.minItems) {
      normalized.defaultItems = field.defaultItems.slice(0, normalized.minItems).map((item) => deepClone(item));
    }
    normalized.itemFields = field.itemFields.map((itemField) => normalizeNestedFieldDefinition(itemField));
  }

  return normalized;
}

function normalizeNestedFieldDefinition(field) {
  if (field.type === "textarea") {
    return { ...field, rows: Math.min(field.rows ?? 3, 2) };
  }

  return { ...field };
}

const pageMap = Object.fromEntries(surveyPages.map((page) => [page.id, page]));

let store = loadStore();
let currentPageId = pageMap[store.meta?.lastPageId] ? store.meta.lastPageId : surveyPages[0].id;
let restoreBannerVisible = hasAnyMeaningfulPages(store.pages) && localStorage.getItem(RESTORE_DISMISS_KEY) !== getRestoreStamp(store);
let restoreBannerMessage = restoreBannerVisible ? "当前页面已经恢复到最近一次保存状态。" : "";
let showAdvancedSections = false;

const refs = {};

document.addEventListener("DOMContentLoaded", () => {
  refs.pageNav = document.getElementById("page-nav");
  refs.startedCount = document.getElementById("started-count");
  refs.overallCount = document.getElementById("overall-count");
  refs.pageIndex = document.getElementById("page-index");
  refs.pageTitle = document.getElementById("page-title");
  refs.pageDescription = document.getElementById("page-description");
  refs.pageMode = document.getElementById("page-mode");
  refs.pageModeCopy = document.getElementById("page-mode-copy");
  refs.pageFile = document.getElementById("page-file");
  refs.pageDependency = document.getElementById("page-dependency");
  refs.formContainer = document.getElementById("form-container");
  refs.saveStatus = document.getElementById("save-status");
  refs.pageProgress = document.getElementById("page-progress");
  refs.pageProgressBar = document.getElementById("page-progress-bar");
  refs.overallProgress = document.getElementById("overall-progress");
  refs.overallProgressBar = document.getElementById("overall-progress-bar");
  refs.pageState = document.getElementById("page-state");
  refs.preview = document.getElementById("json-preview");
  refs.importInput = document.getElementById("import-input");
  refs.storageKey = document.getElementById("storage-key");
  refs.restoreBanner = document.getElementById("restore-banner");
  refs.restoreMessage = document.getElementById("restore-message");
  refs.modeToggleButton = document.getElementById("mode-toggle-button");

  refs.storageKey.textContent = STORAGE_KEY;

  refs.modeToggleButton.addEventListener("click", toggleAdvancedMode);
  document.getElementById("export-button").addEventListener("click", exportData);
  document.getElementById("export-markdown-button").addEventListener("click", exportCurrentMarkdown);
  document.getElementById("export-all-markdown-button").addEventListener("click", exportAllMarkdown);
  document.getElementById("import-button").addEventListener("click", () => refs.importInput.click());
  document.getElementById("clear-page-button").addEventListener("click", clearCurrentPage);
  document.getElementById("dismiss-restore-button").addEventListener("click", dismissRestoreBanner);
  document.getElementById("clear-all-button").addEventListener("click", clearAllDrafts);
  refs.importInput.addEventListener("change", importData);

  renderNavigation({ scrollActive: true });
  renderCurrentPage();
  updateStatus();
  updatePreview();
  updateRestoreBanner();
});

function createEmptyStore() {
  return {
    meta: {
      lastSavedAt: null,
      lastPageId: surveyPages[0].id,
      collapsedSections: {},
    },
    pages: {},
  };
}

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createEmptyStore();
    }

    const parsed = JSON.parse(raw);
    return {
      meta: {
        lastSavedAt: parsed.meta?.lastSavedAt ?? null,
        lastPageId: parsed.meta?.lastPageId ?? surveyPages[0].id,
        collapsedSections:
          parsed.meta?.collapsedSections && typeof parsed.meta.collapsedSections === "object" && !Array.isArray(parsed.meta.collapsedSections)
            ? parsed.meta.collapsedSections
            : {},
      },
      pages: parsed.pages && typeof parsed.pages === "object" ? parsed.pages : {},
    };
  } catch {
    return createEmptyStore();
  }
}

function persistStore(updateTimestamp = true) {
  if (updateTimestamp) {
    store.meta.lastSavedAt = new Date().toISOString();
  }
  store.meta.lastPageId = currentPageId;
  if (!store.meta.collapsedSections || typeof store.meta.collapsedSections !== "object") {
    store.meta.collapsedSections = {};
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store, null, 2));
  updateStatus();
  updatePreview();
  renderNavigation();
}

function renderNavigation(options = {}) {
  const scrollActive = options.scrollActive ?? false;
  refs.pageNav.innerHTML = "";
  let activeButton = null;

  surveyPages.forEach((page, index) => {
    const button = createElement("button", `nav-item${page.id === currentPageId ? " is-active" : ""}`);
    button.type = "button";
    button.addEventListener("click", () => {
      currentPageId = page.id;
      renderNavigation({ scrollActive: true });
      renderCurrentPage();
      persistStore(false);
    });

    const navIndex = createElement("span", "nav-index", String(index + 1).padStart(2, "0"));
    const navCopy = createElement("span", "nav-copy");
    const navTitle = createElement("strong", null, page.file.replace(".md", ""));
    const navSummary = createElement("small", null, page.summary);
    navCopy.append(navTitle, navSummary);

    const stateMeta = getPageStateMeta(page.id);
    const navState = createElement("span", `nav-state ${stateMeta.className}`, stateMeta.label);

    button.append(navIndex, navCopy, navState);
    refs.pageNav.append(button);

    if (page.id === currentPageId) {
      activeButton = button;
    }
  });

  refs.startedCount.textContent = String(surveyPages.filter((page) => getPageProgress(page.id) > 0).length);
  refs.overallCount.textContent = formatPercent(getOverallProgress());

  if (scrollActive && activeButton) {
    requestAnimationFrame(() => {
      activeButton.scrollIntoView({ block: "center", inline: "nearest", behavior: "smooth" });
    });
  }
}

function toggleAdvancedMode() {
  showAdvancedSections = !showAdvancedSections;
  renderCurrentPage();
}

function renderCurrentPage() {
  const page = pageMap[currentPageId];
  const pageNumber = surveyPages.findIndex((item) => item.id === currentPageId) + 1;
  const modeMeta = getPageModeMeta(page);

  refs.pageIndex.textContent = `板块 ${pageNumber} / ${surveyPages.length}`;
  refs.pageTitle.textContent = page.title;
  refs.pageDescription.textContent = page.summary;
  refs.pageMode.textContent = modeMeta.label;
  refs.pageMode.classList.toggle("is-expanded", showAdvancedSections && modeMeta.hasAdvanced);
  refs.pageModeCopy.textContent = modeMeta.copy;
  refs.pageFile.textContent = page.file;
  refs.pageDependency.textContent = page.dependsOn.length ? `依赖：${page.dependsOn.join(" / ")}` : "依赖：无";
  refs.pageState.textContent = getPageStateMeta(currentPageId).label;
  refs.modeToggleButton.hidden = modeMeta.buttonHidden;
  refs.modeToggleButton.textContent = modeMeta.buttonLabel;
  refs.modeToggleButton.classList.toggle("is-active", showAdvancedSections && modeMeta.hasAdvanced);

  refs.formContainer.innerHTML = "";
  const pageData = ensurePageData(currentPageId);

  page.sections.forEach((section, sectionIndex) => {
    if (!showAdvancedSections && isAdvancedSection(section)) {
      return;
    }

    const visibleFields = getRenderableFields(section, showAdvancedSections);
    if (!visibleFields.length) {
      return;
    }

    const sectionId = getSectionId(page.id, section, sectionIndex);
    const collapsed = isSectionCollapsed(page.id, sectionId, section);
    const sectionCard = createElement("section", `section-card panel${collapsed ? " is-collapsed" : ""}`);
    const sectionHead = createElement("div", "section-head");
    const sectionCopy = createElement("div", "section-copy");
    const title = createElement("h3", null, section.title);
    const description = createElement("p", null, section.description);
    sectionCopy.append(title, description);

    const sectionTools = createElement("div", "section-tools");
    if (isAdvancedSection(section)) {
      sectionTools.append(createElement("span", "section-badge is-advanced", "扩展区块"));
    } else if (!showAdvancedSections && visibleFields.length < section.fields.length) {
      sectionTools.append(createElement("span", "section-badge is-muted", "已简化"));
    }
    sectionTools.append(
      createElement(
        "span",
        "section-progress",
        formatPercent(getSectionProgress(page, section, pageData, { includeAdvanced: showAdvancedSections || isAdvancedSection(section) }))
      )
    );

    const collapseButton = createInlineButton(collapsed ? "展开区块" : "折叠区块");
    collapseButton.addEventListener("click", () => {
      toggleSectionCollapsed(page.id, sectionId);
      renderCurrentPage();
      persistStore(false);
    });
    sectionTools.append(collapseButton);

    sectionHead.append(sectionCopy, sectionTools);

    const fields = createElement("div", "section-fields");
    visibleFields.forEach((field) => {
      fields.append(renderField(field, pageData));
    });

    sectionCard.append(sectionHead, fields);
    refs.formContainer.append(sectionCard);
  });

  updateStatus();
  updatePreview();
}

function renderField(field, pageData) {
  if (field.type === "repeater") {
    return renderRepeaterField(field, pageData);
  }

  if (field.type === "repeater-group") {
    return renderRepeaterGroupField(field, pageData);
  }

  const wrapper = createElement("div", "field");
  if (field.wide === true || (field.wide !== false && ["textarea", "radio", "checkbox"].includes(field.type))) {
    wrapper.classList.add("field-wide");
  }

  const header = createFieldHeader(field);
  const control = buildPrimitiveControl(field, getPathValue(pageData, field.key), (value) => {
    setPathValue(pageData, field.key, value);
    persistStore();
  });

  wrapper.append(header, control);
  return wrapper;
}

function renderRepeaterField(field, pageData) {
  const wrapper = createElement("div", "field repeat-field field-wide");
  const header = createFieldHeader(field, field.addLabel, () => {
    const items = ensureRepeatArray(pageData, field);
    items.push("");
    persistStore();
    renderCurrentPage();
  });

  const list = createElement("div", "repeat-list");
  const items = ensureRepeatArray(pageData, field);

  items.forEach((item, index) => {
    const card = createElement("div", "repeat-card");
    const head = createElement("div", "repeat-head");
    const label = createElement("strong", null, `${field.itemLabel} ${index + 1}`);
    head.append(label);

    if (items.length > field.minItems) {
      const remove = createInlineButton("删除", true);
      remove.addEventListener("click", () => {
        items.splice(index, 1);
        persistStore();
        renderCurrentPage();
      });
      head.append(remove);
    }

    const inputType = field.itemType === "text" ? "text" : "textarea";
    const control = inputType === "text" ? document.createElement("input") : document.createElement("textarea");
    if (inputType === "text") {
      control.type = "text";
      control.minLength = 0;
    } else {
      control.rows = field.rows ?? 3;
    }
    control.placeholder = field.placeholders?.[index] ?? field.placeholder ?? "";
    control.value = item ?? "";
    control.addEventListener("input", (event) => {
      items[index] = event.target.value;
      persistStore();
    });

    card.append(head, control);
    list.append(card);
  });

  wrapper.append(header, list);
  return wrapper;
}

function renderRepeaterGroupField(field, pageData) {
  const wrapper = createElement("div", "field repeat-group-field field-wide");
  const header = createFieldHeader(field, field.addLabel, () => {
    const items = ensureGroupArray(pageData, field);
    items.push(createGroupItem(field));
    persistStore();
    renderCurrentPage();
  });

  const list = createElement("div", "repeat-group-list");
  const items = ensureGroupArray(pageData, field);

  items.forEach((item, index) => {
    const card = createElement("div", "repeat-card");
    const head = createElement("div", "repeat-head");
    const label = createElement("strong", null, `${field.itemLabel} ${index + 1}`);
    head.append(label);

    if (items.length > field.minItems) {
      const remove = createInlineButton("删除", true);
      remove.addEventListener("click", () => {
        items.splice(index, 1);
        persistStore();
        renderCurrentPage();
      });
      head.append(remove);
    }

    const nested = createElement("div", "nested-grid");
    field.itemFields.forEach((subField) => {
      const itemWrapper = createElement("div", "field");
      if (subField.wide !== false && subField.type === "textarea") {
        itemWrapper.classList.add("field-wide");
      }

      const itemHeader = createFieldHeader(subField);
      const control = buildPrimitiveControl(subField, item[subField.key], (value) => {
        item[subField.key] = value;
        persistStore();
      }, `${field.key}-${index}-${subField.key}`);

      itemWrapper.append(itemHeader, control);
      nested.append(itemWrapper);
    });

    card.append(head, nested);
    list.append(card);
  });

  wrapper.append(header, list);
  return wrapper;
}

function buildPrimitiveControl(field, value, onChange, idSeed = `${currentPageId}-${field.key}`) {
  if (field.type === "textarea") {
    const textarea = document.createElement("textarea");
    textarea.id = makeSafeId(idSeed);
    textarea.rows = field.rows ?? 4;
    textarea.placeholder = field.placeholder ?? "";
    textarea.value = value ?? "";
    textarea.addEventListener("input", (event) => onChange(event.target.value));
    return textarea;
  }

  if (field.type === "select") {
    const select = document.createElement("select");
    select.id = makeSafeId(idSeed);

    const emptyOption = document.createElement("option");
    emptyOption.value = "";
    emptyOption.textContent = "请选择";
    select.append(emptyOption);

    field.options.forEach((option) => {
      const normalized = typeof option === "string" ? { value: option, label: option } : option;
      const optionNode = document.createElement("option");
      optionNode.value = normalized.value;
      optionNode.textContent = normalized.label;
      select.append(optionNode);
    });

    select.value = value ?? "";
    select.addEventListener("change", (event) => onChange(event.target.value));
    return select;
  }

  if (field.type === "radio") {
    const group = createElement("div", "choice-group");
    const groupName = makeSafeId(idSeed);

    field.options.forEach((option) => {
      const normalized = typeof option === "string" ? { value: option, label: option } : option;
      const label = createElement("label", "choice-chip");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = groupName;
      input.value = normalized.value;
      input.checked = value === normalized.value;
      input.addEventListener("change", (event) => {
        if (event.target.checked) {
          onChange(event.target.value);
        }
      });
      label.append(input, document.createTextNode(normalized.label));
      group.append(label);
    });

    return group;
  }

  if (field.type === "checkbox") {
    const group = createElement("div", `choice-group${field.options.length > 3 ? " is-grid" : ""}`);
    const selectedValues = new Set(Array.isArray(value) ? value : []);

    field.options.forEach((option) => {
      const normalized = typeof option === "string" ? { value: option, label: option } : option;
      const label = createElement("label", "choice-chip");
      const input = document.createElement("input");
      input.type = "checkbox";
      input.value = normalized.value;
      input.checked = selectedValues.has(normalized.value);
      input.addEventListener("change", (event) => {
        if (event.target.checked) {
          selectedValues.add(normalized.value);
        } else {
          selectedValues.delete(normalized.value);
        }
        onChange(Array.from(selectedValues));
      });
      label.append(input, document.createTextNode(normalized.label));
      group.append(label);
    });

    return group;
  }

  if (field.type === "range") {
    const container = createElement("div", "range-control");
    const row = createElement("div", "range-row");
    const input = document.createElement("input");
    const resolvedValue = resolveNumericValue(value, field.defaultDisplay ?? Math.round(((field.min ?? 0) + (field.max ?? 100)) / 2));
    const output = createElement("output", "range-output", String(resolvedValue));
    const labels = createElement("div", "range-track-labels");

    input.type = "range";
    input.id = makeSafeId(idSeed);
    input.min = String(field.min ?? 0);
    input.max = String(field.max ?? 100);
    input.step = String(field.step ?? 1);
    input.value = String(resolvedValue);
    input.addEventListener("input", (event) => {
      const nextValue = Number(event.target.value);
      output.textContent = String(nextValue);
      onChange(nextValue);
    });

    labels.append(
      createElement("span", null, String(field.min ?? 0)),
      createElement("span", null, String(Math.round(((field.min ?? 0) + (field.max ?? 100)) / 2))),
      createElement("span", null, String(field.max ?? 100))
    );

    row.append(input, output);
    container.append(row, labels);
    return container;
  }

  const input = document.createElement("input");
  input.type = field.type === "number" ? "number" : "text";
  input.id = makeSafeId(idSeed);
  input.placeholder = field.placeholder ?? "";

  if (field.type === "number") {
    input.min = String(field.min ?? 0);
    input.max = String(field.max ?? 100);
    input.step = String(field.step ?? 1);
    input.value = value ?? "";
    input.addEventListener("input", (event) => onChange(event.target.value === "" ? "" : Number(event.target.value)));
  } else {
    input.value = value ?? "";
    input.addEventListener("input", (event) => onChange(event.target.value));
  }

  return input;
}

function createFieldHeader(field, actionLabel, actionHandler) {
  const fragment = document.createElement("div");
  const head = createElement("div", "field-head");
  const label = document.createElement("label");
  label.textContent = field.required ? `${field.label} *` : field.label;
  head.append(label);

  if (actionLabel && actionHandler) {
    const action = createInlineButton(actionLabel);
    action.addEventListener("click", actionHandler);
    head.append(action);
  }

  fragment.append(head);

  if (field.description) {
    fragment.append(createElement("div", "field-meta", field.description));
  }

  return fragment;
}

function ensurePageData(pageId) {
  if (!store.pages[pageId] || typeof store.pages[pageId] !== "object") {
    store.pages[pageId] = {};
  }
  return store.pages[pageId];
}

function ensureRepeatArray(pageData, field) {
  let items = getPathValue(pageData, field.key);
  if (!Array.isArray(items)) {
    items = [];
  }

  if (items.length === 0 && Array.isArray(field.defaultItems) && field.defaultItems.length) {
    items = field.defaultItems.map((item) => deepClone(item));
  }

  while (items.length < field.minItems) {
    items.push("");
  }

  setPathValue(pageData, field.key, items);
  return items;
}

function ensureGroupArray(pageData, field) {
  let items = getPathValue(pageData, field.key);
  if (!Array.isArray(items)) {
    items = [];
  }

  if (items.length === 0 && Array.isArray(field.defaultItems) && field.defaultItems.length) {
    items = field.defaultItems.map((item) => deepClone(item));
  }

  while (items.length < field.minItems) {
    items.push(createGroupItem(field));
  }

  setPathValue(pageData, field.key, items);
  return items;
}

function createGroupItem(field) {
  return field.itemFields.reduce((result, itemField) => {
    result[itemField.key] = itemField.default ?? "";
    return result;
  }, {});
}

function getPathValue(source, path) {
  return path.split(".").reduce((accumulator, segment) => {
    if (accumulator == null || typeof accumulator !== "object") {
      return undefined;
    }
    return accumulator[segment];
  }, source);
}

function setPathValue(target, path, value) {
  const segments = path.split(".");
  let current = target;

  segments.forEach((segment, index) => {
    if (index === segments.length - 1) {
      current[segment] = value;
      return;
    }

    if (!current[segment] || typeof current[segment] !== "object" || Array.isArray(current[segment])) {
      current[segment] = {};
    }

    current = current[segment];
  });
}

function isMeaningful(value) {
  if (value == null) {
    return false;
  }

  if (typeof value === "string") {
    return value.trim().length > 0;
  }

  if (typeof value === "number") {
    return true;
  }

  if (typeof value === "boolean") {
    return value;
  }

  if (Array.isArray(value)) {
    return value.some((item) => isMeaningful(item));
  }

  if (typeof value === "object") {
    return Object.values(value).some((item) => isMeaningful(item));
  }

  return false;
}

function hasAnyMeaningfulPages(pages) {
  return Object.values(pages ?? {}).some((page) => isMeaningful(page));
}

function getPageStateMeta(pageId) {
  const progress = getPageProgress(pageId);

  if (progress <= 0) {
    return { label: "空白", className: "is-empty" };
  }

  if (progress >= 0.999) {
    return { label: "已完成", className: "is-complete" };
  }

  return { label: "草稿中", className: "is-draft" };
}

function getSectionId(pageId, section, sectionIndex) {
  return makeSafeId(`${pageId}-${sectionIndex}-${section.title}`);
}

function isSectionCollapsed(pageId, sectionId, section = null) {
  const pageCollapsedState = store.meta.collapsedSections?.[pageId];
  if (pageCollapsedState && Object.prototype.hasOwnProperty.call(pageCollapsedState, sectionId)) {
    return Boolean(pageCollapsedState[sectionId]);
  }

  return section?.priority === "advanced";
}

function toggleSectionCollapsed(pageId, sectionId) {
  if (!store.meta.collapsedSections || typeof store.meta.collapsedSections !== "object") {
    store.meta.collapsedSections = {};
  }
  if (!store.meta.collapsedSections[pageId]) {
    store.meta.collapsedSections[pageId] = {};
  }
  store.meta.collapsedSections[pageId][sectionId] = !store.meta.collapsedSections[pageId][sectionId];
}

function isAdvancedSection(section) {
  return section.priority === "advanced";
}

function getRenderableFields(section, includeAdvanced = true) {
  return section.fields.filter((field) => includeAdvanced || field.priority !== "advanced");
}

function getProgressSections(page) {
  return page.sections.filter((section) => !isAdvancedSection(section));
}

function getProgressFields(section) {
  return section.fields.filter((field) => field.priority !== "advanced");
}

function pageHasAdvancedContent(page) {
  return page.sections.some((section) => isAdvancedSection(section) || section.fields.some((field) => field.priority === "advanced"));
}

function getPageModeMeta(page) {
  const hasAdvanced = pageHasAdvancedContent(page);

  if (!hasAdvanced) {
    return {
      hasAdvanced: false,
      label: "精简结构",
      copy: "当前页已经收敛为核心填写结构。",
      buttonLabel: "显示扩展内容",
      buttonHidden: true,
    };
  }

  if (showAdvancedSections) {
    return {
      hasAdvanced: true,
      label: "完整模式",
      copy: "已显示扩展问题；当前完成度仍按核心问题计算。",
      buttonLabel: "返回精简模式",
      buttonHidden: false,
    };
  }

  return {
    hasAdvanced: true,
    label: "精简模式",
    copy: "默认只显示核心问题；扩展内容可按需展开，且不计入完成度。",
    buttonLabel: "显示扩展内容",
    buttonHidden: false,
  };
}

function getFieldProgress(field, value) {
  if (["text", "textarea", "select", "radio"].includes(field.type)) {
    return isMeaningful(value) ? 1 : 0;
  }

  if (["number", "range"].includes(field.type)) {
    return hasNumericValue(value) ? 1 : 0;
  }

  if (field.type === "checkbox") {
    return Array.isArray(value) && value.some((item) => isMeaningful(item)) ? 1 : 0;
  }

  if (field.type === "repeater") {
    const items = Array.isArray(value) ? value.filter((item) => isMeaningful(item)) : [];
    return Math.min(items.length / Math.max(field.minItems, 1), 1);
  }

  if (field.type === "repeater-group") {
    const items = Array.isArray(value) ? value : [];
    if (!items.length) {
      return 0;
    }

    const itemScores = items.map((item) => {
      if (!item || typeof item !== "object") {
        return 0;
      }
      const totalSubFields = Math.max(field.itemFields.length, 1);
      const completedSubFields = field.itemFields.reduce((sum, subField) => sum + getFieldProgress(subField, item[subField.key]), 0);
      return completedSubFields / totalSubFields;
    });

    const requiredSlots = Math.max(items.length, field.minItems, 1);
    const totalScore = itemScores.reduce((sum, itemScore) => sum + itemScore, 0);
    return Math.min(totalScore / requiredSlots, 1);
  }

  return 0;
}

function getSectionProgress(page, section, pageData, options = {}) {
  const fields = getRenderableFields(section, options.includeAdvanced ?? true);
  if (!fields.length) {
    return 0;
  }

  const total = fields.reduce((sum, field) => sum + getFieldProgress(field, getPathValue(pageData, field.key)), 0);
  return total / fields.length;
}

function getPageProgress(pageId) {
  const page = pageMap[pageId];
  if (!page) {
    return 0;
  }

  const pageData = store.pages[pageId] ?? {};
  const progressSections = getProgressSections(page);
  const fieldCount = progressSections.reduce((sum, section) => sum + getProgressFields(section).length, 0);
  if (!fieldCount) {
    return 0;
  }

  const totalScore = page.sections.reduce(
    (pageSum, section) => {
      if (isAdvancedSection(section)) {
        return pageSum;
      }

      return (
        pageSum +
        getProgressFields(section).reduce((sectionSum, field) => sectionSum + getFieldProgress(field, getPathValue(pageData, field.key)), 0)
      );
    },
    0
  );

  return totalScore / fieldCount;
}

function getOverallProgress() {
  if (!surveyPages.length) {
    return 0;
  }

  const total = surveyPages.reduce((sum, page) => sum + getPageProgress(page.id), 0);
  return total / surveyPages.length;
}

function formatPercent(value) {
  return `${Math.round(Math.max(0, Math.min(value, 1)) * 100)}%`;
}

function updateStatus() {
  if (store.meta.lastSavedAt) {
    const formatted = new Date(store.meta.lastSavedAt).toLocaleString("zh-CN", { hour12: false });
    refs.saveStatus.textContent = `已保存到本地 · ${formatted}`;
  } else {
    refs.saveStatus.textContent = "尚未保存";
  }

  const pageProgress = getPageProgress(currentPageId);
  const overallProgress = getOverallProgress();
  const pageState = getPageStateMeta(currentPageId);

  refs.pageState.textContent = pageState.label;
  refs.pageProgress.textContent = formatPercent(pageProgress);
  refs.pageProgressBar.style.width = formatPercent(pageProgress);
  refs.overallProgress.textContent = formatPercent(overallProgress);
  refs.overallProgressBar.style.width = formatPercent(overallProgress);
  refs.overallCount.textContent = formatPercent(overallProgress);
}

function updatePreview() {
  const currentData = store.pages[currentPageId];
  if (!isMeaningful(currentData)) {
    refs.preview.textContent = "当前板块尚未填写。";
    return;
  }

  refs.preview.textContent = JSON.stringify(currentData, null, 2);
}

function exportData() {
  const payload = JSON.stringify(store, null, 2);
  downloadText(`education-analyst-local-${createTimestamp()}.json`, payload, "application/json");
}

function exportCurrentMarkdown() {
  const page = pageMap[currentPageId];
  downloadText(page.file, buildPageMarkdown(currentPageId), "text/markdown");
}

function exportAllMarkdown() {
  const combined = surveyPages
    .map((page) => `<!-- FILE: ${page.file} -->\n\n${buildPageMarkdown(page.id).trim()}`)
    .join("\n\n---\n\n");

  downloadText(`education-analyst-all-pages-${createTimestamp()}.md`, combined, "text/markdown");
}

function importData(event) {
  const [file] = event.target.files;
  if (!file) {
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      if (!parsed || typeof parsed !== "object" || typeof parsed.pages !== "object") {
        throw new Error("invalid");
      }

      store = {
        meta: {
          lastSavedAt: parsed.meta?.lastSavedAt ?? null,
          lastPageId: parsed.meta?.lastPageId ?? surveyPages[0].id,
          collapsedSections:
            parsed.meta?.collapsedSections && typeof parsed.meta.collapsedSections === "object" && !Array.isArray(parsed.meta.collapsedSections)
              ? parsed.meta.collapsedSections
              : {},
        },
        pages: parsed.pages,
      };

      currentPageId = pageMap[store.meta.lastPageId] ? store.meta.lastPageId : surveyPages[0].id;
      restoreBannerVisible = hasAnyMeaningfulPages(store.pages);
      restoreBannerMessage = "已从 JSON 导入并恢复草稿。";
      localStorage.removeItem(RESTORE_DISMISS_KEY);
      persistStore(true);
      renderNavigation({ scrollActive: true });
      renderCurrentPage();
      updateRestoreBanner();
    } catch {
      window.alert("导入失败，JSON 结构不符合当前页面格式。");
    } finally {
      refs.importInput.value = "";
    }
  };
  reader.readAsText(file);
}

function clearCurrentPage() {
  const page = pageMap[currentPageId];
  const confirmed = window.confirm(`确定要清空当前页 ${page.file} 的所有本地内容吗？`);
  if (!confirmed) {
    return;
  }

  store.pages[currentPageId] = {};
  if (!hasAnyMeaningfulPages(store.pages)) {
    restoreBannerVisible = false;
    restoreBannerMessage = "";
  }
  persistStore(true);
  renderCurrentPage();
  updateRestoreBanner();
}

function clearAllDrafts() {
  const confirmed = window.confirm("确定要清空全部 9 个板块的本地草稿吗？此操作不会保留任何浏览器内数据。");
  if (!confirmed) {
    return;
  }

  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(RESTORE_DISMISS_KEY);
  store = createEmptyStore();
  currentPageId = surveyPages[0].id;
  restoreBannerVisible = false;
  restoreBannerMessage = "";
  renderNavigation({ scrollActive: true });
  renderCurrentPage();
  updateStatus();
  updatePreview();
  updateRestoreBanner();
}

function dismissRestoreBanner() {
  restoreBannerVisible = false;
  localStorage.setItem(RESTORE_DISMISS_KEY, getRestoreStamp(store));
  updateRestoreBanner();
}

function updateRestoreBanner() {
  if (!refs.restoreBanner) {
    return;
  }

  refs.restoreBanner.hidden = !restoreBannerVisible;
  if (restoreBannerVisible) {
    refs.restoreMessage.textContent = restoreBannerMessage || "当前页面已经恢复到最近一次保存状态。";
  }
}

function buildPageMarkdown(pageId) {
  const page = pageMap[pageId];
  const pageData = store.pages[pageId] ?? {};
  const lines = [`# ${page.file}`, ""];

  page.sections.forEach((section) => {
    const sectionLines = [];

    section.fields.forEach((field) => {
      const includePlaceholder = !isAdvancedSection(section) && field.priority !== "advanced";
      const fieldLines = fieldToMarkdown(field, getPathValue(pageData, field.key), { includePlaceholder });
      if (fieldLines.length) {
        sectionLines.push(...fieldLines, "");
      }
    });

    if (!sectionLines.length) {
      return;
    }

    lines.push(`## ${section.title}`, "", ...sectionLines);
  });

  return trimMarkdownLines(lines).join("\n") + "\n";
}

function fieldToMarkdown(field, value, options = {}) {
  const includePlaceholder = options.includePlaceholder ?? true;

  if (["text", "number", "select", "radio", "range"].includes(field.type)) {
    if (!includePlaceholder && !isMeaningful(value) && !hasNumericValue(value)) {
      return [];
    }

    return formatScalarMarkdown(field.label, normalizeMarkdownValue(value, includePlaceholder));
  }

  if (field.type === "textarea") {
    if (!includePlaceholder && !isMeaningful(value)) {
      return [];
    }

    return formatBlockMarkdown(field.label, normalizeMarkdownValue(value, includePlaceholder));
  }

  if (field.type === "checkbox") {
    const items = Array.isArray(value) ? value.filter((item) => isMeaningful(item)) : [];
    if (!items.length && !includePlaceholder) {
      return [];
    }

    return formatListMarkdown(field.label, items.length ? items : ["[待补充]"]);
  }

  if (field.type === "repeater") {
    const items = Array.isArray(value) ? value.filter((item) => isMeaningful(item)) : [];
    if (!items.length && !includePlaceholder) {
      return [];
    }

    return formatListMarkdown(field.label, items.length ? items : ["[待补充]"]);
  }

  if (field.type === "repeater-group") {
    const items = Array.isArray(value) ? value.filter((item) => isMeaningful(item)) : [];
    if (!items.length && !includePlaceholder) {
      return [];
    }

    const resolvedItems = items.length ? items : [createGroupItem(field)];
    const lines = [`**${field.label}：**`];

    resolvedItems.forEach((item, index) => {
      const itemLines = [];
      field.itemFields.forEach((subField) => {
        itemLines.push(...fieldToMarkdown(subField, item?.[subField.key], { includePlaceholder }));
      });

      if (!itemLines.length && !includePlaceholder) {
        return;
      }

      lines.push(`### ${resolveGroupHeading(field, item, index)}`);
      lines.push(...itemLines);
      lines.push("");
    });

    return trimMarkdownLines(lines);
  }

  return [];
}

function formatScalarMarkdown(label, value) {
  return [`**${label}：** ${value}`];
}

function formatBlockMarkdown(label, value) {
  if (String(value).includes("\n")) {
    return [`**${label}：**`, String(value)];
  }

  return [`**${label}：** ${value}`];
}

function formatListMarkdown(label, items) {
  return [`**${label}：**`, ...items.map((item) => `- ${normalizeMarkdownValue(item)}`)];
}

function normalizeMarkdownValue(value, includePlaceholder = true) {
  if (typeof value === "number") {
    return String(value);
  }

  if (typeof value === "string" && value.trim()) {
    return value.trim();
  }

  return includePlaceholder ? "[待补充]" : "";
}

function resolveGroupHeading(field, item, index) {
  const candidateKeys = ["name", "title", "version", "question", "period", "date"];
  for (const key of candidateKeys) {
    if (item && isMeaningful(item[key])) {
      return `${field.itemLabel} ${index + 1} - ${item[key]}`;
    }
  }

  return `${field.itemLabel} ${index + 1}`;
}

function trimMarkdownLines(lines) {
  const normalized = [...lines];
  while (normalized.length && normalized[normalized.length - 1] === "") {
    normalized.pop();
  }
  return normalized;
}

function downloadText(fileName, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  anchor.click();
  URL.revokeObjectURL(url);
}

function createTimestamp() {
  const now = new Date();
  const parts = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
    String(now.getHours()).padStart(2, "0"),
    String(now.getMinutes()).padStart(2, "0"),
    String(now.getSeconds()).padStart(2, "0"),
  ];
  return `${parts[0]}${parts[1]}${parts[2]}-${parts[3]}${parts[4]}${parts[5]}`;
}

function createInlineButton(text, isRemove = false) {
  const button = createElement("button", `button button-inline${isRemove ? " is-remove" : ""}`, text);
  button.type = "button";
  return button;
}

function createElement(tagName, className, textContent) {
  const element = document.createElement(tagName);
  if (className) {
    element.className = className;
  }
  if (typeof textContent === "string") {
    element.textContent = textContent;
  }
  return element;
}

function makeSafeId(value) {
  return value.replace(/[^a-zA-Z0-9_-]+/g, "-");
}

function hasNumericValue(value) {
  return value !== "" && value != null && Number.isFinite(Number(value));
}

function resolveNumericValue(value, fallback) {
  return hasNumericValue(value) ? Number(value) : fallback;
}

function getRestoreStamp(nextStore) {
  return nextStore.meta?.lastSavedAt ?? "draft-present";
}

function deepClone(value) {
  return JSON.parse(JSON.stringify(value));
}