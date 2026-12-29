# AI Concierge on Claude: go-live steps

Written 2026-12-14, updated 2026-12-16, for PR `feat/concierge-claude-sales-20261214`. Business: AI Premium Shop (U02-AIPS) only.

## চালু করার চেকলিস্ট (প্রতিটা ধাপ এক লাইন)

এই PR merge হলেও সাইটে চ্যাট দেখা যাবে না, কোনো খরচও হবে না। ধাপগুলোর বিস্তারিত নিচের ইংরেজি অংশে একই নম্বরে আছে।

1. [ ] **Emon:** PR #296 merge করার হ্যাঁ বা না বলুন।
2. [ ] **Emon:** platform.claude.com-এ `aips-concierge` নামে আলাদা workspace আর key বানান, workspace-এ মাসিক খরচের সীমা বসান।
3. [ ] **Emon:** key-টা Cloudflare-এ Secret হিসেবে `ANTHROPIC_API_KEY` নামে বসান (কাউকে পাঠাবেন না)।
4. [ ] **Emon:** Cloudflare-এ `CONCIERGE_DAILY_TURN_CAP` = `300` বসান (এটা না থাকলে চ্যাট চালু হবে না)।
5. [ ] **Emon (ইচ্ছা হলে):** টিমের অর্ডার-alert-এর জন্য `TEAM_ALERT_WEBHOOK_URL` বসান।
6. [ ] **Emon:** Cloudflare-এ `CONCIERGE_AI_ENABLED` = `true` বসান।
7. [ ] **Claude:** নিচের ধাপ ৭-এর live পরীক্ষা চালিয়ে ফল জানাবে (Emon-এর হ্যাঁ লাগবে, সামান্য credit খরচ হবে)।
8. [ ] **Emon:** সাইটে বাটন দেখানোর ছোট PR-টায় হ্যাঁ বলুন (Claude বানাবে, প্রাইভেসি পেজের নতুন লেখাসহ)।

**বন্ধ করতে:** Cloudflare-এ `CONCIERGE_AI_ENABLED` মুছে দিন। সাইটের বাটনও নিজে থেকে লুকিয়ে যায় (আগে খোলা ট্যাবে সর্বোচ্চ ১০ মিনিট পরে), WhatsApp বাটন থেকে যায়।

## বাংলায় সারসংক্ষেপ

- চ্যাট Claude (`claude-haiku-5-5`) দিয়ে চলে; কাজ না করলে NVIDIA-র ফ্রি মডেলে যায়। key, দৈনিক সীমা বা বাজেটের কোনো একটা না থাকলে চ্যাট দেখাই যায় না, শুধু WhatsApp বাটন থাকে।
- শুরুতেই বলে যে এটা AI, মানুষ নয়। চ্যাটের উপরে সবসময় "মানুষের সাথে কথা বলুন (WhatsApp)" বাটন থাকে।
- আগে কাজটা বোঝে (সর্বোচ্চ একটা প্রশ্ন), তারপর ১টা, বড়জোর ২টা টুল বলে, সাথে একটা সৎ সীমাবদ্ধতা। ফ্রি ভার্সনে চললে সেটাই বলে। কেনার পরে টুল ব্যবহার শেখাতেও সাহায্য করে।
- দাম শুধু সাইটের চলতি ক্যাটালগ থেকে। অন্য কোনো অঙ্ক লিখলে কোড উত্তরটা আটকে দেয়।
- "মানুষ?", "টাকা পাঠিয়েছি", "shared আছে?", "মানুষের সাথে কথা বলব": এগুলোর উত্তর আগে থেকে ঠিক করা, মডেল বানায় না, খরচও নেই। ১৮-র কম বয়স বললে অর্ডার না নিয়ে অভিভাবককে আনতে বলে। জীবনের ঝুঁকির কথা লিখলে বিক্রি বন্ধ, ৯৯৯-এর কথা বলে।
- "অর্ডার করুন" চাপলে অর্ডার রেফারেন্স আর তৈরি WhatsApp মেসেজ দেয়। টাকা নেওয়া ও কনফার্ম করা টিমের কাজ।
- মনে রাখা: ডিফল্ট বন্ধ। কাস্টমার "মনে রাখুন" চাপলে শুধু কাজের ধরন আর দেখা টুলের পেজ তার নিজের ব্রাউজারে ৯০ দিন থাকে। নাম, নম্বর, বাজেট বা চ্যাটের লেখা এতে থাকে না। এক চাপে সব মুছে যায়।

