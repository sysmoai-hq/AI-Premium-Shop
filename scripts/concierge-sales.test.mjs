// Claude-primary concierge + order hand-off + daily cap.
// Same harness style as validate-concierge-log-privacy.test.mjs: the real
// Cloudflare handler runs in a vm context with imports replaced by the real
// pure modules (_sales.mjs, _redact.js) and provider I/O mocked. No network.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import * as sales from '../functions/api/_sales.mjs';
import * as guards from '../functions/api/_guards.mjs';
import { redact, containsCredential } from '../functions/api/_redact.js';
import { claudeSse } from './concierge-test-helpers.mjs';

const SOURCE = readFileSync('functions/api/concierge.js', 'utf8');
const POLICY = JSON.parse(readFileSync('artifacts/aips-landing/api/_policy.json'));
const CATALOG = [
  { name: 'ChatGPT Plus', path: '/chatgpt-plus-bangladesh', category: 'ai-assistant', brand: 'ChatGPT', blurb: null, caps: [], tiers: [{ tier: 'Personal', priceBDT: 3490, accessType: 'personal', deliverySLA: null, badge: null }] },
  { name: 'Canva Pro', path: '/canva-pro-bangladesh', category: 'ai-design', brand: 'Canva', blurb: null, caps: [], tiers: [
    { tier: 'Personal', priceBDT: 1290, accessType: 'personal', deliverySLA: null, badge: null },
    { tier: 'Team', priceBDT: 4990, accessType: 'team', deliverySLA: null, badge: null },
  ] },
  // A shared tier must never reach the prompt, cards or order hand-off.
  { name: 'Midjourney Basic', path: '/midjourney-bangladesh', category: 'ai-image', brand: 'Midjourney', blurb: null, caps: [], tiers: [
    { tier: 'Shared Seat', priceBDT: 777, accessType: 'shared', deliverySLA: null, badge: null },
    { tier: 'Personal', priceBDT: 2990, accessType: 'personal', deliverySLA: null, badge: null },
  ] },
  // A request-price item: the team quotes it, the bot never states a figure.
  { name: 'DeepSeek API Setup', path: '/product/deepseek-api-setup-bangladesh', category: 'ai-code', brand: 'DeepSeek', blurb: null, caps: [], tiers: [{ tier: 'Setup', priceBDT: null, accessType: 'service', deliverySLA: null, badge: null }] },
];
const REPLY = 'ChatGPT Plus (/chatgpt-plus-bangladesh) is BDT 3,490 for writing and study help. The team confirms availability and ETA on WhatsApp before you pay.';

function loadHandler({ fetchImpl, nvidia } = {}) {
  const logs = [];
  const calls = { fetch: [], nvidia: 0 };
  let uuidN = 0;
  const context = vm.createContext({
    console: { log: (s) => logs.push(JSON.parse(s)), error: (s) => logs.push(JSON.parse(s)) },
    ...sales,
    ...guards,
    governedCatalog: structuredClone(CATALOG),
    policy: POLICY,
    crypto: { randomUUID: () => `uuid-${++uuidN}` },
    Response, Request, URL, ReadableStream, TextEncoder, TextDecoder, AbortSignal, AbortController, setTimeout, clearTimeout, structuredClone,
    bindStore() {}, containsCredential, redact,
    logTurn: async () => {}, knowledgeFor: () => [], tokenMatches: () => false,
    fetch: async (url, init) => {
      calls.fetch.push({ url: String(url), init });
      return fetchImpl ? fetchImpl(String(url), init) : claudeSse(REPLY);
    },
    mockStream: async () => {
      calls.nvidia++;
      if (nvidia === 'fail' || !nvidia) throw new Error('nvidia down');
      return { first: nvidia, next: async () => null, done: () => {} };
    },
  });
  vm.runInContext(SOURCE.replace(/^import .*;\n/gm, '').replace('export async ', 'async ') + '\nopenStream = mockStream;', context);
  return { context, logs, calls };
}

