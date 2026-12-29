// What a customer gets when no AI model can answer: the live catalog price in
// their own language, the order steps and a ready Bangla WhatsApp message.
// Regression for 24 Dec 2026, when Claude refused three requests from one
// visitor, every backup model was gone and the chat showed only an error.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import * as sales from '../functions/api/_sales.mjs';
import * as guards from '../functions/api/_guards.mjs';
import * as care from '../functions/api/_care.mjs';
import * as fallback from '../functions/api/_fallback.mjs';
import { redact, containsCredential } from '../functions/api/_redact.js';
import { claudeSse } from './concierge-test-helpers.mjs';

const POLICY = JSON.parse(readFileSync('artifacts/aips-landing/api/_policy.json'));
const METHODS = POLICY.payment.approved_public_methods;
const tiers = (...rows) => rows.map(([tier, priceBDT, accessType = 'personal']) => ({ tier, priceBDT, accessType, deliverySLA: null, badge: null }));
const item = (name, brand, path, category, ...rows) => ({ name, brand, path, category, blurb: null, caps: [], tiers: tiers(...rows) });
// Shapes and names as in the real catalog; the figures are made up for the test.
const CATALOG = [
  item('ChatGPT Plus', 'ChatGPT', '/chatgpt-plus-bangladesh', 'ai-assistant', ['Personal', 3401]),
  item('ChatGPT Go', 'ChatGPT', '/chatgpt-go-bangladesh', 'ai-assistant', ['Go', 1201]),
  item('ChatGPT Business', 'ChatGPT', '/chatgpt-business-bangladesh', 'ai-assistant', ['Personal', 5111]),
  item('Claude Pro', 'Claude', '/claude-pro-bangladesh', 'ai-assistant', ['Personal', 3402], ['Max', 17002]),
  item('Google AI Pro (Gemini Advanced)', 'Google', '/gemini-advanced-bangladesh', 'ai-assistant', ['Personal', 3403]),
  item('Google AI Plus', 'Google', '/product/google-ai-plus-bangladesh', 'ai-assistant', ['Plus', 1203]),
  item('Midjourney Standard', 'Midjourney', '/midjourney-bangladesh', 'ai-image', ['Basic', 1904], ['Pro', null]),
  item('Leonardo AI Essential', 'Leonardo AI', '/leonardo-ai-bangladesh', 'ai-image', ['Essential', 2204]),
  item('CapCut Pro', 'CapCut', '/capcut-pro-bangladesh', 'ai-video', ['Pro', 2205]),
  item('Suno AI Pro', 'Suno', '/suno-ai-bangladesh', 'ai-voice-music', ['Pro', 1606], ['Premier', 5106]),
  item('Cartesia Pro', 'Cartesia', '/product/cartesia-bangladesh', 'ai-voice-music', ['Pro', 1207], ['Startup', 8307]),
  item('Canva Pro', 'Canva', '/canva-pro-bangladesh', 'ai-design', ['Personal', null]),
  item('Plus AI Basic', 'Plus AI', '/product/plus-ai-bangladesh', 'ai-design', ['Basic', 2608]),
  item('Make Core', 'Make (Integromat) Pro', '/product/make-pro-bangladesh', 'ai-workspace', ['Core', 2009]),
  item('Microsoft 365 Personal', 'Microsoft', '/product/microsoft-365-copilot-bangladesh', 'ai-workspace', ['Personal', 1910], ['Family', 2410]),
  item('AI Workspace Setup + Training', null, '/services/ai-workspace-setup-training', 'ai-training', ['One-time service', 2911, 'service']),
];
const byPath = (path) => CATALOG.find((p) => p.path === path);
const CARTESIA = byPath('/product/cartesia-bangladesh');
const ask = (question, extra = {}) => fallback.catalogAnswer({ question, lang: 'Bangla', catalog: CATALOG, paymentMethods: METHODS, ...extra });
const names = (question, extra) => ask(question, extra).products.map((p) => p.name);