## What Emon does (in this order)

Production is the Cloudflare **Worker** `ai-premium-shop` (Workers with Static Assets, `wrangler.toml` + `worker/index.js`), not a Pages project. Its variables live under Workers & Pages -> `ai-premium-shop` -> Settings -> Variables and Secrets. `keep_vars = true` in `wrangler.toml`, so values set in the dashboard survive each CI deploy.

1. **Say yes or no to the PR.** Merging deploys the code with both switches off: the endpoint answers 503 and the site shows no chat button.
2. **Create the API key.** Sign in at https://platform.claude.com, make a workspace `aips-concierge`, set its monthly spend limit, then API keys -> Create key in that workspace. The spend limit is the hard ceiling; the daily cap below is a softer one. Copy the key once; never paste it into a chat, email, file or GitHub.
3. **Store it as a Worker secret, yourself.** Cloudflare dashboard -> Workers & Pages -> `ai-premium-shop` -> Settings -> Variables and Secrets -> Add -> Type **Secret** -> name `ANTHROPIC_API_KEY` -> paste -> Deploy/Save.
4. **Set the daily limit (required).** Plain text variable `CONCIERGE_DAILY_TURN_CAP` = `300` (a whole number). Without a valid number the assistant stays off.
5. **Team alert (optional, recommended).** Add `TEAM_ALERT_WEBHOOK_URL` as type **Secret** (the URL contains a token).
   - Slack: an incoming webhook for the team channel, and plain text `TEAM_ALERT_FORMAT` = `slack`.
   - Telegram: a bot from @BotFather in the team group, `TEAM_ALERT_WEBHOOK_URL` = `https://api.telegram.org/bot<token>/sendMessage`, `TEAM_ALERT_FORMAT` = `telegram`, `TEAM_ALERT_TELEGRAM_CHAT_ID` = the group's chat id.
   - Anything else: leave `TEAM_ALERT_FORMAT` unset; the body is the full JSON object below.
6. **Turn the server on.** Plain text variable `CONCIERGE_AI_ENABLED` = `true`. Optional: `CONCIERGE_MODEL` (default `claude-haiku-5-5`; must start with `claude-`).
7. **Check it live** (no secrets in these commands; costs a little credit):
   ```sh
   curl -s https://aipremiumshop.com/api/concierge
   # expect: "ready":true, "dailyLimitSet":true, "primaryProvider":"anthropic"
   curl -sN https://aipremiumshop.com/api/concierge -H 'content-type: application/json' \
     -d '{"sessionId":"launch-check-1","messages":[{"role":"user","content":"Assignment likhar jonno kon AI valo? budget 2000 taka"}]}'
   # expect: data: {"type":"delta",...} and a final "type":"done"
   curl -sN https://aipremiumshop.com/api/concierge -H 'content-type: application/json' \
     -d '{"sessionId":"launch-check-1","page":"/chatgpt-plus-bangladesh","messages":[{"role":"user","content":"অর্ডার করুন"}]}'
   # expect: an AIPS-YYMMDD-XXXX reference, a wa.me link, and one alert in the team channel
   ```
   In Workers -> Logs, a second chat within 5 minutes should show `concierge_claude_usage` with `cacheRead` above 0. Also run the test lines in section 14 of the sales playbook (LINES-NOT-TO-CROSS).
