<p align="center">
  <img src="public/minto-metal-icon.png" alt="Minto Logo" width="88" />
</p>

<h1 align="center">Minto</h1>
<p align="center">AI 商品素材与图文创作工作台</p>
<p align="center">商品素材生成 · 素材图文翻译 · 通用平台图文 · 历史记录</p>
<p align="center"><a href="README.en.md">English</a> · <a href="#快速开始">快速开始</a> · <a href="#技术文档">技术文档</a> · <a href="LICENSE">MIT License</a></p>

![Minto 深蓝金属工作台](docs/assets/minto-workspace.webp)

Minto 是可本地部署、可二次开发的 AI 电商图片与内容创作工作台。上传商品原图、核对资料和提示词，即可制作商品主图与详情图；也能翻译已有图片，或从一个主题生成配图、标题、正文和标签。

当前版本采用深蓝金属外观：海军蓝背景、钢蓝卡片、银灰文字与冰蓝高光。支持手机布局，提供可切换的银蓝浅色模式。它是现有 MIT 代码基础上的定制开发版本，许可与原始版权声明保留在 [LICENSE](LICENSE)。

## 四个创作入口

| 功能 | 用途 | 输出 |
| --- | --- | --- |
| **商品素材生成** | 上传商品原图，核对商品资料、逐页提示词与风格样图 | 主图、详情图、分图 ZIP 与详情长图 |
| **素材图文翻译** | 翻译商品图或详情图中的文字，支持多语言和批量处理 | 译图、原图对照与下载文件 |
| **通用平台图文** | 描述主题与风格，生成配图、标题、正文和标签 | 图文草稿，默认 3:4 竖版，可指定 1–8 页 |
| **历史记录** | 查看已有创作和翻译记录 | 继续编辑、处理未完成任务、下载已有结果 |

通用平台图文沿用现有社交图文工作流。发布前需按目标平台调整内容与尺寸；当前不包含自动发布、视频生成或漫剧制作。

## 界面预览

| 图文创作 | 外观设置 |
| --- | --- |
| ![Minto 图文创作](docs/assets/minto-social.webp) | ![Minto 外观设置](docs/assets/minto-appearance.webp) |

以上为当前版本的实际界面截图，使用无凭据的独立浏览器拍摄。文档中的旧版演示和验收案例属于历史归档，不代表本次重新进行了付费模型测试。

## 快速开始

需要 **Node.js 24**。推荐从源码运行；本仓库暂未发布 Minto 桌面安装包。

```sh
git clone https://github.com/liu-yanling/Minto.git
cd Minto
npm ci
cp .env.example .env
```

将 `.env` 中的 `APP_SECRET` 替换为自己的随机长字符串，再运行：

```sh
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000)。进入用户菜单 → API 配置，填写服务地址与自己的 API Key。Key 只保存在当前浏览器，请不要写进源码、提交记录或截图。

如果不需要桌面打包，可以用 `npm ci --ignore-scripts` 跳过 Electron 下载，再手动运行 `npm run prisma:generate`。

## 模型配置

| 方案 | 文本、识图与规划 | 生图与参考图编辑 |
| --- | --- | --- |
| 火山统一服务 | Doubao Seed 2.1 Lite（Responses） | Seedream 5.0 Flash |
| 分开配置 | DeepSeek 或其他兼容服务 | 单独保存火山 Seedream Key |

本机接入记录使用模型目录中实际返回的 `doubao-seed-2-1-lite-260915` 与 `doubao-seedream-5-0-flash-260915`。请先确认自己的账号已开通对应模型、余额充足；目录可见不等于生图权限已验证，实际可用性以调用结果为准。火山地址为 `https://ark.cn-beijing.volces.com/api/v3`。

其他文本与图像接口仍保留现有兼容路径，具体参数和验证范围见 [模型兼容说明](docs/provider-compatibility.md) 与 [Seedream 接入说明](docs/releases/local-seedream.md)。不支持的图像参数会在提交前拒绝；失败不会自动换模型重发。

## 工作流与数据

- 单商品流程：上传素材 → 核对资料 → 逐页策划 → 风格校样 → 导出成品。
- 详情任务可设置 0–10 张主图、0–20 张详情图，两项不能同时为 0。
- 保存已完成的规划、提示词和图片；超时或断线后保留检查点，未知结果重试需要明确授权，可能再次计费。
- 数据默认在 `prisma/dev.db` 和 `storage/`；浏览器模式与桌面模式各自使用对应运行目录。
- 本地运行仍需联网调用所选模型服务，素材会发送给对应服务商，调用费用由其计收。
- 上传素材、生成图片、数据库、API Key、运行日志与本机 Node 环境不包含在源码仓库中。

## 二次开发

基于 Next.js 14、React 18、TypeScript、Prisma / SQLite，保留 Electron 桌面构建代码。

| 位置 | 内容 |
| --- | --- |
| `lib/brand.ts`、`public/minto-metal-logo.svg` | 名称与 Logo |
| `app/globals.css`、`components/layout/` | 主题、布局与导航 |
| `lib/workspace-copy.ts` | 四个板块的名称与介绍 |
| `lib/ai/`、`lib/services/provider-*.ts` | 模型适配与凭据传递 |
| `lib/detail-runs/v5/` | 商品素材工作流、检查点与恢复 |
| `lib/translation/` | 图片翻译 |
| `components/xiaohongshu/` | 现有图文工作流，内部标识保持兼容 |
| `prisma/` | 数据模型与迁移 |

```sh
npm run lint
npm test
npm run test:detail
```

自动回归使用模拟模型和独立临时数据库。不要把生产密钥或真实业务数据库用于测试。开发服务运行期间，不要向同一 `.next` 目录执行生产构建。

桌面打包命令为 `npm run dist:mac` 和 `npm run dist:win`。打包需下载 Electron 并准备对应系统的原生依赖；Minto 桌面产物尚未单独验收，不将源码构建能力等同于已发布安装包。

## 技术文档

完整技术文档与历史案例保留在仓库中：

- [产品功能与技术指南](docs/reference/product-guide.md)
- [Minto 界面与名称调整](docs/releases/local-ui-refresh.md)
- [Seedream 接入与统一配置](docs/releases/local-seedream.md)
- [V5 商品工作流](docs/detail-experience/v5-workflow.md) · [V4 恢复与可靠性](docs/workflow-v4-reliability.md)
- [图片翻译](docs/translation-workflow.md) · [批量处理](docs/batch-detail-workflow.md)
- [任务队列](docs/global-task-queue.md) · [费用与监控](docs/api-billing.md)
- [数据管理](docs/data-management.md) · [兼容与验收范围](docs/optimization-acceptance.md)
- [历史案例](docs/examples/README.md) · [历史界面与操作演示](docs/screenshots/README.md)
- [开发指南](AGENTS.md) · [AI 文档索引](llms.txt)

## 许可

源码采用 [MIT License](LICENSE)。分发源码或软件时，请保留其中的版权与许可声明。模型服务、模型输出及素材的使用规则以对应服务商和权利人的约定为准。