const SOURCE = readFileSync('functions/api/concierge.js', 'utf8');
/** The real handler. `claude` answers the provider call; the backup models are always gone, as in production. */
function handler(claude) {
  const logs = [];
  const sent = [];
  const context = vm.createContext({
    console: { log: (s) => logs.push(JSON.parse(s)), error: (s) => logs.push(JSON.parse(s)) },
    ...sales, ...guards, ...care, ...fallback,
    governedCatalog: structuredClone(CATALOG), policy: POLICY, toolFacts: {},
    crypto, Response, Request, URL, ReadableStream, TextEncoder, TextDecoder, AbortSignal, AbortController, setTimeout, clearTimeout, structuredClone,
    bindStore() {}, containsCredential, redact, logTurn: async () => {}, forgetSession: async () => true, knowledgeFor: () => [], tokenMatches: () => false,
    fetch: async (url, init) => (String(url).startsWith('https://api.anthropic.com/') ? (sent.push(JSON.parse(init.body)), claude()) : new Response('gone', { status: 410 })),
  });
  vm.runInContext(SOURCE.replace(/^import .*;\n/gm, '').replace('export async ', 'async '), context);
  let n = 0;
  return {
    logs,
    sent,
    async ask(content, { page, history = [], env = {} } = {}) {
      const response = await context.onRequest({
        request: new Request('https://test.invalid/api/concierge', { method: 'POST', body: JSON.stringify({ sessionId: `s${++n}`, page, messages: [...history, { role: 'user', content }] }) }),
        env: { CONCIERGE_AI_ENABLED: 'true', CONCIERGE_DAILY_TURN_CAP: '300', ANTHROPIC_API_KEY: 'k', NVIDIA_API_KEY: 'n', ...env },
      });
      const body = await response.text();
      const events = response.status === 200 ? body.trim().split('\n\n').map((f) => JSON.parse(f.slice(6))) : [];
      return { status: response.status, text: events[0]?.v, done: events.at(-1), wa: events.length ? new URL(events.at(-1).whatsapp).searchParams.get('text') : null };
    },
  };
}
const refused = (message) => () => new Response(JSON.stringify({ type: 'error', error: { type: 'invalid_request_error', message } }), { status: 400 });

test('every model down: the buyer still gets the price, the steps and a ready Bangla message', async () => {
  for (const [question, price, steps] of [
    ['Cartesia Pro er dam koto? kivabe kinbo?', 'Cartesia Pro: mashe ৳1,207.', /1\. Nicher WhatsApp button-e/],
    ['কার্টেশিয়া প্রো কত টাকা?', 'Cartesia Pro: মাসে ৳1,207।', /১\. নিচের WhatsApp বাটনে/],
    ['How much is Cartesia Pro?', 'Cartesia Pro: ৳1,207 a month.', /1\. Tap the WhatsApp button/],
  ]) {
    const h = handler(refused('Your credit balance is too low SECRET'));
    const r = await h.ask(question, { page: '/contact' });
    assert.equal(r.status, 200, question);
    assert.ok(r.text.startsWith(price), r.text);
    assert.match(r.text, steps);
    assert.ok(r.text.includes(METHODS.join(', ')));
    assert.deepEqual(r.done.products.map((p) => [p.path, p.fromPrice]), [['/product/cartesia-bangladesh', 1207]]);
    assert.equal(r.wa, 'হ্যালো AI Premium Shop, আমি Cartesia Pro নিতে চাই। সাইটে দাম দেখেছি ৳1,207/মাস।\nটাকা দেওয়ার আগে জানাবেন: এখনকার দাম কত, আমার নিজের account-এ চালু হবে কি না, আর কখন চালু হবে।');
    // The cause is on record as a number and a fixed word; the provider's text is not.
    assert.deepEqual(h.logs.filter((l) => l.event === 'concierge_model_fail').map((l) => [l.status, l.reason]), [[400, 'account'], [410, 'refused'], [410, 'refused'], [410, 'refused']]);
    assert.ok(h.logs.some((l) => l.event === 'concierge_catalog_answer' && l.reason === 'models_failed' && l.kind === 'product' && l.cards === 1));
    assert.ok(!/SECRET|Cartesia|dam koto/.test(JSON.stringify(h.logs)));
  }
});

