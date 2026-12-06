import type { Metadata } from "next";
import { ThemeToaster } from "@/components/layout/theme-toggle";

import "./globals.css";
import "@/components/editor/taobao-product-preview.css";

import { AppShell } from "@/components/layout/app-shell";
import { ProviderCredentialFetchBridge } from "@/components/layout/provider-credential-fetch-bridge";
import { ThemeScript } from "@/components/layout/theme-script";
import { BackToTopButton } from "@/components/shared/back-to-top-button";
import { BrandConsole } from "@/components/shared/brand-console";
import { ChunkReloadGuard } from "@/components/shared/chunk-reload-guard";
import { ImagePreviewProvider } from "@/components/shared/image-preview-provider";
import { TaskQueue } from "@/components/tasks/task-queue";
import { productDescription, productTitle, publicSiteUrl } from "@/lib/seo";
import { APP_NAME, APP_LOGO } from "@/lib/brand";

export const metadata: Metadata = {
  metadataBase: publicSiteUrl(),
  title: { default: productTitle, template: `%s · ${APP_NAME}` },
  applicationName: APP_NAME,
  keywords: [APP_NAME, "AI电商详情页", "商品主图生成", "图片翻译", "小红书图文", "AI product images", "self-hosted"],
  authors: [{ name: APP_NAME, url: "https://github.com/liu-yanling/Minto" }],
  robots: { index: false, follow: false },
  openGraph: { type: "website", locale: "zh_CN", siteName: APP_NAME, title: productTitle, description: productDescription },
  twitter: { card: "summary", title: productTitle, description: productDescription },
  icons: {
    icon: [{ url: APP_LOGO, type: "image/svg+xml" }, { url: "/favicon.ico", sizes: "64x64" }],
    shortcut: APP_LOGO,
    apple: "/minto-metal-icon.png",
  },
  description: productDescription,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ThemeScript />
        <ChunkReloadGuard />
        <BrandConsole />
        <ProviderCredentialFetchBridge />
        <ImagePreviewProvider>
          <AppShell>{children}</AppShell>
          <TaskQueue />
          <BackToTopButton />
        </ImagePreviewProvider>
        <ThemeToaster />
      </body>
    </html>
  );
}