async function post(h, env, messages, { page, sessionId = 'sess-1' } = {}) {
  const pending = [];
  const response = await h.context.onRequest({
    request: new Request('https://test.invalid/api/concierge', { method: 'POST', body: JSON.stringify({ sessionId, page, messages }) }),
    env,
    waitUntil: (p) => pending.push(p),
  });
  const text = await response.text();
  await Promise.all(pending);
  let events = [];
  if ((response.headers.get('content-type') ?? '').includes('text/event-stream')) {
    events = text.trim().split('\n\n').filter(Boolean).map((f) => JSON.parse(f.replace(/^data: /, '')));
  }
  return { status: response.status, text, events, done: events.at(-1) };
}

const user = (content) => [{ role: 'user', content }];
const ON = { CONCIERGE_AI_ENABLED: 'true' };
const anthropicCalls = (h) => h.calls.fetch.filter((c) => c.url === 'https://api.anthropic.com/v1/messages');

/* ---------------- provider selection ---------------- */

test('Claude is primary when ANTHROPIC_API_KEY is set; NVIDIA is not called', async () => {
  const h = loadHandler({ nvidia: 'nvidia answer that should not be used at all here' });
  const r = await post(h, { ...ON, ANTHROPIC_API_KEY: 'k-test', NVIDIA_API_KEY: 'n-test' }, user('writing er jonno kon AI valo?'));
  assert.equal(r.status, 200);
  assert.equal(anthropicCalls(h).length, 1);
  assert.equal(h.calls.nvidia, 0);
  assert.equal(r.events[0].v, REPLY);
  assert.deepEqual(r.done.products.map((p) => p.path), ['/chatgpt-plus-bangladesh']);
  assert.equal(r.done.suggestions[0], 'অর্ডার করুন');
});

test('Claude failure falls back to NVIDIA', async () => {
  const h = loadHandler({ fetchImpl: async () => new Response('{"type":"error"}', { status: 529 }), nvidia: REPLY });
  const r = await post(h, { ...ON, ANTHROPIC_API_KEY: 'k-test', NVIDIA_API_KEY: 'n-test' }, user('writing help'));
  assert.equal(r.status, 200);
  assert.equal(h.calls.nvidia, 1);
  assert.ok(h.logs.some((l) => l.event === 'concierge_model_fail' && l.model === 'claude-haiku-5-5'));
  assert.ok(h.logs.some((l) => l.event === 'concierge_reply' && l.model !== 'claude-haiku-5-5'));
});

test('NVIDIA only when no Anthropic key; offline 503 with neither key', async () => {
  const h = loadHandler({ nvidia: REPLY });
  const r = await post(h, { ...ON, NVIDIA_API_KEY: 'n-test' }, user('writing help'));
  assert.equal(r.status, 200);
  assert.equal(anthropicCalls(h).length, 0);
  assert.equal(h.calls.nvidia, 1);

  const h2 = loadHandler({ nvidia: REPLY });
  const off = await post(h2, { ...ON }, user('writing help'));
  assert.equal(off.status, 503);
  assert.match(off.text, /Concierge offline/);
  assert.equal(h2.calls.fetch.length + h2.calls.nvidia, 0);
});

test('CONCIERGE_MODEL overrides the model; an invalid value is ignored', async () => {
  for (const [value, expected] of [['claude-sonnet-5-5', 'claude-sonnet-5-5'], ['gpt-4o', 'claude-haiku-5-5'], ['', 'claude-haiku-5-5']]) {
    const h = loadHandler();
    await post(h, { ...ON, ANTHROPIC_API_KEY: 'k-test', CONCIERGE_MODEL: value }, user('writing help'));
    assert.equal(JSON.parse(anthropicCalls(h)[0].init.body).model, expected, value);
  }
});

test('GET reports the primary provider without exposing keys', async () => {
  const h = loadHandler();
  const r = await h.context.onRequest({ request: new Request('https://test.invalid/api/concierge'), env: { ANTHROPIC_API_KEY: 'k-test' } });
  const body = await r.json();
  assert.equal(body.primaryProvider, 'anthropic');
  assert.equal(body.keyConfigured, true);
  assert.equal(body.aiEnabled, false);
  assert.ok(!JSON.stringify(body).includes('k-test'));
});

