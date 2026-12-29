// Sales helpers for the AI Concierge: order-intent detection, the order
// reference, the WhatsApp hand-off text, the team alert and the daily turn cap.
//
// Pure functions with no imports, so node:test can load them directly and the
// vm-based handler test can inject them. Everything here follows the same
// rules as concierge.js:
// - Prices come only from the governed public catalog passed in by the caller.
// - The bot never takes or confirms payment and never asks for a password,
//   OTP or PIN. Payment instructions and confirmation stay with the team on
//   WhatsApp.
// - Nothing the customer typed is copied into the team alert. The alert holds
//   a summary built from fixed keyword buckets, so a name or phone number in
//   the chat can never reach the webhook.

/* ------------------------------------------------------------------ *
 * Order intent
 * ------------------------------------------------------------------ */

// "I want to order now" in English, Bangla and Banglish, plus the widget's
// "অর্ডার করুন" chip. A question about how payment works ("bKash payment
// process কী?") is deliberately not an order intent.
const STRONG_ORDER = new RegExp(
  [
    "অর্ডার\\s*(?:করব|করবো|করুন|করতে\\s*চাই|দিব|দিবো|দেব|দেবো|কনফার্ম)",
    "\\border\\s*(?:korbo|korte\\s*chai|dibo|debo|dite\\s*chai|confirm|now|korun|koren)\\b",
    "\\b(?:i\\s*(?:want|would\\s*like|'d\\s*like)\\s*to|i'?m\\s*ready\\s*to|ready\\s*to|let'?s)\\s*(?:buy|order|purchase|pay)\\b",
    "\\b(?:buy|order|purchase)\\s*(?:it|this|now)\\b",
    "\\bpayment\\s*(?:korbo|dibo|debo|korte\\s*chai)\\b",
    "\\bpay\\s*(?:korbo|dibo|now)\\b",
    "পেমেন্ট\\s*(?:করব|করবো|দিব|দিবো|দেব|করতে\\s*চাই)",
  ].join("|"),
  "i",
);
// Bare "I'll take it" verbs. Also used in questions ("konta nibo?"), so they
// count only when the message is not a question.
const WEAK_ORDER = /\b(?:kinbo|kinte\s*chai|nibo|nebo|niye\s*nibo)\b|কিনব|কিনবো|কিনতে\s*চাই|নিব|নিবো|নেব|নেবো|নিতে\s*চাই/i;
const QUESTION = /[?？]|\b(?:kon|konta|ki|kivabe|kibhabe|kemne|koto|how|which|what|should)\b|কোন|কোনটা|কিভাবে|কীভাবে|কত|(?:^|\s)(?:কি|কী)(?=\s|$|[?？])/i;
const HOW = /\b(?:kivabe|kibhabe|kemne|how)\b|কিভাবে|কীভাবে/i;
const NEGATED = /(?:korbo|kinbo|nibo|nebo)\s*na\b|(?:করব|করবো|কিনব|কিনবো|নিব|নেব)\s*না|\bnot\s+(?:ready|going)\s+to\b|\bdon'?t\s+want\s+to\b/i;

/** True when the customer says they are ready to order. */
export function isOrderIntent(text) {
  if (typeof text !== "string" || !text.trim()) return false;
  // "order korbo na", "কিনব না", "not ready to buy" are not intents; "how do I
  // order?" is a question for the assistant, not an order.
  if (NEGATED.test(text) || HOW.test(text)) return false;
  if (STRONG_ORDER.test(text)) return true;
  return WEAK_ORDER.test(text) && !QUESTION.test(text);
}

/* ------------------------------------------------------------------ *
 * Order reference: AIPS-YYMMDD-XXXX (date in Asia/Dhaka)
 * ------------------------------------------------------------------ */

const DHAKA_OFFSET_MS = 6 * 60 * 60 * 1000;

/** Calendar day in Asia/Dhaka (UTC+6, no DST) as YYYY-MM-DD. */
export function dhakaDay(now = Date.now()) {
  return new Date(now + DHAKA_OFFSET_MS).toISOString().slice(0, 10);
}

/**
 * @param {() => string} uuid a randomUUID function
 * @param {number} now epoch ms
 */
export function newOrderId(uuid, now = Date.now()) {
  const ymd = dhakaDay(now).replace(/-/g, "").slice(2);
  const tail = String(uuid()).replace(/[^0-9a-z]/gi, "").slice(-4).toUpperCase().padStart(4, "0");
  return `AIPS-${ymd}-${tail}`;
}

/* ------------------------------------------------------------------ *
 * Which product and tier the customer means
 * ------------------------------------------------------------------ */

