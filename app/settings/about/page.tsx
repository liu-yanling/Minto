import { ImagePlus, LayoutTemplate, Languages } from "lucide-react";
import packageInfo from "@/package.json";
import { APP_NAME, APP_LOGO } from "@/lib/brand";

const { version } = packageInfo;

export default function AboutPage() {
  return <div className="space-y-6"><div><p className="text-xs font-medium text-primary">应用信息</p><h1 className="mt-2 text-2xl font-semibold tracking-tight">关于工作台</h1><p className="mt-2 text-sm text-muted-foreground">从一张商品图，开始你的视觉创作。</p></div>
    <section className="overflow-hidden rounded-2xl border border-border shadow-soft">
      <div className="bg-secondary/60 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-4"><div className="app-brand-mark h-14 w-14 overflow-hidden rounded-2xl"><img src={APP_LOGO} alt={APP_NAME} className="h-full w-full" /></div><div><h2 className="text-2xl font-semibold tracking-tight">{APP_NAME}</h2><p className="mt-1 text-sm text-muted-foreground">AI 商品图文工作台</p></div><span className="ml-auto rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">v{version}</span></div>
        <p className="mt-6 max-w-2xl text-sm leading-7 text-muted-foreground">生成商品主图与详情图，翻译已有素材，创作适合内容平台的图文。在历史记录中继续编辑与导出。</p>
      </div>
      <div className="grid gap-6 p-6 sm:grid-cols-3 sm:p-8">
        {[{icon:ImagePlus,title:"商品素材生成",description:"生成场景图，精修商品细节。"},{icon:LayoutTemplate,title:"通用平台图文",description:"生成配图、标题、正文与标签。"},{icon:Languages,title:"素材图文翻译",description:"批量翻译商品图文并导出。"}].map(({icon:Icon,title,description})=><div key={title}><Icon aria-hidden="true" className="mb-3 h-5 w-5 text-primary"/><h3 className="text-sm font-semibold">{title}</h3><p className="mt-2 text-xs leading-6 text-muted-foreground">{description}</p></div>)}
      </div>
    </section>
  </div>;
}
