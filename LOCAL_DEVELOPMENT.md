# Minto 本机开发

本机使用项目专用 Node.js 24.23.0、Next.js 与 SQLite。代码由当前定制版本维护，源码入口为 `https://github.com/liu-yanling/Minto`。本说明和 `.command` 启动器用于这台 Mac；通用部署请阅读仓库首页。

## 启动与停止

双击 `start-dev.command`，或在项目根目录运行：

```sh
./start-dev.command
```

打开 http://127.0.0.1:3000。修改页面和代码后自动更新，终端按 Control+C 停止。已有同一项目服务时，启动器会提示现有地址。

本次部署启动的服务在后台运行，日志位于 `.logs/dev-server.log`。双击 `stop-dev.command` 可停止这个后台服务；需要重新启动时再运行 `start-dev.command`。

## 常用开发命令

先进入项目根目录，为当前终端选择项目 Node：

```sh
export PATH="$PWD/.local-runtime/node_modules/.bin:$PATH"
node --version
npm run typecheck
npm run lint
npm test
```

新增数据库变更后按官方说明维护迁移，再运行 `npm run prisma:generate` 和 `npm run prisma:migrate`。开发服务运行时不要向同一个 `.next` 目录执行生产构建。

## 源码入口

| 路径 | 用途 |
| --- | --- |
| `app/`、`app/api/` | 页面与 API |
| `components/` | 工作台与编辑界面 |
| `lib/ai/` | 模型适配、能力与提示词 |
| `lib/detail-runs/service-v5.ts`、`lib/detail-runs/v5/` | 新商品详情页工作流 |
| `lib/tasks/` | 任务调度 |
| `lib/translation/` | 图片翻译 |
| `prisma/schema.prisma` | SQLite 数据模型 |

修改代码前阅读 `AGENTS.md`。项目目前主要提供电商图片与图文工作流；视频和漫剧功能需要另行开发。

## 配置与数据

- `.env`：本机配置，已生成独立 APP_SECRET，不包含模型 API Key。
- `prisma/dev.db`：本机业务数据库。
- `storage/`：上传图片、生成结果及日志。
- `.local-runtime/`：本项目专用 Node.js，不替换系统 Node。
- 在网页“设置 → 模型服务”填写自己的服务地址、API Key 与模型。API 生成会按服务商规则计费；部署验证不调用付费生成接口。
- `.env`、数据库、素材与运行日志不应提交到 Git。

## 分发说明

仓库保留完整技术文档与历史示例。当前为浏览器开发模式；若要打包桌面应用，需要准备 Electron 和对应系统原生依赖。发布源码时排除 `.local-runtime/`、`.env`、数据库、storage 和日志。原始许可声明保留在 `LICENSE`。