test('daily limit used up: same answer, and an order still gets its message', async () => {
  const h = handler(() => { throw new Error('must not be called'); });
  const env = { CONCIERGE_DAILY_TURN_CAP: '0' };
  const r = await h.ask('chatgpt plus price', { env });
  assert.ok(r.text.startsWith('ChatGPT Plus: ৳3,401 a month.'), r.text);
  assert.ok(h.logs.some((l) => l.event === 'concierge_catalog_answer' && l.reason === 'daily_cap'));
  const order = await h.ask('অর্ডার করুন', { env, history: [{ role: 'user', content: 'suno?' }, { role: 'assistant', content: 'Suno AI Pro (/suno-ai-bangladesh) BDT 1,606' }] });
  assert.match(order.wa, /আমি Suno AI Pro নিতে চাই/);
});

test('which product: full names, Bangla spelling, families, plans and slips', () => {
  assert.deepEqual(names('চ্যাটজিপিটি প্লাসের দাম কত?'), ['ChatGPT Plus']);
  assert.deepEqual(names('chat gpt koto'), ['ChatGPT Go', 'ChatGPT Plus', 'ChatGPT Business']);
  assert.match(ask('chatgpt business koto').text, /^ChatGPT Business: প্রতি জন মাসে ৳5,111।/);
  assert.deepEqual(names('gemini pro price'), ['Google AI Pro (Gemini Advanced)']);
  assert.deepEqual(names('Claude naki ChatGPT, konta nibo?'), ['Claude Pro', 'ChatGPT Go']);
  assert.deepEqual(names('make.com price'), ['Make Core']);
  assert.deepEqual(names('microsoft office koto'), ['Microsoft 365 Personal']);
  // Everyday words are not products.
  for (const q of ['plus koto?', 'can you make it cheaper', 'hello']) assert.deepEqual(names(q), [], q);
  assert.match(ask('claude max koto').text, /^Claude Max: মাসে ৳17,002।/);
  assert.match(ask('claude').text, /^Claude: মাসে Pro ৳3,402, Max ৳17,002।/);
});

test('"how much is it": the last product talked about, then the page, never a guess', () => {
  assert.deepEqual(names('এটার দাম কত?', { pageProduct: CARTESIA }), ['Cartesia Pro']);
  assert.deepEqual(names('eta koto?', { pageProduct: CARTESIA, history: [{ role: 'assistant', content: 'Suno AI Pro (/suno-ai-bangladesh)' }] }), ['Suno AI Pro']);
  assert.deepEqual(names('eta koto?'), []);
  // A tool we do not list is never swapped for the one on the page.
  for (const q of ['cursor er dam koto', 'কার্সরের দাম কত?', 'netflix price', 'price of cursor']) {
    const a = ask(q, { pageProduct: CARTESIA });
    assert.equal(a.kind, 'missing', q);
    assert.ok(!/৳/.test(a.text), q);
  }
});

test('a job without a product: two catalog options, inside the budget when one is given', () => {
  assert.deepEqual(names('ছবি বানানোর জন্য কোনটা ভালো?'), ['Midjourney Standard', 'Leonardo AI Essential']);
  assert.deepEqual(names('ছবি বানাব, ২০০০ টাকার মধ্যে', { budget: 2000 }), ['Midjourney Standard']);
  const over = ask('video editing, budget 1000 taka', { budget: 1000 });
  assert.deepEqual(over.products.map((p) => p.name), ['CapCut Pro']);
  assert.match(over.text, /বাজেটের মধ্যে এটা পড়ছে না/);
});

test('no invented price and no promise: quotes, custom work, refund, discount, longer terms', () => {
  for (const [q, re] of [
    ['canva pro price?', /দাম টিম WhatsApp-এ জানিয়ে দেবে/],
    ['midjourney pro koto', /^Midjourney Pro: দাম টিম/],
    ['website banate koto lagbe?', /\/services/],
  ]) {
    const a = ask(q);
    assert.match(a.text, re, q);
    assert.ok(!/৳/.test(a.text.split('\n\n')[0]), a.text);
  }
  assert.match(ask('টাকা ফেরত দেন?').text, /লিখিত জেনে নিন/);
  assert.match(ask('chatgpt plus discount hobe?').text, /দাম কমানোর কথা আমি দিতে পারি না/);
  assert.match(ask('claude 1 year price').text, /এক মাসের দাম/);
  assert.ok(!/Family|2,410/.test(ask('microsoft 365 dam').text));
  assert.equal(ask('china theke claude use kora jabe?').products.length, 0);
});

