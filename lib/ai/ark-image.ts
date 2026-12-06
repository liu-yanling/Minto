import type { ImageGenerationRequest } from './provider-client';

export const ARK_BASE_URL = 'https://ark.cn-beijing.volces.com/api/v3';
export const SEEDREAM_FLASH = 'doubao-seedream-5-0-flash-260915';
export function isArkImageService(baseUrl: string) { return baseUrl.replace(/\/+$/, '') === ARK_BASE_URL; }

// Allowlist actionable errors; upstream bodies can contain private request data.
export function arkImageFailure(status: number, body: string) {
  let upstreamCode: unknown;
  try { upstreamCode = JSON.parse(body)?.error?.code; } catch { /* Keep the generic HTTP failure. */ }
  if (status === 403 && ['AccountOverdueError', 'OperationDenied.ServiceOverdue'].includes(String(upstreamCode))) {
    return Object.assign(new Error('火山账户欠费，生图请求已被拒绝。请在火山引擎费用中心充值并结清欠费后，手动继续当前步骤；已有规划已保留，不会自动重试。'), { status, code: 'PROVIDER_ACCOUNT_OVERDUE' });
  }
  return Object.assign(new Error(`火山图像请求失败（HTTP ${status}），请检查模型开通状态、额度和参数。`), { status, code: 'IMAGE_REQUEST_FAILED' });
}

// Official contract: https://docs.volcengine.com/docs/ark/seedream-5-0-pro?lang=zh
export function arkImageParameters(input: ImageGenerationRequest & { mask?: string }) {
  if (input.model !== SEEDREAM_FLASH) throw new Error('当前火山图像适配仅支持已核实的 Seedream 5.0 Flash。');
  if (input.mask) throw new Error('Seedream 当前支持参考图与文字编辑，不支持独立蒙版上传。');
  if ((input.referenceImages?.length ?? 0) > 10) throw new Error('Seedream 最多支持 10 张参考图。');
  if (input.outputFormat === 'webp' || input.partialImages || input.moderation === 'low' || (input.outputCompression !== undefined && input.outputCompression !== 100)) throw new Error('Seedream 不支持当前输出格式、压缩、审核或预览选项。');
  if (input.background === 'transparent') throw new Error('当前工作流不提供 Seedream 所需的单张透明 PNG 参考约束，请使用不透明背景。');
  const dimensions: Record<string, string> = { '1:1': '1024x1024', '3:4': '864x1152', '9:16': '800x1424', '1024x1536': '832x1248', '1536x1024': '1248x832', '768x1024': '864x1152', '576x1024': '800x1424' };
  const requested = input.size && input.size !== 'auto' ? input.size : input.aspectRatio ?? '1:1';
  const size = dimensions[requested] ?? requested;
  const allowed = ['1K', '1.5K', '2K', ...Object.values(dimensions), '1536x1536', '1344x1792', '1152x2048', '2048x2048', '1776x2368', '1584x2816'];
  if (!allowed.includes(size)) throw new Error('请选择 Seedream 支持的 1K、1.5K、2K 或对应比例尺寸。');
  return { model: input.model, prompt: input.prompt, size, response_format: 'b64_json', output_format: input.outputFormat ?? 'png', stream: false, watermark: true,
    ...(input.referenceImages?.length ? { image: input.referenceImages.length === 1 ? input.referenceImages[0] : input.referenceImages } : {}) };
}
