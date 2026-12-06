import { ThemeToggle } from "@/components/layout/theme-toggle";

export default function AppearancePage() {
  return <div className="max-w-2xl space-y-6"><div><p className="text-xs font-medium text-primary">应用设置</p><h1 className="mt-2 text-2xl font-semibold tracking-tight">外观</h1><p className="mt-2 text-sm text-muted-foreground">为创作留出更安静的空间，偏好保存在当前浏览器。</p></div>
    <section className="overflow-hidden rounded-2xl border border-border shadow-soft">
      <div aria-hidden="true" className="flex h-44 gap-3 bg-background p-5 sm:p-6">
        <div className="w-1/4 space-y-3 rounded-xl border border-border bg-card p-3"><div className="h-5 w-5 rounded-md bg-primary"/><div className="h-2 w-3/4 rounded bg-muted"/><div className="h-7 rounded-md bg-secondary"/><div className="h-2 w-2/3 rounded bg-muted"/></div>
        <div className="flex-1 rounded-xl border border-border bg-card p-4"><div className="h-2 w-1/3 rounded bg-muted-foreground/25"/><div className="mt-4 grid grid-cols-3 gap-2"><div className="h-14 rounded-lg bg-secondary"/><div className="h-14 rounded-lg bg-muted"/><div className="h-14 rounded-lg bg-accent"/></div><div className="ml-auto mt-3 h-5 w-16 rounded-md bg-primary"/></div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 p-5"><div><h2 className="text-sm font-semibold">深蓝 · 金属</h2><p className="mt-1 text-xs text-muted-foreground">深蓝底色、钢蓝层次与冰蓝高光，专注每一次创作。</p></div><div aria-label="界面配色" className="flex gap-2"><span className="palette-dot bg-background"/><span className="palette-dot bg-card"/><span className="palette-dot bg-secondary"/><span className="palette-dot bg-primary"/></div></div>
    </section>
    <section className="space-y-4 rounded-2xl border border-border p-5"><h2 className="text-sm font-semibold">显示模式</h2><ThemeToggle /></section>
  </div>;
}
