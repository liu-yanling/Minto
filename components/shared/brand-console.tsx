"use client";

import { useEffect } from "react";
import { APP_NAME } from "@/lib/brand";

const printedFlag = "__mxPageBrandConsolePrinted";

export function BrandConsole() {
  useEffect(() => {
    const scopedWindow = window as unknown as Window & Record<string, unknown>;
    if (scopedWindow[printedFlag]) return;
    scopedWindow[printedFlag] = true;

    console.log(
      `%c${APP_NAME}`,
      "font-size:22px;font-weight:800;color:#79CDF5;line-height:1.8;",
    );
    console.log(
      "%c商品素材生成、素材图文翻译与通用平台图文创作。",
      "font-size:13px;color:#334155;line-height:1.8;",
    );
    console.log(
      "%c支持 OpenAI 兼容协议、GPT 系列模型、gpt-image-2、生图编辑、批量创建和本地化部署。",
      "font-size:12px;color:#64748b;line-height:1.8;",
    );
    console.log(
      "%c项目地址：https://github.com/liu-yanling/Minto",
      "font-size:12px;color:#e11d48;line-height:1.8;",
    );
  }, []);

  return null;
}