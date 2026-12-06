# 产品功能与技术指南

本文保留功能、工作流、限制与开发说明。历史案例和旧版界面是归档资料，不代表当前 Minto 的最新外观或重新进行的实测。源码运行以仓库首页说明为准。

## 主要功能

稳定性优化：任务记录区分失败、结果未确认和待查询；新单图/编辑/小红书异步任务支持查询原结果。图像选项按已知模型能力限制并标注证据。日志尾读与空闲轮询已优化。详见 [优化与验收范围](../optimization-acceptance.md)，自动回归使用模拟接口；另获授权的 CloseAI、EvoLink 真实调用覆盖单商品、批量详情、编辑、整套与独立翻译、小红书（历史验收曾包含已移除的 Agent 文件导出），具体模型和边界见[真实验收记录](../provider-live-acceptance.md)。




| 场景 | 功能 |
| --- | --- |
| 电商详情页 | 商品识别、购买价值规划、整套分镜、主图与详情图生成、手机样机预览 |
| 完整内容策划 | 需求与痛点、卖点与证据、场景、已知参数、使用说明和购买决策信息；未知事实先确认 |
| 多平台视觉 | 通用电商、淘宝/天猫、拼多多、抖音和小红书提示词，按类目与任务应用 |
| 批量处理 | 文件夹商品批次、全局任务队列、逐张保存、失败查看和继续操作 |
| 图片翻译 | 单张、多张、文件夹、多语言批量；独立进度与预览页，上传支持刷新续传和请求防重复，每套每种语言只保存一份结果；旧重复原图作品隐藏但保留原图对照；固定提示词，不运行商品规划 Agent |
| 编辑与交付 | 逐图编辑、历史版本、原图/译图对照、分图 ZIP、完整详情长图 |
| 监控 | 当前阶段、文本及每张图片耗时、API 费用与稳定性图表、人民币费用估算 |
| 用户中心 | 头像与用户名、最近 12 个月消耗热力图、模型配置、外观与关于页面 |

详情任务支持 **0–10 张头图、0–20 张详情图，两项不能同时为 0**。平台预设用于内容与视觉制作，不会自动发布到平台，也不导出商城网站。

## 软件截图与操作视频

用一张台灯原图做 3 张头图和 4 张详情图。45 秒录屏覆盖选择页数、核对资料、逐页查看提示词、确认风格样图，以及下载分图 ZIP 和详情长图。

[![操作片段：上传、逐页策划、风格校样和手机预览](../screenshots/v0.4.1/preview.webp)](../screenshots/v0.4.1/walkthrough.mp4)

**[▶ 观看 v0.4.1 操作视频（MP4，中文字幕）](../screenshots/v0.4.1/walkthrough.mp4)** · [按步骤查看八张截图](../screenshots/README.md)

| 上传商品原图 | 确认风格样图 |
| --- | --- |
| [![上传台灯原图](../screenshots/v0.4.1/01-upload.jpg)](../screenshots/v0.4.1/01-upload.jpg) | [![核对即将用于整套的台灯详情样图](../screenshots/v0.4.1/06-style.jpg)](../screenshots/v0.4.1/06-style.jpg) |

视频录自运行中的 v0.4.1。演示中回放了台灯实测保存的模型结果，界面操作、图片保存和两种导出均在录制时实际执行。

## 实际生成案例

### 卧式吸尘器 · 4 张头图与 8 张详情

从一张商品原图开始。头图用整机、清洁组件、透明集尘盒和家居场景呈现商品；详情页依次展开地刷、软管连接和实际推行动作。下方四张选自这次任务保存的 12 张成品。

[![卧式吸尘器实测节选，依次为整机头图、集尘盒头图、软管连接详情和地刷使用详情](../examples/canister-vacuum/preview.jpg)](../examples/canister-vacuum/README.md)

[逐张查看 12 张成品与商品原图](../examples/canister-vacuum/README.md) · [查看八屏详情长图](../examples/canister-vacuum/detail-long.jpg)

### 四款商品的 Minto 实测

同样的 **3 张头图 + 4 张详情**，台灯可以查看转轴与桌面摆放，斜挎包可以看肩带和拉链，耳机可以看耳罩，计时器可以看旋钮刻度。四组都从 AI 生成的商品原图开始，经 Minto 完成七页出图，共 28 张。点击商品名可对照原图、逐张成品和四屏长图。

[![台灯、月牙包、耳机与计时器的实测头图](../examples/v0.4.1/workflow-preview.jpg)](../examples/README.md)

[柠檬黄折臂台灯](../examples/v0.4.1/lamp/README.md) · [梅紫色月牙斜挎包](../examples/v0.4.1/bag/README.md) · [钴蓝色头戴式耳机](../examples/v0.4.1/headphones/README.md) · [松绿色机械厨房计时器](../examples/v0.4.1/timer/README.md)

### 从畅销品类到四套原创设计

推车看收纳层次，沥水器看内篮与外碗，瑜伽垫看纹理与收卷，餐垫看织纹与包边。四组均由图像模型基于同一商品参考图完成整套设计，案例页附品牌官网的畅销选题来源。