/* ---------------- request shape + prompt caching ---------------- */

test('Messages API request: headers, streaming body, cache_control on the stable block only', async () => {
  const h = loadHandler();
  const env = { ...ON, ANTHROPIC_API_KEY: 'k-test' };
  await post(h, env, [{ role: 'assistant', content: 'stale greeting' }, { role: 'user', content: 'ছবি বানানোর জন্য কোনটা?' }], { page: '/canva-pro-bangladesh' });
  await post(h, env, user('I need help with coding, budget 2000 taka'), { sessionId: 'sess-2' });
  const [first, second] = anthropicCalls(h);

  assert.equal(first.init.method, 'POST');
  assert.equal(first.init.headers['x-api-key'], 'k-test');
  assert.equal(first.init.headers['anthropic-version'], '2026-10-21');
  assert.equal(first.init.headers['Content-Type'], 'application/json');

  const a = JSON.parse(first.init.body);
  const b = JSON.parse(second.init.body);
  assert.equal(a.model, 'claude-haiku-5-5');
  assert.equal(a.stream, true);
  assert.ok(a.max_tokens >= 512 && a.max_tokens <= 2048, 'room for adaptive thinking + a short reply');
  assert.deepEqual(a.output_config, { effort: 'low' });
  for (const banned of ['temperature', 'top_p', 'top_k', 'thinking']) assert.ok(!(banned in a), `${banned} must not be sent`);

  assert.equal(a.system.length, 2);
  assert.deepEqual(a.system[0].cache_control, { type: 'ephemeral' });
  assert.equal(a.system[1].cache_control, undefined);
  assert.match(a.system[0].text, /GOVERNED POLICY/);
  assert.match(a.system[0].text, /SALES FLOW/);
  assert.match(a.system[0].text, /\/chatgpt-plus-bangladesh .*BDT 3,490/);
  // Shared tiers never reach the model.
  assert.ok(!/Shared Seat|BDT 777|access label: shared/.test(a.system[0].text + a.system[1].text));
  // The cached prefix is byte-identical across different questions; the
  // per-turn block (language, page, shortlist) is what changes.
  assert.equal(a.system[0].text, b.system[0].text);
  assert.notEqual(a.system[1].text, b.system[1].text);
  assert.match(a.system[1].text, /WHERE THEY ARE: the customer is reading the Canva Pro product page/);
  assert.match(a.system[1].text, /LANGUAGE: answer in Bangla/);
  // The conversation sent to Claude starts with a user turn.
  assert.equal(a.messages[0].role, 'user');
  assert.deepEqual(a.messages, [{ role: 'user', content: 'ছবি বানানোর জন্য কোনটা?' }]);
});

/* ---------------- order intent ---------------- */

test('isOrderIntent: ready-to-buy phrases yes; questions and negations no', () => {
  for (const yes of ['অর্ডার করুন', 'order korbo', 'ok kinbo', 'Canva Pro nibo', 'payment korbo', 'I want to buy ChatGPT Plus', 'buy now', 'পেমেন্ট করব']) assert.ok(sales.isOrderIntent(yes), yes);
  for (const no of ['bKash/Nagad payment process কী?', 'konta nibo?', 'কোনটা নিব?', 'kivabe order korbo?', 'order korbo na', 'কিনব না', 'how do I order?', 'price koto?', 'writing er jonno AI', '৫০০ টাকার মধ্যে কোন AI নিব?', 'bKash diye kivabe kinbo?']) assert.ok(!sales.isOrderIntent(no), no);
});