8. **Show the button: follow-up PR (Claude prepares, Emon says yes).** Set `CONCIERGE_AI_ENABLED` to `true` in `artifacts/aips-landing/src/lib/conciergeAvailability.ts` and, in the same PR, update the AI section of the privacy page (`PrivacyPolicyPage.tsx` and `scripts/sanitize-info-prerender.mjs`): messages go to an outside AI provider to write the answer; a copy with detected secrets and contact details removed may be kept for about 90 days; optional memory stays in the visitor's browser; the chat has a delete button.

**Switch off at any time:** set `CONCIERGE_AI_ENABLED` to `false` (or delete it) in the dashboard. The endpoint then answers 503 and calls no model, and the site hides the chat button (an open tab within 10 minutes). Deleting `ANTHROPIC_API_KEY` moves the chat back to NVIDIA only.

## Memory: the design and why

The simplest safe design is to keep nothing about the visitor on our side.

- **Off by default.** After the first useful answer the chat asks once, with two equal buttons. A "no" is remembered, so it does not ask again.
- **Where:** the visitor's own browser (`localStorage`), for 90 days after the last update. No account, cookie, phone number or fingerprint, so there is nothing to leak or mix up between people on our side. Trade-off: it does not follow the visitor to another device or to WhatsApp.
- **What:** up to 3 work types from a fixed list, personal or team, and up to 3 product pages the assistant showed. Never a name, number, budget or message text.
- **The server trusts none of it:** `cleanMemory()` drops every label that is not on its own list and every page that is not in the live catalog, so memory cannot carry a price, a name or an instruction into the prompt.
- **See and delete:** the shield button in the chat header lists what is kept. One button clears the memory, the chat on screen and this chat's rows in our log (`DELETE /api/concierge` with the tab's random session id; it works even while the assistant is off). If the log copy could not be deleted, the chat says so.
- **Chat log:** separate from memory and as before: redacted turns in the chat database, if one is connected. Rows older than 90 days are now deleted when new chats are written. A chat from an earlier visit cannot be matched to a person, so it can only age out.
- On a shared computer the next person could see the remembered work types. That is why it asks first and keeps no personal detail.

## Quiet by default

`ConciergeGate.tsx` asks `GET /api/concierge` once the page is idle and shows the chat only when the answer has `ready: true` (switched on, a provider key, a daily limit set and not used up). On any other answer, or none, nothing appears. The chat code is a separate file that is downloaded only after "ready". The normal WhatsApp button stays on every page in both cases.

## How it works (for engineers)

- Fixed answers (`functions/api/_care.mjs`): are you human, I want a person, I have paid, shared plans, under 18 and ordering, and danger to life are answered by code in Bangla, Banglish or English. No model call; they work after the daily cap too.
- Tool facts: `scripts/prepare-cloudflare.mjs` builds `functions/api/_tool-facts.json` from the public AI directory (what a tool does, uses, honest limits, free version, date checked; lines with figures are left out). Only the tools relevant to the question go into the prompt. Facts older than 30 days are marked "needs confirming". Prices never come from here.