function findProductsIn(text, catalog) {
  if (typeof text !== "string" || !text) return [];
  const lower = text.toLowerCase();
  const hits = [];
  for (const p of catalog) {
    const byPath = text.indexOf(p.path);
    const byName = p.name.length >= 4 ? lower.indexOf(p.name.toLowerCase()) : -1;
    const at = byPath !== -1 ? byPath : byName;
    if (at !== -1) hits.push({ at, len: p.name.length, p });
  }
  // Earliest mention first; on a tie the longer (more specific) name wins.
  hits.sort((a, b) => a.at - b.at || b.len - a.len);
  return hits.map((h) => h.p);
}

/**
 * Resolves the product the customer wants to order. Order of evidence:
 * 1. a product named in the customer's own message,
 * 2. the first product in the most recent assistant reply,
 * 3. the product page the customer is reading.
 * Prices always come from the catalog record, never from chat text.
 */
export function resolveOrderChoice({ question, messages, pageProduct, catalog }) {
  let product = findProductsIn(question, catalog)[0] ?? null;
  if (!product) {
    const lastAssistant = [...(messages ?? [])].reverse().find((m) => m.role === "assistant");
    product = findProductsIn(lastAssistant?.content, catalog)[0] ?? null;
  }
  if (!product && pageProduct) product = pageProduct;
  if (!product) return { product: null, tier: null, priceBDT: null, fromPriceBDT: null };

  const priced = product.tiers.filter((t) => typeof t.priceBDT === "number" && Number.isFinite(t.priceBDT));
  const lowerQ = String(question ?? "").toLowerCase();
  let tier = priced.find((t) => t.tier && lowerQ.includes(String(t.tier).toLowerCase())) ?? null;
  if (!tier && priced.length === 1) tier = priced[0];
  const fromPriceBDT = priced.length ? Math.min(...priced.map((t) => t.priceBDT)) : null;
  return {
    product,
    tier: tier?.tier ?? null,
    priceBDT: tier?.priceBDT ?? null,
    fromPriceBDT,
  };
}

/* ------------------------------------------------------------------ *
 * PII-free need summary
 * ------------------------------------------------------------------ */

const NEED_BUCKETS = [
  ["writing", /writ|লেখ|likh|assignment|অ্যাসাইনমেন্ট|content|কন্টেন্ট|blog|copy/i],
  ["image/design", /image|ছবি|chobi|ইমেজ|design|ডিজাইন|logo|poster|thumbnail/i],
  ["video", /video|ভিডিও|ভিডিয়ো|reel|youtube|ইউটিউব|tiktok|টিকটক/i],
  ["coding", /code|coding|কোড|developer|ডেভেলপ|program|প্রোগ্রাম|app|website/i],
  ["voice/music", /voice|ভয়েস|কণ্ঠ|music|মিউজিক|গান|song|audio/i],
  ["research/study", /research|রিসার্চ|গবেষণা|study|পড়াশোনা|student|ছাত্র|thesis|থিসিস/i],
  ["business/workspace", /business|ব্যবসা|office|অফিস|workspace|presentation|প্রেজেন্টেশন|excel|marketing/i],
  ["chat assistant", /chatgpt|gemini|claude|assistant|chat|চ্যাট/i],
];

export const TASK_LABELS = NEED_BUCKETS.map(([label]) => label);

/** What the customer said they need, as fixed labels only. */
export function needFacts(userTexts) {
  const all = (userTexts ?? []).filter((t) => typeof t === "string").join(" \n ");
  const tasks = NEED_BUCKETS.filter(([, re]) => re.test(all)).map(([label]) => label).slice(0, 3);
  const team = /\b(team|staff|employees|company|office)\b|টিম|কোম্পানি|অফিস|স্টাফ/i.test(all);
  const personal = /\b(personal|private|nijer|amar\s*jonno)\b|নিজের|একার|পার্সোনাল/i.test(all);
  return { tasks, scope: team ? "team" : personal ? "personal" : null };
}

/**
 * A short summary of the customer's need built only from fixed labels and the
 * catalog/budget numbers the server already trusts. No customer text is
 * copied, so names, phone numbers or emails in the chat never reach the team
 * alert.
 */
export function needSummary(userTexts, { maxPrice = null } = {}) {
  const { tasks, scope } = needFacts(userTexts);
  const parts = [`task: ${tasks.length ? tasks.join(", ") : "not stated"}`];
  if (typeof maxPrice === "number" && Number.isFinite(maxPrice)) parts.push(`budget: up to BDT ${maxPrice.toLocaleString("en-US")}`);
  parts.push(`for: ${scope ?? "not stated"}`);
  return parts.join("; ");
}