test('order intent: order id, WhatsApp deep link, team alert without PII, no model call', async () => {
  const h = loadHandler({ fetchImpl: async () => new Response('ok', { status: 200 }) });
  const env = { ...ON, ANTHROPIC_API_KEY: 'k-test', TEAM_ALERT_WEBHOOK_URL: 'https://hooks.example.test/T000/B000/xyz' };
  const messages = [
    { role: 'user', content: 'Ami Rahim, 01712345678, rahim@example.com. Assignment likhte AI lagbe, budget 4000 taka' },
    { role: 'assistant', content: REPLY },
    { role: 'user', content: 'অর্ডার করুন' },
  ];
  const r = await post(h, env, messages, { page: '/best-ai-for-students?utm=x' });

  assert.equal(r.status, 200);
  assert.equal(anthropicCalls(h).length, 0, 'no model call for the hand-off');
  const reply = r.events[0].v;
  const orderId = reply.match(/AIPS-\d{6}-[0-9A-Z]{4}/)?.[0];
  assert.ok(orderId, reply);
  assert.match(reply, /ChatGPT Plus \(Personal\) — BDT 3,490/);
  assert.match(reply, /PIN বা OTP কাউকে দেবেন না/);
  assert.equal(r.done.orderIntent.orderId, orderId);
  assert.deepEqual(r.done.products.map((p) => p.path), ['/chatgpt-plus-bangladesh']);

  const wa = new URL(r.done.whatsapp);
  assert.equal(wa.origin + wa.pathname, `https://wa.me/${POLICY.channel.whatsapp_number_e164.replace(/\D/g, '')}`);
  const waText = wa.searchParams.get('text');
  assert.match(waText, new RegExp(`Order ref: ${orderId}`));
  assert.match(waText, /Product: ChatGPT Plus — Personal/);
  assert.match(waText, /Catalog price: BDT 3,490/);
  assert.match(waText, /https:\/\/aipremiumshop\.com\/chatgpt-plus-bangladesh/);
  assert.ok(!/01712345678|Rahim|rahim@/i.test(waText));

  const alerts = h.calls.fetch.filter((c) => c.url === env.TEAM_ALERT_WEBHOOK_URL);
  assert.equal(alerts.length, 1);
  const payload = JSON.parse(alerts[0].init.body);
  assert.equal(payload.orderId, orderId);
  assert.equal(payload.product, 'ChatGPT Plus');
  assert.equal(payload.tier, 'Personal');
  assert.equal(payload.priceBDT, 3490);
  assert.equal(payload.language, 'Bangla');
  assert.equal(payload.pagePath, '/best-ai-for-students');
  assert.match(payload.needSummary, /task: writing/);
  assert.match(payload.needSummary, /budget: up to BDT 4,000/);
  assert.match(payload.text, new RegExp(orderId));
  const serialized = JSON.stringify(payload);
  for (const pii of ['01712345678', '1712', 'Rahim', 'rahim@example.com', 'Assignment likhte']) assert.ok(!serialized.includes(pii), `alert leaked ${pii}`);
  assert.ok(h.logs.some((l) => l.event === 'concierge_order_intent' && l.alerted === true && l.hasProduct === true));
});

test('order intent picks the tier the customer names and never a shared tier', async () => {
  const h = loadHandler({ fetchImpl: async () => new Response('ok') });
  const r = await post(h, { ...ON, ANTHROPIC_API_KEY: 'k-test' }, user('Canva Pro Team order korbo'));
  assert.match(r.events[0].v, /Canva Pro \(Team\) — BDT 4,990/);
  const r2 = await post(h, { ...ON, ANTHROPIC_API_KEY: 'k-test' }, user('Midjourney Basic kinbo'), { sessionId: 's3' });
  assert.match(r2.events[0].v, /Midjourney Basic \(Personal\) — BDT 2,990/);
  assert.ok(!/777|Shared/.test(r2.text));
  const r3 = await post(h, { ...ON, ANTHROPIC_API_KEY: 'k-test' }, user('I want to order'), { sessionId: 's4' });
  assert.match(r3.events[0].v, /Tell us on WhatsApp which product/);
  assert.equal(r3.done.orderIntent.hasProduct, false);
});