- `functions/api/concierge.js`: provider order is Claude (when `ANTHROPIC_API_KEY` is set), then the NVIDIA NIM models (when `NVIDIA_API_KEY` is set). Every reply, from any provider, passes the same degenerate/prompt-leak/commercial-truth screens before it reaches the customer.
- `functions/api/_fallback.mjs` (2026-12-29): when every provider refuses, or the daily limit is used up, the customer gets an answer built from the public catalog alone: the live price in their language, the order steps and a ready Bangla WhatsApp message. It calls no model and costs nothing. On 24 Dec 2026 Claude refused three requests with HTTP 400 and all three NVIDIA models answered 403 or 410, so the visitor saw only an error.
- What to watch in the Worker logs: `concierge_catalog_answer` (an answer without AI; `reason` is `models_failed` or `daily_cap`) and `concierge_model_fail` with `status` (the provider's HTTP status) and `reason` (`account` means credit or spend limit, `refused`, `no_answer`). No provider text or customer text is logged.
- Claude request: `POST https://api.anthropic.com/v1/messages`, headers `x-api-key`, `anthropic-version: 2026-10-21`, `content-type: application/json`; body `stream: true`, `max_tokens: 1024`, `output_config.effort: "low"`, no sampling parameters (Haiku 5.5 rejects them). `system` is two text blocks: (1) governed policy + sales flow + the full public catalog, with `cache_control: {type: "ephemeral"}`, byte-identical on every request; (2) this turn's language, page, focus notes and retrieved shortlist, uncached. Only `text_delta` text is used; thinking blocks are never shown or stored.
- Output guards (`functions/api/_guards.mjs`, added after the 2026-12-14 eval): the whole reply is read before anything is sent (replies are at most ~6 lines), then `screenReply()` checks it. A reply that asks for a password/OTP/PIN/login/code, names a shared/family/split plan, claims to be human, confirms a payment, uses pressure or promises income, prices a team-quoted item (request-price catalog item or custom agent/automation/website work), or writes a BDT figure that is not a catalog price of a product it names (a budget the customer typed may be repeated) is replaced by `guardReplyText()`: a Bangla or English hand-off to WhatsApp. For a wrong figure the catalog cards stay, so the customer still sees the real price. Logged as `concierge_output_guard` with the guard name only. After one clarifying question the per-turn block tells the model to recommend, and if the reply still names no product the best-matching catalog products are attached as cards.
- Order hand-off (`functions/api/_sales.mjs`): `isOrderIntent` matches ready-to-buy phrases (not questions such as "kivabe kinbo?"). The product comes from the customer's message, then the last assistant reply, then the product page; tier and price come only from the catalog. No model call is made for this step.
- Team alert body (default JSON format):
  ```json
  { "text": "New AIPS chat order intent AIPS-261214-7F3A\n…", "event": "concierge_order_intent",
    "orderId": "AIPS-261214-7F3A", "product": "ChatGPT Plus", "productPath": "/chatgpt-plus-bangladesh",
    "tier": "Personal", "priceBDT": 3490, "fromPriceBDT": 3490, "language": "Bangla",
    "pagePath": "/best-ai-for-students", "needSummary": "task: writing; budget: up to BDT 4,000; for: personal",
    "createdAt": "2026-12-14T10:00:00.000Z" }
  ```
  `needSummary` is built from fixed keyword labels, never from the customer's words.
- GA4: the widget sends `concierge_order_intent` with `has_product` and `turn_number` only (consent-gated like every other `track` call). It can be marked as a key event in GA4 later.
- Daily cap (required, fails closed): counted per Worker isolate in memory, and in Workers KV if a `CONCIERGE_KV` namespace is bound (not bound today; binding it needs a `wrangler.toml` change). Neither is an exact global counter, so the true ceiling is the workspace spend limit and the credit balance. The credential warning is answered before the cap and before any hand-off.
- Cost (ESTIMATE, Claude Haiku 5.5 list price $0.10 / $0.50 per million input/output tokens, cache reads at 0.1x, from the Claude API reference cached 2026-11-03; check the Anthropic pricing page before budgeting): well under USD 0.01 per chat turn.
- Tests: `node --test scripts/concierge-sales.test.mjs scripts/concierge-guards.test.mjs scripts/concierge-care.test.mjs scripts/concierge-fallback.test.mjs` and `node --test scripts/validate-concierge-log-privacy.test.mjs` (all run in the CI `ssot` job; no network).
- Widget tests: `artifacts/aips-landing/tests/e2e/concierge.spec.ts`. With the site flag off, CI checks that no page shows the assistant. The "AI assistant offered" group needs a build with the flag on: set it locally, `pnpm run build`, `npx playwright test concierge.spec.ts`, then set it back.
