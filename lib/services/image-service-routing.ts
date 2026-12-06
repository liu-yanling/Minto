import { OpenAICompatibleAdapter } from '@/lib/ai/adapters/openai-compatible';
import { ARK_BASE_URL, SEEDREAM_FLASH } from '@/lib/ai/ark-image';

export function attachImageService(adapter: OpenAICompatibleAdapter, models: { modelId: string; capabilities: unknown }[], imageApiKey?: string) {
  const generate = adapter.generateImage.bind(adapter), edit = adapter.editImage.bind(adapter);
  function external(modelId: string) {
    const model = models.find(m => m.modelId === modelId);
    const route = (model?.capabilities as Record<string, unknown> | undefined)?.__imageServiceBaseUrl;
    if (!route) return undefined;
    if (route !== ARK_BASE_URL || modelId !== SEEDREAM_FLASH) throw new Error('图像服务路由不受支持，请重新配置图像服务。');
    if (!imageApiKey?.trim()) throw new Error('当前浏览器尚未保存火山图像 API Key，请在 API 配置中的 Seedream 图像服务填写。');
    return new OpenAICompatibleAdapter(ARK_BASE_URL, imageApiKey.trim());
  }
  adapter.generateImage = async input => external(input.model)?.generateImage(input) ?? generate(input);
  adapter.editImage = async input => external(input.model)?.editImage(input) ?? edit(input);
  return adapter;
}