/* ------------------------------------------------------------------ *
 * WhatsApp hand-off and team alert
 * ------------------------------------------------------------------ */

const fmtBDT = (n) => `BDT ${Number(n).toLocaleString("en-US")}`;

function priceLine(choice) {
  if (choice.priceBDT != null) return fmtBDT(choice.priceBDT);
  if (choice.fromPriceBDT != null) return `from ${fmtBDT(choice.fromPriceBDT)} (tier to confirm)`;
  return "to confirm";
}

// Every WhatsApp message the chat prepares is short and in Bangla, in the same words as the site's own order
// button (artifacts/aips-landing/src/lib/orderMessage.ts): the plan, the price seen, three questions before paying.
const taka = (n) => `৳${Number(n).toLocaleString("en-US")}`;
const HELLO = "হ্যালো AI Premium Shop,";

/** @param {{ name: string, price: number|null, from?: boolean, monthly?: boolean, personal?: boolean, orderId?: string }} o */
export function buyWhatsAppText({ name, price, from = false, monthly = true, personal = false, orderId = null }) {
  const seen = price != null ? ` সাইটে দাম দেখেছি ${taka(price)}${from ? " থেকে" : monthly ? "/মাস" : ""}।` : "";
  const access = personal ? "আমার নিজের account-এ চালু হবে কি না" : "কোন ধরনের access পাব";
  return [
    `${HELLO} আমি ${name} নিতে চাই।${seen}`,
    orderId && `অর্ডার রেফারেন্স: ${orderId}`,
    `টাকা দেওয়ার আগে জানাবেন: এখনকার দাম কত, ${access}, আর কখন চালু হবে।`,
  ].filter(Boolean).join("\n");
}

/** Two or three products from one answer: the customer has not chosen yet. */
export function compareWhatsAppText(cards) {
  const list = cards.map((c) => `${c.name}${c.fromPrice != null ? ` (${taka(c.fromPrice)}${c.tierCount > 1 ? " থেকে" : ""})` : ""}`).join(", ");
  return `${HELLO} আমি এগুলোর মধ্যে একটা নিতে চাই: ${list}।\nআমার কাজে কোনটা মানাবে, আর টাকা দেওয়ার আগে এখনকার দাম কত আর কখন চালু হবে, জানাবেন।`;
}

/** No product yet. `asked` is the customer's own question, already redacted by the caller. */
export function helpWhatsAppText(asked = "") {
  return `${HELLO} আমার AI subscription নিয়ে সাহায্য লাগবে।${asked ? `\nআমার প্রশ্ন: ${asked}` : ""}`;
}

/** Prefilled WhatsApp text for an order reference: plan, catalog price and the reference only. */
export function orderWhatsAppText(orderId, choice, name = choice.product?.name) {
  const { product } = choice;
  if (!product) return `${HELLO} আমি অর্ডার করতে চাই। কোনটা নেব, এখানে বলছি।\nঅর্ডার রেফারেন্স: ${orderId}`;
  return buyWhatsAppText({
    name,
    price: choice.priceBDT ?? choice.fromPriceBDT,
    from: choice.priceBDT == null,
    monthly: !product.tiers.some((t) => t.accessType === "service" || t.accessType === "bundle"),
    personal: product.tiers.every((t) => t.accessType === "personal"),
    orderId,
  });
}

/** What the chat shows when an order intent is created. No model call. */
export function orderReplyText(orderId, choice, lang) {
  const bn = lang === "Bangla" || lang === "Banglish";
  const item = choice.product ? `${choice.product.name}${choice.tier ? ` (${choice.tier})` : ""} — ${priceLine(choice)}` : null;
  if (bn) {
    return [
      `ঠিক আছে, আপনার অর্ডার রেফারেন্স: ${orderId}`,
      item ? `পছন্দ: ${item}` : "কোন প্রোডাক্ট নিতে চান, WhatsApp-এ জানিয়ে দিন।",
      "নিচের WhatsApp বাটনে চাপ দিন, মেসেজটা লেখাই আছে। প্ল্যান, দাম, কবে চালু হবে আর কীভাবে পেমেন্ট করবেন, টিম সেখানে জানাবে।",
      "সব মিলিয়ে দেখে তারপর পেমেন্ট করবেন। bKash/Nagad PIN বা OTP কাউকে দেবেন না।",
    ].join("\n");
  }
  return [
    `Great! Your order reference: ${orderId}`,
    item ? `Choice: ${item}` : "Tell us on WhatsApp which product you want.",
    "Tap the WhatsApp button below; the message is already written. Our team will tell you the plan, price, when it can start and how to pay.",
    "Pay only after the team confirms. Never share a bKash/Nagad PIN or OTP with anyone.",
  ].join("\n");
}

