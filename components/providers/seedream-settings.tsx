'use client';
import { useEffect, useState } from 'react';
import { CLIENT_PROVIDER_STORAGE_KEY, IMAGE_PROVIDER_STORAGE_KEY } from '@/components/layout/provider-credential-fetch-bridge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function SeedreamSettings({ primaryBaseUrl }: { primaryBaseUrl?: string }) {
  const unified = primaryBaseUrl?.replace(/\/+$/, '') === 'https://ark.cn-beijing.volces.com/api/v3';
  const [key, setKey] = useState(''), [primaryKey, setPrimaryKey] = useState(''), [busy, setBusy] = useState(false), [status, setStatus] = useState('');
  const [stored, setStored] = useState({ primary: false, image: false });
  function readSavedState() {
    try {
      const primary = JSON.parse(window.localStorage.getItem(CLIENT_PROVIDER_STORAGE_KEY) || '{}');
      const image = JSON.parse(window.localStorage.getItem(IMAGE_PROVIDER_STORAGE_KEY) || '{}');
      const primarySaved = typeof primary.apiKey === 'string' && Boolean(primary.apiKey.trim()) && (unified ? primary.baseUrl === 'https://ark.cn-beijing.volces.com/api/v3' : /^https:\/\/api\.deepseek\.com(?:\/v1)?\/?$/.test(primary.baseUrl || ''));
      const imageSaved = image.baseUrl === 'https://ark.cn-beijing.volces.com/api/v3' && typeof image.apiKey === 'string' && Boolean(image.apiKey.trim());
      setStored({ primary: unified ? primarySaved || imageSaved : primarySaved, image: imageSaved || Boolean(unified && primarySaved) });
    } catch { setStored({ primary: false, image: false }); }
  }
  useEffect(() => {
    readSavedState();
    window.addEventListener('mxpage:provider-updated', readSavedState);
    window.addEventListener('storage', readSavedState);
    return () => { window.removeEventListener('mxpage:provider-updated', readSavedState); window.removeEventListener('storage', readSavedState); };
  }, [unified]);
  async function save() {
    setBusy(true); setStatus('正在核对火山模型目录…');
    try {
      const response = await fetch('/api/providers/image-service', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ apiKey: key }) });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.error?.message || '图像服务保存失败');
      window.localStorage.setItem(IMAGE_PROVIDER_STORAGE_KEY, JSON.stringify({ baseUrl: result.data.baseUrl, apiKey: key.trim() }));
      if (result.data.unified || primaryKey.trim()) window.localStorage.setItem(CLIENT_PROVIDER_STORAGE_KEY, JSON.stringify({ baseUrl: result.data.primaryBaseUrl, apiKey: result.data.unified ? key.trim() : primaryKey.trim() }));
      setKey(''); setPrimaryKey(''); setStatus(result.data.unified ? '火山 Key 已保存：豆包负责识图与规划，Seedream 负责生图与编辑，共用一个 Key。未生成付费图片。' : '已保存到当前浏览器：DeepSeek 负责识图与规划，Seedream 负责生图与编辑。未生成付费图片。');
      readSavedState();
      window.dispatchEvent(new Event('mxpage:provider-updated'));
    } catch (error) { setStatus(error instanceof Error ? error.message : '保存失败'); }
    finally { setBusy(false); }
  }
  return <section id="seedream-service" className="scroll-mt-6 space-y-4 rounded-3xl border p-6" aria-label="Seedream 图像服务">
    <h2 className="text-lg font-semibold">{unified ? '火山方舟统一服务 · 一个 API Key' : 'Seedream 图像服务'}</h2>
    <div className="flex flex-wrap gap-3 text-sm" aria-label="当前浏览器密钥保存状态">
      <span className={stored.primary ? 'text-emerald-700' : 'text-muted-foreground'}>{unified ? '火山统一 Key' : 'DeepSeek Key'}：{stored.primary ? '已保存' : '未保存'}</span>
      {!unified && <span className={stored.image ? 'text-emerald-700' : 'text-muted-foreground'}>Seedream Key：{stored.image ? '已保存' : '未保存'}</span>}
    </div>
    <p className="text-xs text-muted-foreground">这里显示当前浏览器的保存状态；接口是否可用以连接检查结果为准。</p>
    <p className="text-sm text-muted-foreground">{unified ? '豆包 Seed 2.1 Lite 负责商品识别、文案与规划，Seedream 5.0 Flash 负责图片生成和编辑，只需要同一个火山 Key，无需再填 DeepSeek。' : '文本服务保持不变，使用火山 Seedream 5.0 Flash 生成商品图并按参考图编辑。'} Key 仅保存在当前浏览器；保存只读取模型目录，不生成图片。</p>
    <div className="space-y-2"><Label htmlFor="seedream-key">火山方舟 API Key</Label><Input id="seedream-key" type="password" autoComplete="new-password" value={key} onChange={e => setKey(e.target.value)} disabled={busy}/></div>
    {!unified && !stored.primary && <div className="space-y-2"><Label htmlFor="primary-text-key">DeepSeek API Key（当前浏览器尚未保存）</Label><Input id="primary-text-key" type="password" autoComplete="new-password" value={primaryKey} onChange={e => setPrimaryKey(e.target.value)} disabled={busy}/></div>}
    <Button onClick={save} disabled={busy || !key.trim()}>{busy ? '正在保存…' : unified ? '保存火山统一 Key' : '保存 Seedream 图像服务'}</Button>
    <p role="status" className="text-sm">{status}</p>
  </section>;
}
