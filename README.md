# IronclawAI助理

[![License: Apache 2.0](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](./LICENSE)
![Frontend: Static](https://img.shields.io/badge/frontend-static%20site-2ea44f)
![Survey: 9 Pages](https://img.shields.io/badge/survey-9%20pages-0969da)
![Docker Ready](https://img.shields.io/badge/docker-ready-2496ED?logo=docker&logoColor=white)

AI助理分析能力问卷台，由智方云 CubeCloud.io 维护。

这是一个纯前端静态应用，用于承载 IronclawAI助理 的 9 个核心配置板块问卷。当前版本默认以精简模式展示核心问题，支持本地填写、JSON 导入导出、Markdown 导出，以及基于 Docker 的静态部署。

## English Overview

This repository contains a static frontend survey app for collecting and exporting AI assistant configuration data across nine fixed categories: SOUL, IDENTITY, USER, AGENTS, MEMORY, TOOLS, BOOTSTRAP, README, and HEARTBEAT.

The app is lean by default, supports local draft persistence in the browser, JSON import/export, current-page and full-project Markdown export, and local deployment through Docker Compose.

### Quick Start

Run with Python:

```powershell
python -m http.server 5500
```

Run with Docker Compose:

```powershell
docker compose up --build -d
```

Open `http://127.0.0.1:5500/index.html` or `http://127.0.0.1:8081` depending on the mode you use.

For contribution workflow and license or branding constraints, see `CONTRIBUTING.md`, `LICENSE`, `NOTICE`, `BRANDING.md`, and `TRADEMARKS.md`.

## 项目定位

这个仓库用于采集和整理 AI 助理配置资料，覆盖以下 9 个固定板块：

- SOUL
- IDENTITY
- USER
- AGENTS
- MEMORY
- TOOLS
- BOOTSTRAP
- README
- HEARTBEAT

每个板块对应一页表单，统一在单页前端中录入，并可导出为结构化内容，便于后续整理、交付或再次导入。

## 功能概览

- 9 个分类 Survey 页面统一录入
- 默认精简模式，仅展示核心问题，扩展问题可按需展开
- 浏览器本地草稿保存
- 当前页与全部页面 Markdown 导出
- JSON 导入导出
- Docker / Docker Compose 部署

## 技术结构

- `index.html`：主页面结构与入口
- `styles.css`：界面样式与响应式布局
- `app.js`：问卷 schema、渲染逻辑、导入导出与本地存储
- `legal.html`：法律与品牌说明页
- `Dockerfile` / `docker-compose.yml`：静态部署与本地容器运行

## 数据与导出

- 本地草稿保存在浏览器 `localStorage`
- 默认本地存储键为 `education-analyst-survey-local-v1`
- 支持 JSON 导出与重新导入
- 支持当前页 Markdown 导出
- 支持全部页面 Markdown 汇总导出
- 精简模式默认隐藏扩展问题，但不会破坏已有导入数据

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

说明：当前 Docker 镜像会复制静态文件到 nginx 容器中，因此前端文件修改后需要重新 `build` 或 `up --build` 才能在容器中看到更新。

## 开发与协作

建议后续改动统一使用分支和 PR 流程：

1. 从 `main` 创建新分支，例如 `feat/...`、`fix/...`、`chore/...`
2. 保持单个分支只处理一个主题，避免混入无关改动
3. 提交前验证本地页面加载、JSON 导入导出、Markdown 导出和 Docker 启动
4. 推送分支后通过 Pull Request 合并回 `main`

更详细的贡献约定见 `CONTRIBUTING.md`。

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