[![推车、沥水器、瑜伽垫与餐垫的原创头图](../examples/v0.4.1/category-preview.jpg)](../examples/README.md)

[番茄红三层收纳推车](../examples/v0.4.1/cart/README.md) · [薄荷绿手摇沙拉沥水器](../examples/v0.4.1/spinner/README.md) · [陶橙色纹理瑜伽垫](../examples/v0.4.1/yoga/README.md) · [靛蓝包边编织餐垫](../examples/v0.4.1/placemat/README.md)

[全部商品案例与往期存档](../examples/README.md)

## V4 工作流

```text
PREPARE → PLAN → WAITING_INPUT（需要确认时）→ ART_DIRECTION
        → WAITING_PROMPTS（预览、修改并确认每页提示词）
        → GENERATE（只补全未生成图片）
        → COMPLETED / PARTIAL / FAILED
```

- **生成前确认**：新建单商品和批量详情任务在分镜完成后暂停，所有图片的实际生图提示词在同一页展开。可连续修改、统一保存和确认，确认后才生图；刷新、停止和继续保留已保存的修改。重复确认不重复派发，旧任务维持原恢复方式，小红书流程不受影响。
- **程序调度**：模型返回规划和分镜 JSON；首张 HERO 完成后处理其余图片，并发上限为 2。
- **本地排版**：以 `textBlocks[].text` 为正文来源，自动同步换行，保留参数、数字、单位和表格；自然润色不触发整套重做。
- **按检查点继续**：复用完成的规划、分镜和图片；请求前记录 ID，心跳租约防止重复执行者覆盖状态。
- **不确定请求不自动重试**：超时、断网、无效响应可能已经计费，需用户明确授权重试。停止阻止后续调度，已发出的请求收尾并保存结果。
- **只补全失败图片**：取消单图与整套模型质检，所有图片已保存即完成。旧质检超时和不通过记录不再阻塞任务，已有图片不因恢复而重画。

补充选项、手动编辑和明确重试会增加调用次数。详见 [V4 恢复与可靠性](../workflow-v4-reliability.md)。

商品规划等待完整响应的上限为 180 秒；HTTP 200 或流开始不代表规划已完成。超时会暂停并保留不确定请求，需在任务详情明确重试，不自动重新提交。

## 源码运行

需要 Git、**Node.js 24** 和 npm。

```bash
git clone https://github.com/liu-yanling/Minto.git
cd Minto
npm ci
```

复制 `.env.example` 为 `.env`：PowerShell 使用 `Copy-Item .env.example .env`，macOS/Linux 使用 `cp .env.example .env`。设置自己的 `APP_SECRET` 后执行：

```bash
npm run prisma:generate
npm run prisma:migrate
npm run docs:sync
npm run dev
```

访问 `http://localhost:3000`。默认数据库位于 `prisma/dev.db`，图片和日志位于 `storage/`。生产运行使用 `npm run build`、`npm start`；先停止占用同一 `.next` 的开发服务。桌面构建使用独立 `.next-desktop`。

重复执行启动命令会复用同项目的服务；其他程序占用端口时明确报错，不自动换端口、不清理缓存。默认监听 `127.0.0.1:3000`，可显式传入 `--hostname` / `--port`。翻译上传断点保存在当前浏览器的 IndexedDB 中，清除站点数据会移除尚未提交的本地草稿。

| 配置 | 用途 |
| --- | --- |
| `DATABASE_URL` | SQLite 文件位置 |
| `STORAGE_ROOT` | 图片、资产和监控记录目录 |
| `APP_SECRET` | 本地应用密钥，真实值不要提交 |
| `LOCK_BASE_URL` | 私有部署的固定模型网关，也兼容旧变量别名 |
| `NEXT_PUBLIC_SITE_URL` | 可选公开域名，仅用于品牌元数据；不会将工作区变成公开官网，本地使用留空 |

这是个人本地工作台，公网共享前需配置访问控制、TLS 和数据隔离。`robots.txt` / `noindex` 是搜索提示，不是访问权限控制。

## 开发、测试与打包

```bash
npm test                 # 隔离数据库与模拟 Provider，不调用付费模型
npm run test:detail      # 工作流、恢复和排版重点测试
npm run typecheck
npm run build:desktop
npm run dist:green       # Windows 本机打包 x64 ZIP
npm run dist:mac         # macOS 本机打包当前架构 ZIP
npm run smoke:desktop   # 包内 SQLite、Prisma、sharp 与页面冒烟验证
```

[发布流水线](../../.github/workflows/desktop-release.yml)后续只在原生 Windows x64 和 macOS Apple Silicon 环境构建并验证，全部通过后发布EXE、DMG、两个 ZIP 与 SHA256 校验文件。v0.3.2 已启动的 Intel Mac 构建仍按原流程完成，后续不再提供新 Intel Mac 包。开发者数据库、密钥、测试输出和生成报告不进入发布包。

