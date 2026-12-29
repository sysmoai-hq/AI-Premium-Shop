import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { files, validateSource } from './validate-concierge-log-privacy.mjs';
import * as sales from '../functions/api/_sales.mjs';
import * as guards from '../functions/api/_guards.mjs';
import * as care from '../functions/api/_care.mjs';
import * as fallback from '../functions/api/_fallback.mjs';
import { claudeSse } from './concierge-test-helpers.mjs';

// The Cloudflare handler imports the pure sales helpers and names the governed
// catalog `governedCatalog`; the vm harness strips imports, so provide them.
const testCatalog = [{ name: 'Test Writing', path: '/product/test-writing', category: 'writing', tiers: [{ tier: 'Personal', priceBDT: 990, accessType: 'personal' }] }];
const handlerGlobals = { ...sales, ...guards, ...care, ...fallback, governedCatalog: testCatalog, toolFacts: {} };

const sentinel = 'PRIVATE_TEST_QUESTION_SESSION_TOKEN';
const unsafe = [
  'console.error(e);',
  'console.error(e.message);',
  'console.error(JSON.stringify({ event: "concierge_model_fail", model, error: String(e.message || e).slice(0, 150) }));',
  'console.error(JSON.stringify({\n event: "concierge_model_fail",\n model, error: e.stack\n}));',
  'console.error(JSON.stringify({ event: "concierge_model_fail", error: e.cause }));',
  'const detail = String(e); console.warn(detail);',
  'console["error"](e);',
  'const logger = console; logger.error(e);',
  'console.log(JSON.stringify({ event: "concierge_reply", question: lastQuestion }));',
  'console.log(JSON.stringify({ event: "concierge_reply", session: sessionId }));',
  'console.error(JSON.stringify({ event: "concierge_model_fail", model, errorCode: e.code }));',
  'console.error(JSON.stringify({ event: "concierge_model_fail", ...e }));',
  'console.error(JSON.stringify({ event: "concierge_model_fail", model, errorCategory: "provider", errorCode: "MODEL_FAILURE", status: e.status, reason: e.message }));',
  'console.log(JSON.stringify({ event: "concierge_catalog_answer", reason, kind: answer.kind, text: answer.text }));',
];
for (const path of files) {
  const source = readFileSync(path, 'utf8');
  test(`${path}: approved logs and multiline formatting pass; unsafe mutations fail`, () => {
    assert.deepEqual(validateSource(source), []);
    assert.deepEqual(validateSource(source.replaceAll('console.error(JSON.stringify({ ', 'console.error(JSON.stringify({\n ')), []);
    for (const mutation of unsafe) assert.ok(validateSource(source + '\n' + mutation).length, mutation);
  });

  for (const mode of ['all-failed', 'next-model', 'claude-fallback', 'stream-break']) {
    test(`${path}: ${mode} preserves responses without exception content in logs`, async () => {
      const logs = [];
      let attempts = 0;
      let closed = 0;
      const error = new Error(sentinel);
      error.code = sentinel;
      error.cause = { secret: sentinel };
      // Catch logging must not even read a hostile provider message getter.
      Object.defineProperty(error, 'message', { get() { throw new Error('message was read'); } });
      const answer = 'Please describe your writing and coding needs so I can help choose a current subscription. Confirm the available plan and price with our team before making a payment. Thank you for asking.';
      const env = { NVIDIA_API_KEY: 'test-key', ANTHROPIC_API_KEY: 'test-fallback', CONCIERGE_AI_ENABLED: 'true', CONCIERGE_DAILY_TURN_CAP: '300' };
      const context = vm.createContext({
        console: { log: (s) => logs.push(JSON.parse(s)), error: (s) => logs.push(JSON.parse(s)) },
        // Synthetic public-safe catalog: no build output or provider required.
        ...(path.startsWith('functions/') ? handlerGlobals : { catalog: testCatalog }),
        policy: JSON.parse(readFileSync('artifacts/aips-landing/api/_policy.json')),
        process: { env }, crypto: { randomUUID: () => 'test-turn' }, randomUUID: () => 'test-turn',
        Response, Request, URL, ReadableStream, TextEncoder, TextDecoder, AbortSignal, AbortController, setTimeout, clearTimeout,
        bindStore() {}, containsCredential: () => false,
        redact: (text) => ({ text, hits: [] }), logTurn: async () => {}, knowledgeFor: () => '', tokenMatches: () => false,
        fetch: async () => {
          if (mode !== 'claude-fallback') throw error;
          // Cloudflare handler: Claude is the streamed primary. Vercel handler: non-streamed fallback.
          if (path.startsWith('functions/')) return claudeSse(answer);
          return { ok: true, json: async () => ({ content: [{ text: answer }] }) };
        },
        mockStream: async () => {
          attempts++;
          if (mode === 'all-failed' || mode === 'claude-fallback' || (mode === 'next-model' && attempts === 1)) throw error;
          return { first: answer, next: async () => { if (mode === 'stream-break') throw error; return null; }, done: () => closed++ };
        },
      });
      // Execute real handler/control flow; replace only imports and provider I/O.
      vm.runInContext(source.replace(/^import .*;\n/gm, '').replace('export default ', '').replace('export async ', 'async ') + '\nopenStream = mockStream;', context);
      const body = { sessionId: sentinel, messages: [{ role: 'user', content: 'Help with writing ' + sentinel }] };
      let status, output;
      if (path.startsWith('functions/')) {
        const response = await context.onRequest({ request: new Request('https://test.invalid/api/concierge', { method: 'POST', body: JSON.stringify(body) }), env });
        status = response.status;
        output = await response.text();
      } else {
        const chunks = [];
        const res = {
          writableEnded: false,
          status(n) { status = n; return this; },
          json(o) { output = JSON.stringify(o); return this; },
          writeHead(n) { status = n; }, write(s) { chunks.push(s); },
          end() { this.writableEnded = true; output = chunks.join(''); },
        };
        await context.handler({ method: 'POST', headers: {}, body }, res);
      }
      // Cloudflare: when every model fails the customer gets the catalog answer, not an error page.
      assert.equal(status, mode === 'all-failed' && !path.startsWith('functions/') ? 502 : 200);
      assert.ok(!JSON.stringify(logs).includes(sentinel));
      const cloudflare = path.startsWith('functions/');
      if (mode === 'all-failed') {
        assert.equal(attempts, vm.runInContext('MODELS.length', context));
        if (cloudflare) {
          assert.match(output, /Test Writing|WhatsApp/);
          assert.ok(!output.includes('Concierge is busy'));
          assert.ok(logs.some((l) => l.event === 'concierge_catalog_answer' && l.reason === 'models_failed'));
          assert.ok(logs.filter((l) => l.errorCode === 'MODEL_FAILURE').every((l) => l.status === 0 && l.reason === 'no_answer'));
        } else assert.match(output, /Concierge is busy/);
        // Cloudflare: Claude (primary) fails first, then every NVIDIA model.
        assert.equal(logs.filter((l) => l.errorCode === 'MODEL_FAILURE').length, attempts + (cloudflare ? 1 : 0));
        if (!cloudflare) assert.ok(logs.some((l) => l.errorCode === 'FALLBACK_FAILURE'));
      } else {
        const events = output.trim().split('\n\n').map((s) => JSON.parse(s.replace(/^data: /, '')));
        assert.equal(events[0].type, 'delta');
        assert.equal(events[0].v, answer);
        assert.equal(events.at(-1).type, 'done');
        assert.equal(events.at(-1).sessionId, sentinel);
        if (mode === 'stream-break') assert.ok(logs.some((l) => l.errorCode === 'STREAM_INTERRUPTED'));
        if (mode === 'claude-fallback' && cloudflare) {
          assert.equal(attempts, 0, 'NVIDIA is not called when Claude answers');
          assert.ok(logs.some((l) => l.event === 'concierge_reply' && l.model === 'claude-haiku-5-5'));
          assert.ok(logs.some((l) => l.event === 'concierge_claude_usage' && l.cacheRead === 900));
        } else if (mode === 'claude-fallback') assert.ok(logs.some((l) => l.event === 'concierge_claude_fallback'));
        else assert.equal(closed, 1);
        if (mode === 'next-model') assert.equal(attempts, 2);
      }
      if (path.startsWith('functions/') && mode === 'all-failed') {
        const response = context.sseResponse(async () => { throw error; });
        assert.equal(await response.text(), '');
        assert.equal(logs.at(-1).errorCode, 'SSE_FAILURE');
      }
    });
  }

  {
    for (const flag of [undefined, '', 'false', '1', 'yes']) {
      test(`${path}: POST makes no provider call while CONCIERGE_AI_ENABLED is ${JSON.stringify(flag)}`, async () => {
        let providerCalls = 0;
        const env = { NVIDIA_API_KEY: 'test-key', ANTHROPIC_API_KEY: 'test-fallback' };
        if (flag !== undefined) env.CONCIERGE_AI_ENABLED = flag;
        const context = vm.createContext({
          console: { log() {}, error() {} },
          ...(path.startsWith('functions/') ? handlerGlobals : { catalog: testCatalog }),
          policy: JSON.parse(readFileSync('artifacts/aips-landing/api/_policy.json')),
          process: { env }, crypto: { randomUUID: () => 'test-turn' }, randomUUID: () => 'test-turn',
          Response, Request, URL, ReadableStream, TextEncoder, AbortSignal,
          bindStore() {}, containsCredential: () => false,
          redact: (text) => ({ text, hits: [] }), logTurn: async () => {}, knowledgeFor: () => '', tokenMatches: () => false,
          fetch: async () => { providerCalls++; throw new Error('provider must not be called'); },
          mockStream: async () => { providerCalls++; throw new Error('provider must not be called'); },
        });
        vm.runInContext(source.replace(/^import .*;\n/gm, '').replace('export default ', '').replace('export async ', 'async ') + '\nopenStream = mockStream;', context);
        const body = { sessionId: 's', messages: [{ role: 'user', content: 'Help with writing' }] };
        // Both handlers share one contract: 503 "offline", zero provider calls, aiEnabled false.
        const call = async (method) => {
          if (path.startsWith('functions/')) {
            const init = method === 'POST' ? { method, body: JSON.stringify(body) } : undefined;
            const response = await context.onRequest({ request: new Request('https://test.invalid/api/concierge', init), env });
            return { status: response.status, text: await response.text() };
          }
          const out = {};
          const res = { status(n) { out.status = n; return this; }, json(o) { out.text = JSON.stringify(o); return this; }, end() { return this; } };
          await context.handler({ method, headers: {}, query: {}, body }, res);
          return out;
        };
        const post = await call('POST');
        assert.equal(post.status, 503);
        assert.match(post.text, /Concierge offline/);
        assert.equal(providerCalls, 0);
        assert.equal(JSON.parse((await call('GET')).text).aiEnabled, false);
      });
    }
  }
}