test('every kind of answer, in three languages, passes the same guards as a model reply', () => {
  const questions = ['cartesia koto', 'claude', 'chatgpt koto', 'video', 'canva pro', 'refund?', 'discount', 'bkash', 'hello', 'cursor price', 'custom chatbot', 'china', 'claude team of 5', 'suno 1 year', 'chatgpt plus kokhon chalu hobe', 'ai training'];
  for (const lang of ['Bangla', 'Banglish', 'English', null]) for (const question of questions) for (const howTo of [false, true]) {
    const a = ask(question, { lang, howTo, budget: 500 });
    assert.ok(a.text && !/undefined|null|NaN/.test(a.text), a.text);
    const verdict = guards.screenReply({ reply: a.text, named: a.products, question, userTexts: [] });
    // A question about custom work may carry no figure at all; every other answer must be clean.
    assert.equal(verdict, null, `${lang} ${question}: ${a.text}`);
    if (lang === 'English' || lang === 'Banglish') assert.ok(!/[ঀ-৿]/.test(a.text.replace(/৳/g, '')), a.text);
  }
});

test('someone under 18 gets no price, card or order message', async () => {
  const r = await handler(refused('x')).ask('ami class 9 e pori, chatgpt plus lagbe');
  assert.deepEqual(r.done.products, []);
  assert.ok(!/৳/.test(r.text));
  assert.match(r.wa, /অভিভাবক/);
});

test('ordering: the product the customer types wins over the page and the last reply', async () => {
  const h = handler(refused('x'));
  const suno = await h.ask('suno nibo', { page: '/product/cartesia-bangladesh' });
  assert.match(suno.text, /Suno AI Pro/);
  assert.match(suno.wa, /আমি Suno AI Pro নিতে চাই/);
  assert.ok(!/Cartesia/.test(suno.text + suno.wa));
  const max = await h.ask('claude max nibo');
  assert.match(max.wa, /Claude Max নিতে চাই। সাইটে দাম দেখেছি ৳17,002\/মাস/);
  // "chatgpt" could be two plans: nobody's choice is made for them, unless the chat already settled it.
  assert.equal((await h.ask('chatgpt kinbo')).done.orderIntent.hasProduct, false);
  assert.match((await h.ask('chatgpt kinbo', { history: [{ role: 'assistant', content: 'ChatGPT Go (/chatgpt-go-bangladesh)' }] })).wa, /ChatGPT Go/);
});

test('a normal reply reaches the customer without Markdown marks', async () => {
  const r = await handler(() => claudeSse('**Suno AI Pro** মাসে BDT 1,606। বিস্তারিত: `/suno-ai-bangladesh`')).ask('suno koto?');
  assert.equal(r.text, 'Suno AI Pro মাসে BDT 1,606। বিস্তারিত: /suno-ai-bangladesh');
  assert.match(r.wa, /আমি Suno AI Pro নিতে চাই। সাইটে দাম দেখেছি ৳1,606 থেকে/);
});

test('WhatsApp messages: two products, no product, and personal details removed', async () => {
  const h = handler(refused('x'));
  const two = await h.ask('Claude naki ChatGPT, konta nibo?');
  assert.match(two.wa, /এগুলোর মধ্যে একটা নিতে চাই: Claude Pro \(৳3,402 থেকে\), ChatGPT Go \(৳1,201\)/);
  const none = await h.ask('hello, amar number 01712345678');
  assert.match(none.wa, /আমার AI subscription নিয়ে সাহায্য লাগবে/);
  assert.ok(!none.wa.includes('01712345678'));
});

test('a message Claude would refuse is never sent: blank ones are dropped, half an emoji is cut off', async () => {
  const h = handler(() => claudeSse('Suno AI Pro মাসে BDT 1,606।'));
  assert.equal((await h.ask('  \u200b ')).status, 400);
  assert.equal(h.sent.length, 0);
  await h.ask(`${'a'.repeat(1499)}😀`, { history: [{ role: 'user', content: 'suno?' }, { role: 'assistant', content: ' ' }] });
  assert.deepEqual(h.sent[0].messages.map((m) => m.role), ['user', 'user']);
  for (const m of h.sent[0].messages) assert.ok(m.content.trim() && m.content.isWellFormed());
  // The same cut protects the WhatsApp link.
  const r = await handler(refused('x')).ask(`${'z '.repeat(89)}z😀`);
  assert.match(r.wa, /আমার প্রশ্ন: z/);
});
