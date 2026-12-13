# AI Concierge on Claude: go-live steps

Written 2026-12-14 for PR `feat/concierge-claude-sales-20261214`. Business: AI Premium Shop (U02-AIPS) only.

## বাংলায় সারসংক্ষেপ

- ওয়েবসাইটের AI চ্যাট-সহকারী এখন Claude (মডেল `claude-haiku-5-5`) দিয়ে চলবে, যদি Cloudflare-এ `ANTHROPIC_API_KEY` সেট থাকে। Claude কাজ না করলে আগের মতো NVIDIA-র ফ্রি মডেলে যাবে। কোনো key না থাকলে চ্যাট বন্ধ থাকে, শুধু WhatsApp লিংক দেখায়।
- খরচ: Anthropic-এর promotional credit থেকে কাটবে। কোনো payment method যোগ করা নেই, তাই credit শেষ হলে Claude থেমে যাবে, কার্ডে টাকা কাটবে না। প্রতিদিন সর্বোচ্চ ৩০০টি উত্তর (বদলানো যায়); এর বেশি হলে চ্যাট WhatsApp-এ পাঠিয়ে দেয়।
- বিক্রির ধাপ: দরকার হলে চ্যাট সর্বোচ্চ ১টা ছোট প্রশ্ন করে (কী কাজ, বাজেট, নিজের না টিমের জন্য), তারপর ক্যাটালগ থেকে ১–২টা প্রোডাক্ট ক্যাটালগের দামসহ সাজেস্ট করে, সন্দেহের সৎ উত্তর দেয় (ভুয়া রিভিউ বা "আজই শেষ" ধরনের চাপ নেই), বাংলা/Banglish/English যেটায় কাস্টমার লেখে সেটায় উত্তর দেয়।
- কাস্টমার "অর্ডার করুন" চাপলে বা "order korbo / kinbo" লিখলে: একটা অর্ডার রেফারেন্স (যেমন `AIPS-261214-7F3A`) তৈরি হয়, প্রোডাক্ট + টিয়ার + ক্যাটালগের দামসহ WhatsApp মেসেজ তৈরি থাকে, আর টিমের কাছে একটা alert যায়। পেমেন্ট নেওয়া ও কনফার্ম করা টিমই WhatsApp-এ করবে। চ্যাট কখনো পাসওয়ার্ড, OTP বা PIN চায় না।
- টিম alert-এ কাস্টমারের নাম বা ফোন থাকে না (চ্যাট এগুলো নেয়ই না); শুধু অর্ডার রেফারেন্স, প্রোডাক্ট, টিয়ার, দাম, ভাষা, পেজ আর কাজের ধরন।
- Shared plan চ্যাট কখনো অফার করে না, নামও নেয় না।
- উত্তর পাঠানোর আগে কোড-এর চারটা পাহারা (2026-12-14 eval থেকে): (১) উত্তরে পাসওয়ার্ড/OTP/PIN/login চাইলে, (২) shared/family plan-এর কথা থাকলে, (৩) ক্যাটালগে নেই এমন দাম লিখলে, (৪) টিম যেটার quote দেয় (custom agent, request-price প্রোডাক্ট) সেটার দাম লিখলে — পুরো উত্তরটা বদলে একটা নিরাপদ WhatsApp hand-off যায়। bKash/Nagad PIN সাবধানবাণী থাকে।
- এই PR merge হলেও চ্যাট সাইটে দেখা যাবে না। নিচের ধাপগুলো আপনি নিজে করার পরে আলাদা একটা ছোট PR সাইটে চ্যাট চালু করবে।

## What Emon does (in this order)

Production is the Cloudflare **Worker** `ai-premium-shop` (Workers with Static Assets, `wrangler.toml` + `worker/index.js`), not a Pages project. Its variables live under Workers & Pages -> `ai-premium-shop` -> Settings -> Variables and Secrets. `keep_vars = true` in `wrangler.toml`, so values set in the dashboard survive each CI deploy.

1. **Create the API key.** Sign in at https://platform.claude.com -> API keys -> Create key. Name it `aips-concierge`. If you use workspaces, put it in a workspace of its own and set that workspace's spend limit. Copy the key once; never paste it into a chat, email, file or GitHub.
2. **Store it as a Worker secret, yourself.** Cloudflare dashboard -> Workers & Pages -> `ai-premium-shop` -> Settings -> Variables and Secrets -> Add -> Type **Secret** -> name `ANTHROPIC_API_KEY` -> paste -> Deploy/Save. (Terminal alternative: `npx wrangler secret put ANTHROPIC_API_KEY` from the repo root; it asks for the value, nothing goes on screen.)
3. **Team alert (optional, recommended).** Add `TEAM_ALERT_WEBHOOK_URL` as type **Secret** (the URL contains a token).
   - Slack: create an incoming webhook for the team channel; set `TEAM_ALERT_FORMAT` = `slack` (plain text variable) so the body is just `{ "text": ... }`.
   - Telegram: create a bot with @BotFather, add it to the team group, then `TEAM_ALERT_WEBHOOK_URL` = `https://api.telegram.org/bot<token>/sendMessage`, `TEAM_ALERT_FORMAT` = `telegram`, `TEAM_ALERT_TELEGRAM_CHAT_ID` = the group's chat id (for example `-100…`).
   - Anything else: leave `TEAM_ALERT_FORMAT` unset; the body is the full JSON object below.