```text
app/                    页面与 API
components/             编辑器、手机预览、设置、监控和队列
lib/detail-runs/        V4 状态机、请求账本、检查点、租约和排版
lib/translation/        独立固定提示词翻译
lib/ai/                 Provider 适配与场景提示词
lib/monitor/            用量、计费、热力图和耗时
prisma/                 数据模型与迁移
desktop/                Electron 与本地服务启动
tests/                  隔离的单元及流程测试
```

代码助手应先读 [AGENTS.md](../../AGENTS.md)。[llms.txt](../../llms.txt) 是产品事实与文档索引，`npm run docs:sync` 同步到应用的 `/llms.txt`。历史设计文档继续保留，以当前代码、测试和 V4 文档为准。

## 费用、数据与限制

- 软件开源不代表模型免费。文本、图像生成、编辑、翻译与明确重试可能产生 Provider 费用。
- 监控区分接口金额、按用量估算、粗估和未计价记录。界面显示人民币，汇率和单价可编辑，不是实时结算账单。见[计费说明](../api-billing.md)。
- API Key 默认在当前浏览器本地存储，请求时传给本地服务，不存入项目数据库；桌面与普通浏览器的配置互相独立。
- 数据可保存在本地，但生成所需图片和描述会发送至配置的模型服务；不是完全离线生成器。
- 需人工核对商品外观、文案、翻译、参数和营销说法。选中的模拟候选保留来源记录，不能据此宣称实测、认证或未经核实的销售承诺。
- 旧工作流只保留查看/导出，不迁移到 V4；需要新流程请创建新任务。沿用现有 SQLite 模型和 API 路径。

## 常见问题

### Minto 是免费的 AI 电商详情页生成器吗？

源码采用 MIT 许可，可以自行部署。AI 模型调用不免费赠送额度：商品识别、规划、生图、编辑和翻译可能由你配置的服务商收费。先用一张图片验证模型、费用和效果，再增加数量。[计费说明](../api-billing.md)。

### 能只生成商品主图，或者只生成详情图吗？

可以。详情任务支持 0–10 张主图和 0–20 张详情图，合计至少一张。小红书独立支持 1–8 张竖版配图，默认五张。

### 支持哪些模型服务？需要手动选协议吗？

填写服务地址与现有 API Key，发现模型并保存各角色默认值即可。文本/识图自动兼容 Responses、Chat Completions、Anthropic Messages 和 Gemini。图像支持标准 Images、Gemini 与已描述的 EvoLink 异步接口。CloseAI 支持手动选用模型广场型号，具体权限由当前密钥决定。[兼容边界](../provider-compatibility.md)与[真实验收范围](../provider-live-acceptance.md)单独记录。

### 图片翻译会重新规划整套详情页吗？

不会。翻译使用独立的固定提示词流程，提供原图与译图对照。商品编辑、翻译和导出结果仍应人工核对，不能承诺像素完全一致或文案永不出错。[翻译流程](../translation-workflow.md)。

### 断线、超时后会重复扣费吗？

已完成步骤按检查点复用。已保存上游任务编号时继续查询原任务；结果不确定的请求不会自动重发，需明确处理后再继续。模型费用最终以服务商账单为准。[恢复规则](../workflow-v4-reliability.md)。

### 本地部署是否意味着图片完全不出电脑？

不是。作品和数据库可保存在本地，生成所需的图片与描述仍发送给你配置的模型服务。密钥保存在当前浏览器，请求时提供给本地服务；不同浏览器及 `localhost` / `127.0.0.1` 不共享该配置。缺少密钥时先到设置页填写，不要反复提交。

### 能自动发布到淘宝、小红书，或者直接控制电脑吗？

平台预设用于生成图片和文案，不自动发布到商家账号。独立 Agent 工作台与桌面控制已移除，当前仅保留商品图文相关流程。

## 文档与反馈

上传断点仅更新进度，原图在 IndexedDB 中只保存一次，兼容已有草稿。作品列表使用按需生成的 WebP 缩略图，原图、译图和导出保持原尺寸。运行 `npm run test:all` 可执行完整回归，见[浏览器回归](../browser-regression.md)。

设置 → 数据管理支持本地数据库与素材备份、校验预览后恢复缺失作品，以及回收站还原；恢复保留已有作品，不覆盖新修改。原图上传增加大小、格式与像素校验，详见[数据管理](../data-management.md)。

翻译结果完成后停止定时刷新，切回页面时同步一次；全局队列空闲时每 30 秒检查，页面隐藏时暂停。作品封面优先使用按页面顺序选中的译图或生成结果，尚未出图时使用原图，原图对照和历史素材保持可用。

[更新说明](../releases/v0.4.1.md) · [恢复与可靠性](../workflow-v4-reliability.md) · [批量翻译](../translation-workflow.md) · [任务队列](../global-task-queue.md) · [计费](../api-billing.md) · [案例](../examples/README.md) · [问题反馈](https://github.com/liu-yanling/Minto/issues)

反馈请附版本、复现步骤与脱敏错误，不要提交 API Key 或私人商品资料。