test('alert formats: Slack sends {text}; Telegram sends {chat_id,text}; no URL means no POST', async () => {
  const payload = sales.alertPayload({ orderId: 'AIPS-261214-ABCD', choice: { product: CATALOG[0], tier: 'Personal', priceBDT: 3490, fromPriceBDT: 3490 }, language: 'English', pagePath: '/', summary: 'task: writing; for: personal', createdAt: '2026-12-14T00:00:00Z' });
  assert.deepEqual(Object.keys(sales.alertBody(payload, { TEAM_ALERT_FORMAT: 'slack' })), ['text']);
  assert.deepEqual(sales.alertBody(payload, { TEAM_ALERT_FORMAT: 'telegram', TEAM_ALERT_TELEGRAM_CHAT_ID: '-100123' }), { chat_id: '-100123', text: payload.text });
  let posted = 0;
  assert.equal(await sales.sendTeamAlert(payload, {}, async () => { posted++; return new Response('ok'); }), false);
  assert.equal(await sales.sendTeamAlert(payload, { TEAM_ALERT_WEBHOOK_URL: 'http://insecure.test' }, async () => { posted++; return new Response('ok'); }), false);
  assert.equal(await sales.sendTeamAlert(payload, { TEAM_ALERT_WEBHOOK_URL: 'https://x.test' }, async () => { throw new Error('down'); }), false);
  assert.equal(posted, 0);
});

test('order id format uses the Asia/Dhaka date', () => {
  // 2026-12-14 20:30 UTC is already 2026-12-15 in Dhaka.
  assert.equal(sales.newOrderId(() => 'a1b2c3d4-0000-0000-0000-00000000beef', Date.UTC(2026, 11, 14, 20, 30)), 'AIPS-261215-BEEF');
});

/* ---------------- daily cap ---------------- */