/**
 * Team alert payload. Contains the order reference, product, tier, catalog
 * price, language, page path and a keyword-only need summary. No customer
 * name, phone, email or chat text.
 */
export function alertPayload({ orderId, choice, language, pagePath, summary, createdAt }) {
  const product = choice.product?.name ?? null;
  const text = [
    `New AIPS chat order intent ${orderId}`,
    `Product: ${product ?? "not chosen yet"}${choice.tier ? ` / ${choice.tier}` : ""}`,
    `Catalog price: ${priceLine(choice)}`,
    `Language: ${language ?? "unknown"} · Page: ${pagePath ?? "unknown"}`,
    `Need: ${summary}`,
    "The customer opens WhatsApp with this reference. Confirm option, availability, ETA and payment there.",
  ].join("\n");
  return {
    text,
    event: "concierge_order_intent",
    orderId,
    product,
    productPath: choice.product?.path ?? null,
    tier: choice.tier,
    priceBDT: choice.priceBDT,
    fromPriceBDT: choice.fromPriceBDT,
    language: language ?? null,
    pagePath: pagePath ?? null,
    needSummary: summary,
    createdAt,
  };
}

/**
 * Body for TEAM_ALERT_WEBHOOK_URL.
 * - "json" (default): the full payload (it includes `text`).
 * - "slack": `{ text }` only, for a Slack incoming webhook.
 * - "telegram": `{ chat_id, text }` for https://api.telegram.org/bot<token>/sendMessage.
 */
export function alertBody(payload, env) {
  const format = String(env?.TEAM_ALERT_FORMAT ?? "json").trim().toLowerCase();
  if (format === "slack") return { text: payload.text };
  if (format === "telegram") return { chat_id: String(env?.TEAM_ALERT_TELEGRAM_CHAT_ID ?? ""), text: payload.text };
  return payload;
}

/** Posts the alert. Never throws; resolves to true on a 2xx answer. */
export async function sendTeamAlert(payload, env, fetchImpl) {
  const url = String(env?.TEAM_ALERT_WEBHOOK_URL ?? "").trim();
  if (!/^https:\/\//i.test(url)) return false;
  try {
    const r = await fetchImpl(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(alertBody(payload, env)),
      signal: AbortSignal.timeout(8_000),
    });
    return !!r?.ok;
  } catch {
    return false;
  }
}

/* ------------------------------------------------------------------ *
 * Daily turn cap
 * ------------------------------------------------------------------ */

/**
 * The owner's daily limit, or null when it is missing or not a whole number.
 * No limit set means the assistant stays off: it never spends without a budget.
 */
export function dailyCapOf(env) {
  const raw = String(env?.CONCIERGE_DAILY_TURN_CAP ?? "").trim();
  return /^\d{1,6}$/.test(raw) ? Number(raw) : null;
}

/**
 * Counts one model turn for today (Asia/Dhaka) and says whether the cap is
 * already used up. The count lives in this isolate's memory, and in the
 * optional Workers KV binding CONCIERGE_KV when one is bound, so the cap
 * holds across isolates as far as KV's eventual consistency allows.
 * Neither is an exact global counter; the hard spending ceiling is the
 * Anthropic credit balance (no payment method on file).
 *
 * With `peek` it only looks (used by the status check) and counts nothing.
 *
 * @returns {Promise<{ over: boolean, count: number, cap: number | null }>}
 */
export function createDailyCap() {
  const memory = new Map();
  return async function take(env, now = Date.now(), { peek = false } = {}) {
    const cap = dailyCapOf(env);
    if (cap === null) return { over: true, count: 0, cap };
    const day = dhakaDay(now);
    for (const k of memory.keys()) if (k !== day) memory.delete(k);
    let count = memory.get(day) ?? 0;

    const kv = env?.CONCIERGE_KV;
    const kvKey = `concierge-turns:${day}`;
    if (kv && typeof kv.get === "function") {
      try {
        const stored = Number.parseInt((await kv.get(kvKey)) ?? "0", 10);
        if (Number.isFinite(stored) && stored > count) count = stored;
      } catch {
        // KV is optional; the in-memory count still applies.
      }
    }

    if (count >= cap) return { over: true, count, cap };
    if (peek) return { over: false, count, cap };
    count += 1;
    memory.set(day, count);
    if (kv && typeof kv.put === "function") {
      try {
        await kv.put(kvKey, String(count), { expirationTtl: 2 * 24 * 60 * 60 });
      } catch {
        // Optional.
      }
    }
    return { over: false, count, cap };
  };
}