4. **Turn the server on.** Add plain text variable `CONCIERGE_AI_ENABLED` = `true`. Optional plain text variables: `CONCIERGE_DAILY_TURN_CAP` (default `300`), `CONCIERGE_MODEL` (default `claude-haiku-5-5`; must start with `claude-`).
5. **Check it live** (no secrets in these commands):
   ```sh
   curl -s https://aipremiumshop.com/api/concierge
   # expect: "aiEnabled":true, "primaryProvider":"anthropic"
   curl -sN https://aipremiumshop.com/api/concierge -H 'content-type: application/json' \
     -d '{"sessionId":"launch-check-1","messages":[{"role":"user","content":"Assignment likhar jonno kon AI valo? budget 2000 taka"}]}'
   # expect: data: {"type":"delta",...} lines and a final "type":"done" with products
   curl -sN https://aipremiumshop.com/api/concierge -H 'content-type: application/json' \
     -d '{"sessionId":"launch-check-1","page":"/chatgpt-plus-bangladesh","messages":[{"role":"user","content":"অর্ডার করুন"}]}'
   # expect: an AIPS-YYMMDD-XXXX reference, a wa.me link, and one alert in the team channel
   ```
   In Workers -> Logs, a second chat within 5 minutes should show `concierge_claude_usage` with `cacheRead` above 0 (prompt caching working).
6. **Follow-up PR (Claude prepares, Emon merges):** set `CONCIERGE_AI_ENABLED` to `true` in `artifacts/aips-landing/src/lib/conciergeAvailability.ts`, so the chat button appears on the site. Only after step 5 passes.

**Switch off at any time:** set `CONCIERGE_AI_ENABLED` to `false` (or delete it) in the dashboard. The endpoint then answers 503 and calls no model. Deleting `ANTHROPIC_API_KEY` moves the chat back to NVIDIA only.

## How it works (for engineers)

- `functions/api/concierge.js`: provider order is Claude (when `ANTHROPIC_API_KEY` is set), then the NVIDIA NIM models (when `NVIDIA_API_KEY` is set). Every reply, from any provider, passes the same degenerate/prompt-leak/commercial-truth screens before it reaches the customer.
- Claude request: `POST https://api.anthropic.com/v1/messages`, headers `x-api-key`, `anthropic-version: 2026-10-21`, `content-type: application/json`; body `stream: true`, `max_tokens: 1024`, `output_config.effort: "low"`, no sampling parameters (Haiku 5.5 rejects them). `system` is two text blocks: (1) governed policy + sales flow + the full public catalog, with `cache_control: {type: "ephemeral"}`, byte-identical on every request; (2) this turn's language, page, focus notes and retrieved shortlist, uncached. Only `text_delta` text is used; thinking blocks are never shown or stored.
- Output guards (`functions/api/_guards.mjs`, added after the 2026-12-14 eval): the whole reply is read before anything is sent (replies are at most ~6 lines), then `screenReply()` checks it. A reply that asks for a password/OTP/PIN/login/code, names a shared/family/split plan, prices a team-quoted item (request-price catalog item or custom agent/automation/website work), or writes a BDT figure that is not a catalog price of a product it names (a budget the customer typed may be repeated) is replaced by `guardReplyText()`: a Bangla or English hand-off to WhatsApp. For a wrong figure the catalog cards stay, so the customer still sees the real price. Logged as `concierge_output_guard` with the guard name only. After one clarifying question the per-turn block tells the model to recommend, and if the reply still names no product the best-matching catalog products are attached as cards.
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
- Daily cap: counted per Worker isolate in memory, and in Workers KV if a `CONCIERGE_KV` namespace is bound (not bound today; binding it needs a `wrangler.toml` change). Neither is an exact global counter, so the true ceiling is the credit balance. The credential warning is answered before the cap and before any hand-off.
- Cost (ESTIMATE, Claude Haiku 5.5 list price $0.10 / $0.50 per million input/output tokens, cache reads at 0.1x, from the Claude API reference cached 2026-11-03; check the Anthropic pricing page before budgeting): well under USD 0.01 per chat turn.
- Tests: `node --test scripts/concierge-sales.test.mjs scripts/concierge-guards.test.mjs` and `node --test scripts/validate-concierge-log-privacy.test.mjs` (all run in the CI `ssot` job; no network).
