import { APP_NAME } from "./brand";
export const productTitle = `${APP_NAME} · AI 电商详情页与商品图工作台`;
export const productDescription = "开源 AI 电商详情页生成工具，支持商品素材生成、完整详情长图、素材图文翻译、通用平台图文创作、断点恢复与费用监控，可本地部署或使用 Windows / macOS 桌面版。";

export function publicSiteUrl() {
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) return undefined;
    if (["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)) return undefined;
    return new URL(url.origin);
  } catch { return undefined; }
}
