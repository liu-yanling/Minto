# 本机开发版：Seedream 图像服务

生图接口返回明确的 HTTP 403 `AccountOverdueError` 或 `OperationDenied.ServiceOverdue` 时，显示账户欠费与手动恢复提示，不再笼统显示结果未确认。只映射已知错误码，不向页面透传上游原文；超时及未知错误仍保留原有保护。请求账本和手动重试授权不变，历史任务错误不回写。模拟测试覆盖欠费分类、安全消息与单次发送。

在 API 配置页增加独立 Seedream 凭据入口。主服务继续处理文本与识图，Seedream 5.0 Flash 承担主图、详情图和参考图编辑。两家的 Key 分开保存于当前浏览器，不写入服务器数据库、源码或环境文件。

模型 ID 为官方目录返回的 `doubao-seedream-5-0-flash-260915`，端点固定为 `https://ark.cn-beijing.volces.com/api/v3/images/generations`。保存前只读取目录；目录可见不代表已完成付费生图验收。实际生成仍由用户在业务页面提交。

支持单图、最多 10 张参考图、PNG/JPEG、1K/1.5K/2K 及对应比例。图片编辑同样以 JSON 参考图调用 generations，不使用 OpenAI multipart edits。保留官方水印默认值，不支持的蒙版、透明输出、图层拆分、压缩和预览选项在请求前拒绝。

模型路由写入非敏感能力快照。旧任务无绑定时保持原行为；已有绑定的任务保留路由；刷新主服务目录保留独立图像模型。缺少火山凭据时停止，不用主服务 Key 代发，不重试未知结果，不切换模型。

官方依据：

- https://docs.volcengine.com/docs/ark/seedream-5-0-pro?lang=zh
- https://docs.volcengine.com/docs/ark/models-api?lang=en

验证：`tests/ark-images.test.ts` 和原有 `tests/provider-routing.test.ts` 使用独立临时 SQLite、模拟接口和虚构 Key。覆盖服务绑定、目录刷新、冻结快照、不同凭据发送目标、参数拒绝和单次请求。不使用用户素材、业务数据库或付费生成测试。

配置页将 Seedream 区域放在上方，并显示当前浏览器中 DeepSeek 与 Seedream Key 的保存状态。DeepSeek Key 已保存时不再重复显示其输入框；保存状态不代表实际模型调用验收。


Unified Ark configuration uses doubao-seed-2-1-lite-260915 for text/vision via Responses and doubao-seedream-5-0-flash-260915 for images. One Ark key is saved only in the browser. A matching browser image-service key can serve unified Ark without forwarding stale DeepSeek credentials; old provider snapshots remain separate. Settings show the single-key form for active Ark. The original DeepSeek configuration is retained for rollback. Live small text and red-image recognition checks passed; no live image generation was performed.
