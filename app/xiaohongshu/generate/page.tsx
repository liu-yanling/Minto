import { workspaceCopy } from "@/lib/workspace-copy";
import { PageHeader } from "@/components/shared/page-header";
import { XiaohongshuGenerateStep } from "@/components/xiaohongshu/xiaohongshu-flow";

export default function XiaohongshuGeneratePage() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={workspaceCopy.social.label}
        title="生成"
        description="第三步只调用图像生成模型，按确认后的提示词生成整组 3:4 竖版图文。"
      />
      <XiaohongshuGenerateStep />
    </div>
  );
}
