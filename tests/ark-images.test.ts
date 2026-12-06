import assert from 'node:assert/strict';
import { before, after, test } from 'node:test';
import { mkdtemp, readdir, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
let directory: string;
let db: typeof import('../lib/db/prisma').prisma;
let Adapter: typeof import('../lib/ai/adapters/openai-compatible').OpenAICompatibleAdapter;
let providers: typeof import('../lib/services/provider-service');
let runtime: typeof import('../lib/services/provider-runtime');
const base = 'https://ark.cn-beijing.volces.com/api/v3', model = 'doubao-seedream-5-0-flash-260915';
before(async () => {
  directory = await mkdtemp(path.join(tmpdir(), 'mxpage-ark-tests-'));
  const file = path.join(directory, 'test.db');
  process.env.DATABASE_URL = `file:${file}`; process.env.STORAGE_ROOT = path.join(directory, 'storage');
  delete process.env.LOCK_BASE_URL; delete process.env.FORCED_API_BASE; delete process.env.FORCED_API_BASE_URL;
  const { DatabaseSync } = createRequire(import.meta.url)('node:sqlite');
  const sqlite = new DatabaseSync(file);
  for (const entry of (await readdir('prisma/migrations', { withFileTypes: true })).filter(x => x.isDirectory()).sort((a,b) => a.name.localeCompare(b.name))) sqlite.exec(await readFile(`prisma/migrations/${entry.name}/migration.sql`, 'utf8'));
  sqlite.close();
  db = (await import('../lib/db/prisma')).prisma;
  Adapter = (await import('../lib/ai/adapters/openai-compatible')).OpenAICompatibleAdapter;
  providers = await import('../lib/services/provider-service'); runtime = await import('../lib/services/provider-runtime');
});
after(async () => { await db?.$disconnect(); if (directory && path.basename(directory).startsWith('mxpage-ark-tests-') && path.dirname(directory) === path.resolve(tmpdir())) await rm(directory, { recursive: true, force: true }); });

test('DeepSeek image input is vision, not image generation', async t => {
  t.mock.method(globalThis, 'fetch', async () => Response.json({ data: [{ id: 'deepseek-flash', input_modalities: ['text', 'image'], output_modalities: ['text'] }] }));
  const result = await providers.discoverProviderModels({ name: 'test', baseUrl: 'https://api.deepseek.com/v1', apiKey: 'mock-text-key' });
  assert.equal(result.models[0].capabilities.vision, true);
  assert.equal(result.models[0].capabilities.image_gen, false);
  assert.equal(result.recommendations.analysisModelId, 'deepseek-flash');
});

test('Ark generation and editing use JSON image references and the exact official endpoint once', async t => {
  const sent: { url: string; body: any }[] = [];
  t.mock.method(globalThis, 'fetch', async (url: any, init: RequestInit) => {
    assert.equal(new Headers(init.headers).get('authorization'), 'Bearer mock-image-key');
    sent.push({ url: String(url), body: JSON.parse(String(init.body)) });
    return Response.json({ data: [{ b64_json: 'AA==' }] });
  });
  const adapter = new Adapter(base, 'mock-image-key');
  assert.equal((await adapter.generateImage({ model, prompt: 'test', aspectRatio: '3:4' })).b64Json, 'AA==');
  await adapter.editImage({ model, prompt: 'edit', image: 'data:image/png;base64,AA==' });
  assert.equal(sent.length, 2);
  assert.ok(sent.every(x => x.url === base + '/images/generations'));
  assert.equal(sent[0].body.size, '864x1152');
  assert.equal(sent[1].body.image, 'data:image/png;base64,AA==');
  assert.equal(sent[1].body.model, model);
  assert.equal(sent[1].body.stream, false);
  assert.equal(sent[1].body.response_format, 'b64_json');
});

test('unsupported options fail before dispatch; uncertain image requests are never retried', async t => {
  let calls = 0, submitted = 0;
  t.mock.method(globalThis, 'fetch', async () => { calls++; return new Response('gateway failed', { status: 504 }); });
  const adapter = new Adapter(base, 'mock-image-key');
  await assert.rejects(adapter.editImage({ model, prompt: 'test', image: 'data:image/png;base64,AA==', mask: 'mask', beforeSubmit: async () => { submitted++; } }));
  await assert.rejects(adapter.generateImage({ model, prompt: 'test', referenceImages: Array(11).fill('data:image/png;base64,AA==') }));
  assert.equal(calls, 0); assert.equal(submitted, 0);
  await assert.rejects(adapter.generateImage({ model, prompt: 'test', beforeSubmit: async () => { submitted++; } }));
  assert.equal(calls, 1); assert.equal(submitted, 1);
});

test('Ark overdue rejection explains billing without leaking upstream content or retrying', async t => {
  const { requestErrorMessage } = await import('../lib/utils/request-error');
  let calls = 0;
  t.mock.method(globalThis, 'fetch', async () => {
    calls++;
    return Response.json({ error: { code: 'AccountOverdueError', message: 'private-request-content' } }, { status: 403 });
  });
  await assert.rejects(new Adapter(base, 'mock-image-key').generateImage({ model, prompt: 'test' }), error => {
    assert.equal((error as any).code, 'PROVIDER_ACCOUNT_OVERDUE');
    assert.equal((error as any).status, 403);
    const display = requestErrorMessage(error);
    assert.match(display, /欠费.*充值.*手动.*不会自动重试/);
    assert.doesNotMatch(display, /结果暂未确认|鉴权失败|private-request-content/);
    // Checkpoint serialization stores only the safe message.
    assert.equal(requestErrorMessage({ message: display }), display);
    return true;
  });
  assert.equal(calls, 1);
});

test('linked service retains model defaults across text refresh and snapshots route with the image key only', async t => {
  const primary = await db.providerConfig.create({ data: { name: 'DeepSeek test', baseUrl: 'https://api.deepseek.com/v1', apiKeyEncrypted: '', textProtocol: 'chat_completions', structuredOutputMode: 'json_object', isActive: true } });
  const endpoint = await import('../app/api/providers/image-service/route');
  const { NextRequest } = await import('next/server');
  t.mock.method(globalThis, 'fetch', async (url: any, init: RequestInit) => {
    assert.equal(String(url), base + '/models'); assert.equal(init.method, 'GET');
    assert.equal(new Headers(init.headers).get('authorization'), 'Bearer mock-image-key');
    return Response.json({ data: [{ id: model }] });
  });
  const saved = await endpoint.POST(new NextRequest('http://localhost/api/providers/image-service', { method: 'POST', body: JSON.stringify({ apiKey: 'mock-image-key' }) }));
  assert.equal((await saved.json()).success, true);
  await providers.saveProviderConfig({ id: primary.id, name: primary.name, baseUrl: primary.baseUrl, apiKey: 'mock-text-key', textProtocol: 'chat_completions', structuredOutputMode: 'json_object', discoveredModels: [{ modelId: 'deepseek-flash', label: 'flash', capabilities: { text: true, vision: true, structured_output: true }, roles: { analysis: true, planning: true }, isAvailable: true }] });
  const linked = await db.modelProfile.findUniqueOrThrow({ where: { providerConfigId_modelId: { providerConfigId: primary.id, modelId: model } } });
  assert.ok(linked.isDefaultHeroImage && linked.isDefaultDetailImage && linked.isDefaultImageEdit);
  const creds = { apiKey: 'mock-text-key', baseUrl: primary.baseUrl, imageApiKey: 'mock-image-key' };
  const context = await runtime.runWithProviderCredentials(creds, () => providers.getProviderAdapter(primary.id));
  const snapshot = providers.snapshotProvider(context.provider);
  t.mock.method(globalThis, 'fetch', async (url: any, init: RequestInit) => {
    assert.equal(String(url), base + '/images/generations');
    assert.equal(new Headers(init.headers).get('authorization'), 'Bearer mock-image-key');
    return Response.json({ data: [{ b64_json: 'AA==' }] });
  });
  const frozen = await runtime.runWithProviderCredentials(creds, () => providers.getProviderAdapter(primary.id, snapshot));
  await frozen.adapter.generateImage({ model, prompt: 'test' });
  const missing = await runtime.runWithProviderCredentials({ apiKey: 'mock-text-key', baseUrl: primary.baseUrl }, () => providers.getProviderAdapter(primary.id, snapshot));
  await assert.rejects(missing.adapter.generateImage({ model, prompt: 'test' }), /API Key/);
  assert.notEqual((await db.providerConfig.findUniqueOrThrow({ where: { id: primary.id } })).apiKeyEncrypted, 'mock-image-key');
});

test('unified Ark reuses its browser image key for text and images without forwarding a stale DeepSeek key', async t => {
  const textModel = 'doubao-seed-2-1-lite-260915';
  const primary = await db.providerConfig.create({ data: { name: 'Unified Ark', baseUrl: base, apiKeyEncrypted: '', textProtocol: 'responses', structuredOutputMode: 'json_schema', isActive: false, models: { create: [
    { modelId: textModel, label: 'Doubao', capabilities: { text: true, vision: true, structured_output: true }, roles: { analysis: true, planning: true }, isDefaultAnalysis: true, isDefaultPlanning: true },
    { modelId: model, label: 'Seedream', capabilities: { image_gen: true, image_edit: true }, roles: { hero_image: true, detail_image: true, image_edit: true }, isDefaultHeroImage: true, isDefaultDetailImage: true, isDefaultImageEdit: true },
  ] } } });
  const urls: string[] = [];
  t.mock.method(globalThis, 'fetch', async (url: any, init: RequestInit) => {
    urls.push(String(url)); assert.equal(new Headers(init.headers).get('authorization'), 'Bearer mock-ark-key');
    return String(url).endsWith('/responses') ? Response.json({ status: 'completed', output: [{ type: 'message', content: [{ type: 'output_text', text: 'OK' }] }] }) : Response.json({ data: [{ b64_json: 'AA==' }] });
  });
  const credentials = { apiKey: 'stale-deepseek-key', baseUrl: 'https://api.deepseek.com/v1', imageApiKey: 'mock-ark-key' };
  const context = await runtime.runWithProviderCredentials(credentials, () => providers.getProviderAdapter(primary.id));
  assert.equal(context.provider.baseUrl, base);
  assert.equal((await context.adapter.generateText({ model: textModel, userPrompt: 'test' })).text, 'OK');
  await context.adapter.generateImage({ model, prompt: 'test' });
  const frozen = await runtime.runWithProviderCredentials(credentials, () => providers.getProviderAdapter(primary.id, providers.snapshotProvider(context.provider)));
  await frozen.adapter.editImage({ model, prompt: 'test', image: 'data:image/png;base64,AA==' });
  assert.deepEqual(urls, [base + '/responses', base + '/images/generations', base + '/images/generations']);
  const count = urls.length;
  await assert.rejects(runtime.runWithProviderCredentials({ apiKey: 'stale-deepseek-key', baseUrl: 'https://api.deepseek.com/v1' }, () => providers.getProviderAdapter(primary.id)), /API Key/);
  assert.equal(urls.length, count);
  const direct = await runtime.runWithProviderCredentials({ apiKey: 'mock-ark-key', baseUrl: base }, () => providers.getProviderAdapter(primary.id));
  await direct.adapter.generateText({ model: textModel, userPrompt: 'test' });
});