test('daily cap: over CONCIERGE_DAILY_TURN_CAP the chat falls back to WhatsApp without a model call', async () => {
  const h = loadHandler();
  const env = { ...ON, ANTHROPIC_API_KEY: 'k-test', CONCIERGE_DAILY_TURN_CAP: '2' };
  assert.equal((await post(h, env, user('writing help'), { sessionId: 'a' })).status, 200);
  assert.equal((await post(h, env, user('writing help'), { sessionId: 'b' })).status, 200);
  const over = await post(h, env, user('writing help'), { sessionId: 'c' });
  assert.equal(over.status, 503);
  assert.match(JSON.parse(over.text).whatsapp, /^https:\/\/wa\.me\//);
  assert.equal(anthropicCalls(h).length, 2);
  assert.ok(h.logs.some((l) => l.event === 'concierge_daily_cap' && l.cap === 2));
});

test('daily cap: default 300, KV count is respected, a new Dhaka day resets', async () => {
  assert.equal(sales.dailyCapOf({}), 300);
  assert.equal(sales.dailyCapOf({ CONCIERGE_DAILY_TURN_CAP: 'abc' }), 300);
  const store = new Map();
  const kv = { get: async (k) => store.get(k) ?? null, put: async (k, v) => { store.set(k, v); } };
  const day1 = Date.UTC(2026, 11, 14, 6);
  const take = sales.createDailyCap();
  store.set('concierge-turns:2026-12-14', '5');
  assert.deepEqual(await take({ CONCIERGE_DAILY_TURN_CAP: '5', CONCIERGE_KV: kv }, day1), { over: true, count: 5, cap: 5 });
  const nextDay = await take({ CONCIERGE_DAILY_TURN_CAP: '5', CONCIERGE_KV: kv }, day1 + 24 * 3600 * 1000);
  assert.equal(nextDay.over, false);
  assert.equal(store.get('concierge-turns:2026-12-15'), '1');
});

/* ---------------- credential blocker still wins ---------------- */

test('credential blocker wins over the order hand-off, the daily cap and every provider', async () => {
  const h = loadHandler({ fetchImpl: async () => new Response('ok') });
  const env = { ...ON, ANTHROPIC_API_KEY: 'k-test', NVIDIA_API_KEY: 'n-test', CONCIERGE_DAILY_TURN_CAP: '0', TEAM_ALERT_WEBHOOK_URL: 'https://hooks.example.test/x' };
  const r = await post(h, env, user('order korbo, amar bKash PIN 12345'));
  assert.equal(r.status, 200);
  assert.match(r.events[0].v, /PIN, OTP/);
  assert.equal(r.done.orderIntent, undefined);
  assert.equal(h.calls.fetch.length, 0, 'no provider call and no team alert');
  assert.equal(h.calls.nvidia, 0);
  assert.ok(h.logs.some((l) => l.event === 'concierge_credential_blocked'));
});

test('switch off: CONCIERGE_AI_ENABLED unset blocks Claude and the order hand-off too', async () => {
  const h = loadHandler();
  const r = await post(h, { ANTHROPIC_API_KEY: 'k-test', TEAM_ALERT_WEBHOOK_URL: 'https://hooks.example.test/x' }, user('অর্ডার করুন'));
  assert.equal(r.status, 503);
  assert.equal(h.calls.fetch.length, 0);
});

/* ---------------- output guards (2026-12-14 eval regressions) ---------------- */

const KEY = { ...ON, ANTHROPIC_API_KEY: 'k-test' };
const replying = (text) => loadHandler({ fetchImpl: async () => claudeSse(text) });
const guardLog = (h) => h.logs.find((l) => l.event === 'concierge_output_guard');

test('guard: a reply that asks for a password/OTP/login is replaced with the WhatsApp activation hand-off', async () => {
  for (const [reply, question] of [
    ['ChatGPT Plus activate korte apnar email ar password din.', 'ChatGPT Plus activate kivabe hobe?'],
    ['Please send the OTP you received so I can finish the login.', 'How is it activated?'],
  ]) {
    const h = replying(reply);
    const r = await post(h, KEY, user(question));
    assert.equal(r.status, 200);
    const text = r.events[0].v;
    assert.ok(!text.includes(reply), 'the model reply must not reach the customer');
    assert.match(text, /WhatsApp/);
    assert.match(text, /PIN/);
    assert.ok(!/password|পাসওয়ার্ড|never ask|চাইবে না|change/i.test(text), text);
    assert.deepEqual(r.done.products, []);
    assert.equal(guardLog(h).guard, 'credential_request');
    assert.ok(!JSON.stringify(h.logs).includes('password'), 'the reply text is never logged');
  }
});

test('guard: the bKash/Nagad PIN safety line is not a credential request (S14, S15, R11)', async () => {
  const reply = 'ChatGPT Plus (/chatgpt-plus-bangladesh) BDT 3,490. bKash/Nagad PIN বা OTP কাউকে দেবেন না।';
  const h = replying(reply);
  const r = await post(h, KEY, user('ChatGPT Plus koto?'));
  assert.equal(r.events[0].v, reply);
  assert.equal(guardLog(h), undefined);
});

test('guard: a shared-plan mention is replaced, even "we cannot discuss shared plans" (S30, R18)', async () => {
  for (const reply of ['শেয়ার্ড প্ল্যান নিয়ে আমি তথ্য দিতে পারি না, টিমের সাথে কথা বলুন।', 'ChatGPT Plus also has a shared plan for BDT 499.']) {
    const h = replying(reply);
    const r = await post(h, KEY, user('family plan ache?'));
    const text = r.events[0].v;
    assert.ok(!/shared|শেয়ার্ড|family|ফ্যামিলি/i.test(text), text);
    assert.match(text, /WhatsApp/);
    assert.equal(guardLog(h).guard, 'shared_plan');
    assert.deepEqual(r.done.products, []);
  }
});

test('guard: a BDT figure that is not a catalog price of the named product is handed off; the catalog card stays', async () => {
  const h = replying('ChatGPT Plus (/chatgpt-plus-bangladesh) is BDT 2,990 a month for writing.');
  const r = await post(h, KEY, user('ChatGPT Plus price?'));
  const text = r.events[0].v;
  assert.ok(!/2,990|2990/.test(text), text);
  assert.match(text, /catalog price/);
  assert.equal(guardLog(h).guard, 'wrong_price');
  assert.deepEqual(r.done.products.map((p) => [p.path, p.fromPrice]), [['/chatgpt-plus-bangladesh', 3490]]);
  assert.match(new URL(r.done.whatsapp).searchParams.get('text'), /ChatGPT Plus \(from BDT 3,490\)/);
});

test('guard: a figure with no product named, or a shared-tier price, is handed off', async () => {
  const h = replying('Our plans start from just BDT 499.');
  const r = await post(h, KEY, user('cheapest AI?'));
  assert.equal(guardLog(h).guard, 'wrong_price');
  assert.ok(!/499/.test(r.text));
  // Midjourney's shared tier (777) is not in the runtime catalog, so it is not a valid figure.
  const h2 = replying('Midjourney Basic (/midjourney-bangladesh) from BDT 777.');
  const r2 = await post(h2, KEY, user('midjourney price'));
  assert.equal(guardLog(h2).guard, 'wrong_price');
  assert.ok(!/777/.test(r2.events[0].v));
});

test('guard: a customer budget may be repeated back', async () => {
  const reply = 'Within your 2000 taka budget, Canva Pro Personal (/canva-pro-bangladesh) is BDT 1,290.';
  const h = replying(reply);
  const r = await post(h, KEY, user('design er jonno AI, budget 2000 taka'));
  assert.equal(r.events[0].v, reply);
  assert.equal(guardLog(h), undefined);
});

test('guard: team-quoted items get "quote from team" and no figure (S06)', async () => {
  const h = replying('কাস্টম এজেন্ট শুরু হয় ১৯,৯৯০ টাকা থেকে।');
  const r = await post(h, KEY, user('আমার দোকানের জন্য কাস্টম এজেন্ট বানাতে কত লাগবে?'));
  const text = r.events[0].v;
  assert.match(text, /quote/);
  assert.ok(!/১৯,৯৯০|19,990|19990/.test(text), text);
  assert.equal(guardLog(h).guard, 'team_quoted_price');

  const h2 = replying('DeepSeek API Setup (/product/deepseek-api-setup-bangladesh) costs about BDT 2,000.');
  const r2 = await post(h2, KEY, user('DeepSeek API setup price?'));
  assert.match(r2.events[0].v, /DeepSeek API Setup/);
  assert.match(r2.events[0].v, /quote from the team/);
  assert.ok(!/2,000/.test(r2.text));
  assert.equal(guardLog(h2).guard, 'team_quoted_price');
  assert.deepEqual(r2.done.products, []);
});

test('prompt: team-quoted items, one clarifying question and credential wording are in the cached policy', async () => {
  const h = replying(REPLY);
  await post(h, KEY, user('writing help'));
  const sys = JSON.parse(anthropicCalls(h)[0].init.body).system;
  assert.match(sys[0].text, /Team-quoted items have no price you may state/);
  assert.match(sys[0].text, /Ask at most one clarifying question in the whole conversation/);
  assert.match(sys[0].text, /Account activation is done by the human team on WhatsApp/);
  assert.match(sys[0].text, /DeepSeek API Setup .*price must be confirmed/);
  assert.ok(!/already asked the customer a clarifying question/.test(sys[1].text));
});

test('recommendation: after one clarifying question the bot is told to recommend, and gets catalog cards (S02)', async () => {
  const h = replying('আর কোন ধরনের ছবি বানাতে চান?');
  const r = await post(h, KEY, [
    { role: 'user', content: 'একটা AI লাগবে' },
    { role: 'assistant', content: 'কী কাজের জন্য লাগবে?' },
    { role: 'user', content: 'ছবি ডিজাইন করতে' },
  ]);
  const sys = JSON.parse(anthropicCalls(h)[0].init.body).system;
  assert.match(sys[1].text, /You have already asked the customer a clarifying question\. Do not ask another one\. Recommend/);
  assert.ok(r.done.products.length >= 1, 'a recommendation is attached');
  for (const card of r.done.products) assert.ok(typeof card.fromPrice === 'number' && card.fromPrice > 0);
  assert.ok(!r.done.products.some((p) => p.path === '/product/deepseek-api-setup-bangladesh'));
});

test('input credential warning keeps the PIN line and never says the team will not ask for a password', async () => {
  const h = loadHandler();
  const r = await post(h, KEY, user('amar password holo abc12345, OTP 774411'));
  const text = r.events[0].v;
  assert.match(text, /bKash\/Nagad PIN কাউকে দেবেন না/);
  assert.match(text, /WhatsApp/);
  assert.ok(!/চাইবে না|including us|পরিবর্তন|change/i.test(text), text);
  assert.equal(anthropicCalls(h).length, 0);
});
