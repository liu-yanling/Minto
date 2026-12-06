import { NextRequest } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/db/prisma';
import { OpenAICompatibleAdapter } from '@/lib/ai/adapters/openai-compatible';
import { ARK_BASE_URL, SEEDREAM_FLASH } from '@/lib/ai/ark-image';
import { ok, handleRouteError } from '@/lib/utils/route';

export async function POST(request: NextRequest) {
  try {
    const { apiKey } = z.object({ apiKey: z.string().trim().min(1) }).parse(await request.json());
    const primary = await prisma.providerConfig.findFirst({ where: { isActive: true } });
    if (!primary) throw new Error('请先保存 DeepSeek 等文本与识图服务。');
    const unified = primary.baseUrl.replace(/\/+$/, '') === ARK_BASE_URL;
    const catalog = await new OpenAICompatibleAdapter(ARK_BASE_URL, apiKey).listModels();
    const found = catalog.find(m => m.id === SEEDREAM_FLASH);
    if (!found) throw new Error('当前 Key 返回的模型目录中没有 Seedream 5.0 Flash，请检查项目权限和模型开通状态。');
    await prisma.$transaction(async tx => {
      await tx.modelProfile.updateMany({ where: { providerConfigId: primary.id }, data: { isDefaultHeroImage: false, isDefaultDetailImage: false, isDefaultImageEdit: false } });
      const data = { label: 'Seedream 5.0 Flash · 火山', capabilities: { text: false, vision: false, image_gen: true, image_edit: true, ...(!unified ? { __imageServiceBaseUrl: ARK_BASE_URL } : {}) }, roles: { analysis: false, planning: false, hero_image: true, detail_image: true, image_edit: true }, isAvailable: true, isDefaultHeroImage: true, isDefaultDetailImage: true, isDefaultImageEdit: true };
      await tx.modelProfile.upsert({ where: { providerConfigId_modelId: { providerConfigId: primary.id, modelId: found.id } }, create: { providerConfigId: primary.id, modelId: found.id, ...data }, update: data });
    });
    return ok({ modelId: found.id, baseUrl: ARK_BASE_URL, primaryBaseUrl: primary.baseUrl, unified, message: '已保存生图与编辑模型，未调用生图。' });
  } catch (error) { return handleRouteError(error); }
}
