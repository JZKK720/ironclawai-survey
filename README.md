# IronclawAI助理

AI助理分析能力问卷台，由智方云 CubeCloud.io 维护。

这是一个纯前端静态应用，用于承载 IronclawAI助理 的 9 个核心配置板块问卷，默认以精简模式展示核心问题，支持本地填写、JSON 导入导出、Markdown 导出，以及基于 Docker 的静态部署。

## 功能概览

- 9 个分类 Survey 页面统一录入
- 默认精简模式，仅展示核心问题，扩展问题可按需展开
- 浏览器本地草稿保存
- 当前页与全部页面 Markdown 导出
- JSON 导入导出
- Docker / Docker Compose 部署

## 本地运行

### 方式 1：Python 静态服务

```powershell
python -m http.server 5500
```

打开：`http://127.0.0.1:5500/index.html`

### 方式 2：Docker Compose

```powershell
docker compose up --build -d
```

打开：`http://127.0.0.1:8081`

停止：

```powershell
docker compose down
```

## 许可与品牌

本项目代码采用 Apache License 2.0 发布，允许免费使用、修改、分发和提交贡献。

但以下名称、标识和品牌资产不随代码许可证开放，相关权利仍归智方云 CubeCloud.io 所有：

- 智方云
- CubeCloud
- cubecloud.io
- IronclawAI助理
- AI助理分析能力问卷台
- 相关 Logo、图标、品牌文案和视觉识别元素

详情见以下文件：

- `LICENSE`
- `NOTICE`
- `CONTRIBUTING.md`
- `BRANDING.md`
- `TRADEMARKS.md`

## 贡献

欢迎提交 Issue、改进建议和代码贡献。

提交贡献即表示你同意：

- 你的代码贡献将以 Apache-2.0 许可纳入本项目
- 你不会移除或误导性使用智方云 CubeCloud.io 的品牌归属说明
- 你不会暗示你的分发版本获得了智方云 CubeCloud.io 的官方背书，除非另有书面许可