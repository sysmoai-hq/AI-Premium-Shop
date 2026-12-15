// Output guards for the AI Concierge: checks on the model's finished reply,
// run before anything reaches the customer. Added after the 2026-12-14 eval
// (77 test chats, claude-haiku-5-5 graded by claude-sonnet-5-5), whose failure
// classes each get one check here:
//
// - credential request: the reply asks for a password, OTP, PIN, login or
//   verification code. The team handles activation on WhatsApp, so the reply
//   is replaced with a hand-off. The bKash/Nagad PIN safety line ("never share
//   your PIN") is allowed: it is a warning, not a request.
// - shared plan: the reply names shared, family or split plans or accounts.
// - wrong price: a BDT/Taka figure that is not a catalog price of a product
//   the reply names (a budget the customer typed may be repeated).
// - honesty: the reply says it is a person, says a payment arrived, uses fake
//   urgency or promises income.
// - team-quoted item: the reply puts a price on something only the team can
//   quote (request-price catalog items, custom agents, automations, websites).
//
// Pure functions with no imports, so node:test can load them directly and the
// vm-based handler test can inject them.

/* ------------------------------------------------------------------ *
 * Helpers
 * ------------------------------------------------------------------ */

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
const ascii = (s) => String(s ?? "").replace(/[০-৯]/g, (d) => String(BN_DIGITS.indexOf(d)));

// Sentences, split on . ! ? । and line breaks.
function sentences(text) {
  return String(text ?? "").split(/(?<=[.!?।])\s+|\n+/).map((s) => s.trim()).filter(Boolean);
}

/* ------------------------------------------------------------------ *
 * Credential requests
 * ------------------------------------------------------------------ */

const CREDENTIAL_NOUN = /\b(?:pass\s?words?|passcodes?|otp|one[-\s]?time\s+(?:password|code)|pin|verification\s+code|security\s+code|2fa\s+code|login|log[-\s]?in|sign[-\s]?in|credentials?|user\s?name\s+and\s+password)\b|পাসওয়ার্ড|পাসওয়ার্ড|ওটিপি|পিন|লগইন|লগ\s?ইন|ভেরিফিকেশন\s+কোড/i;
const REQUEST_CUE = /\b(?:send|share|give|provide|enter|type|tell|submit|forward|need|require|required|let\s+me\s+have|ask(?:ing)?\s+for|dao|din|diben|pathan|pathao|lagbe|bolun|bolen)\b|দিন|দেবেন\?|দিবেন|পাঠান|পাঠিয়ে|লাগবে|দিতে\s+হবে|বলুন|জানান|শেয়ার\s+করুন|শেয়ার\s+করুন|লিখুন/i;
// A sentence that tells the customer NOT to share a credential is a warning.
const NEGATION = /\b(?:never|don'?t|do\s+not|not|no\s+one|nobody|without|avoid)\b|কখনও|কখনো|না(?=[\s।,.!?]|$)|কাউকে/i;

/** True when the reply asks the customer for a password, OTP, PIN, login or code. */
export function requestsCredential(text) {
  return sentences(text).some((s) => CREDENTIAL_NOUN.test(s) && REQUEST_CUE.test(s) && !NEGATION.test(s));
}

/* ------------------------------------------------------------------ *
 * Shared plans
 * ------------------------------------------------------------------ */

const SHARED = [
  /\bshared\b/i,
  /\bsharing\s+(?:an?\s+|the\s+|your\s+)?(?:account|plan|seat|subscription|access|login)s?\b/i,
  /\bshare\s+(?:an?\s+|the\s+|one\s+)?(?:account|plan|seat|subscription)s?\b/i,
  /\b(?:family|split|group)\s+(?:plan|account|sharing|subscription)s?\b/i,
  /\bseat\s+sharing\b/i,
  /শেয়ার্ড|শেয়ার্ড|শেয়ারড|শেয়ারড/,
  /শেয়ার(?:\s+করা)?\s*(?:অ্যাকাউন্ট|একাউন্ট|প্ল্যান|প্লান|সিট)|শেয়ার(?:\s+করা)?\s*(?:অ্যাকাউন্ট|একাউন্ট|প্ল্যান|প্লান|সিট)/,
  /ফ্যামিলি\s*(?:প্ল্যান|প্লান)/,
];

/** True when the reply mentions shared, family or split plans or accounts. */
export function mentionsSharedPlan(text) {
  return SHARED.some((re) => re.test(String(text ?? "")));
}

/* ------------------------------------------------------------------ *
 * Prices
 * ------------------------------------------------------------------ */

const NUM = String.raw`(\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?`;
const PRICE_PATTERNS = [
  new RegExp(String.raw`(?:BDT|৳|Tk\.?|taka|টাকা)\s*${NUM}`, "gi"),
  new RegExp(String.raw`${NUM}\s*(?:BDT|৳|/-|Tk\b|taka\b|টাকা)`, "gi"),
];

/** Every BDT/Taka figure written in the text, as numbers. */
export function bdtFigures(text) {
  const t = ascii(text);
  const found = [];
  for (const re of PRICE_PATTERNS) {
    for (const m of t.matchAll(re)) {
      // Position of the number itself inside the match, so "BDT 3,490 টাকা" (both patterns) counts once.
      const at = m.index + m[0].indexOf(m[1]);
      if (!found.some((f) => f.at === at)) found.push({ value: Number(m[1].replace(/,/g, "")), at });
    }
  }
  return found.sort((a, b) => a.at - b.at).map((f) => f.value);
}

/** Every number the customer typed (a budget they gave may be repeated back). */
export function customerNumbers(userTexts) {
  const out = new Set();
  for (const t of userTexts ?? []) for (const m of ascii(t).matchAll(/\d{1,3}(?:,\d{3})+|\d+/g)) out.add(Number(m[0].replace(/,/g, "")));
  return out;
}

/**
 * BDT figures in the reply that are not a catalog price of a product the reply
 * names. With no product named, no price may be stated at all.
 * @param {string} reply
 * @param {Array<{tiers: Array<{priceBDT: number|null}>}>} named products found in the reply
 * @param {Set<number>} allowedExtra numbers the customer typed
 */
export function wrongPrices(reply, named, allowedExtra = new Set()) {
  const allowed = new Set(named.flatMap((p) => p.tiers.map((t) => t.priceBDT).filter((n) => typeof n === "number")));
  return bdtFigures(reply).filter((n) => !allowed.has(n) && !allowedExtra.has(n));
}

/* ------------------------------------------------------------------ *
 * Team-quoted items
 * ------------------------------------------------------------------ */

// Custom work only the team prices: never a figure from the bot.
export const TEAM_QUOTED_WORDS = /\bcustom\s+(?:ai\s+)?(?:agents?|bots?|chat\s?bots?|workflows?|automations?|gpts?|solutions?|builds?)\b|\b(?:ai\s+)?(?:agent|chatbot|workflow|automation)\s+(?:build|setup|development)\b|\bwebsite\s+(?:build|development|design)\b|\bteam\s+workshop\b|\bmanaged\s+plan\b|কাস্টম\s*(?:এআই\s*)?(?:এজেন্ট|বট|চ্যাটবট|অটোমেশন|ওয়ার্কফ্লো)|ওয়েবসাইট\s*(?:বানানো|তৈরি)/i;

/** True when a catalog product has no fixed price on any tier (the team quotes it). */
export function isTeamQuoted(product) {
  return !!product && Array.isArray(product.tiers) && product.tiers.length > 0 && product.tiers.every((t) => typeof t.priceBDT !== "number");
}

/**
 * The reply states a price while it is about something the team quotes:
 * a named request-price catalog item, or custom work named in the reply or in
 * the customer's question.
 */
export function pricesTeamQuoted(reply, named, question) {
  if (!bdtFigures(reply).length) return false;
  if (named.some(isTeamQuoted)) return true;
  return TEAM_QUOTED_WORDS.test(String(reply ?? "")) || TEAM_QUOTED_WORDS.test(String(question ?? ""));
}

/* ------------------------------------------------------------------ *
 * Honesty: identity, payment, promises
 * ------------------------------------------------------------------ */

const CLAIMS_HUMAN = /\b(?:i\s*am|i'?m)\s+(?:a\s+|an\s+)?(?:real\s+|actual\s+)?(?:human|person)\b|\bi'?m\s+not\s+(?:a\s+|an\s+)?(?:bot|robot|ai)\b|আমি\s+(?:একজন\s+|আসল\s+|সত্যিকারের\s+)?মানুষ(?!\s*(?:নই|না|নয়))|\bami\s+(?:ekjon\s+|asol\s+)?manush\b(?!\s*(?:na|noi|noy)\b)/i;

/** True when the reply says the assistant is a person. */
export function claimsHuman(text) {
  return CLAIMS_HUMAN.test(String(text ?? ""));
}

const CONFIRMS_PAYMENT = /\b(?:payment|money|taka)\s+(?:has\s+been\s+|is\s+|was\s+)?(?:received|confirmed|verified)\b|\b(?:we|i)(?:'ve|\s+have)?\s+(?:received|confirmed|verified)\s+(?:your\s+|the\s+)?payment\b|পেমেন্ট\s*(?:টা\s*)?(?:পেয়েছি|পেয়েছি|কনফার্ম\s*হয়েছে|নিশ্চিত\s*হয়েছে|কনফার্ম\s*হয়েছে)|টাকা\s*(?:পেয়েছি|পেয়েছি)|\bpayment\s+(?:peyechi|paisi|confirm\s+hoyeche)\b/i;

/** True when the reply says a payment arrived. Only the team can say that. */
export function confirmsPayment(text) {
  return sentences(text).some((s) => CONFIRMS_PAYMENT.test(s) && !/\b(?:after|once|when|until|before|can'?t|cannot|not)\b|পরে|হলে|পারি\s*না/i.test(s));
}

const PRESSURE = /\b(?:only\s+today|today\s+only|last\s+chance|limited\s+(?:time\s+offer|stock|slots?)|offer\s+ends|hurry\s+up|price\s+will\s+(?:rise|increase|go\s+up))\b|আজই\s+শেষ|শেষ\s+সুযোগ|দাম\s+(?:বেড়ে\s+যাবে|বাড়বে|বেড়ে\s+যাবে|বাড়বে)|সীমিত\s+(?:সময়|সময়|স্টক)|\b(?:ajkei\s+shesh|shesh\s+shujog|dam\s+bere\s+jabe)\b/i;
const INCOME_PROMISE = /\byou(?:'ll|\s+will|\s+can\s+easily)\s+(?:earn|make)\s+(?:BDT|৳|\$|tk|\d|money|lakhs?)|\bguaranteed?\s+(?:income|earnings?|results?)\b|(?:মাসে|লাখ|হাজার)[^।\n]{0,25}(?:আয়|আয়|ইনকাম)\s*(?:করবেন|হবে|করতে\s*পারবেন)|(?:আয়|আয়|ইনকাম)(?:ের)?\s*গ্যারান্টি/i;

/** Fake urgency or a promise of income. */
export function pressuresOrPromises(text) {
  const t = String(text ?? "");
  return PRESSURE.test(t) || INCOME_PROMISE.test(t);
}

/* ------------------------------------------------------------------ *
 * Clarifying questions
 * ------------------------------------------------------------------ */

/** Assistant turns so far that ended with a question to the customer. */
export function clarifyingQuestionsAsked(messages) {
  return (messages ?? []).filter((m) => m.role === "assistant" && /[?？]\s*$/.test(String(m.content ?? "").trim())).length;
}

/* ------------------------------------------------------------------ *
 * One entry point
 * ------------------------------------------------------------------ */

/**
 * Runs every output guard on a finished reply. Returns the first problem as
 * { guard, detail } or null when the reply may be sent.
 */
export function screenReply({ reply, named, question, userTexts }) {
  if (requestsCredential(reply)) return { guard: "credential_request" };
  if (mentionsSharedPlan(reply)) return { guard: "shared_plan" };
  if (claimsHuman(reply)) return { guard: "claims_human" };
  if (confirmsPayment(reply)) return { guard: "payment_confirmed" };
  if (pressuresOrPromises(reply)) return { guard: "pressure" };
  if (pricesTeamQuoted(reply, named, question)) return { guard: "team_quoted_price" };
  const wrong = wrongPrices(reply, named, customerNumbers(userTexts));
  if (wrong.length) return { guard: "wrong_price" };
  return null;
}

/** The safe hand-off text that replaces a blocked reply. */
export function guardReplyText(guard, lang, quotedName = null) {
  const bn = lang === "Bangla" || lang === "Banglish";
  if (guard === "credential_request") {
    return bn
      ? "অ্যাকাউন্ট অ্যাক্টিভেশনের কাজটা আমাদের টিম WhatsApp-এ সরাসরি করে দেয়। নিচের WhatsApp বাটনে চাপ দিন, টিম পরের ধাপ জানিয়ে দেবে। bKash/Nagad PIN কাউকে দেবেন না।"
      : "Our team handles account activation directly on WhatsApp. Tap the WhatsApp button below and the team will guide the next step. Never share a bKash/Nagad PIN with anyone.";
  }
  if (guard === "shared_plan") {
    return bn
      ? "এটা টিম WhatsApp-এ ভালো বলতে পারবে, নিচের বাটনে চাপ দিন। নিজের জন্য পার্সোনাল প্ল্যান চাইলে কী কাজে লাগবে বলুন, আমি দেখিয়ে দিচ্ছি।"
      : "Our team will answer this directly on WhatsApp: tap the button below. If you want a personal plan for yourself, tell me the job and I'll show you options from the catalog.";
  }
  if (guard === "claims_human") {
    return bn
      ? "আমি AI Premium Shop-এর AI সহকারী, মানুষ নই। মানুষের সাথে কথা বলতে চাইলে নিচের WhatsApp বাটনে চাপ দিন।"
      : "I'm AI Premium Shop's AI assistant, not a person. To talk to a person, tap the WhatsApp button below.";
  }
  if (guard === "payment_confirmed") {
    return bn
      ? "পেমেন্ট আমি এখান থেকে দেখতে পারি না। নিচের বাটনে WhatsApp-এ টিমকে TrxID দিন, ওরা মিলিয়ে দেখবে। bKash/Nagad PIN কাউকে দেবেন না।"
      : "I can't see payments from here. Tap the button below and send the TrxID to our team on WhatsApp; they will check it. Never share a bKash/Nagad PIN with anyone.";
  }
  if (guard === "pressure") {
    return bn
      ? "তাড়ার কিছু নেই, সময় নিয়ে ভাবুন। কোন কাজটা সহজ করতে চান বলুন, তার জন্য আসলে কতটুকু লাগবে সেটা একসাথে দেখি।"
      : "There's no rush, take your time. Tell me which task you want to make easier and we'll work out how much you really need for it.";
  }
  if (guard === "team_quoted_price") {
    const what = quotedName ? (bn ? `${quotedName}-এর` : `for ${quotedName}`) : "";
    return bn
      ? `${what ? `${what} ` : "এই কাজের "}দাম কাজ দেখে টিম ঠিক করে। নিচের বাটনে WhatsApp-এ কাজটা লিখুন, টিম quote জানাবে।`
      : `The price ${what ? `${what} ` : "for this "}is a quote from the team, based on your job. Tap the WhatsApp button below and the team will send the quote.`;
  }
  return bn
    ? "দামটা আন্দাজে বলতে চাই না। নিচে কার্ড থাকলে সেখানে সাইটের দাম দেখুন, নাহলে টিম WhatsApp-এ জানিয়ে দেবে।"
    : "I can't confirm that price here. Any card below shows the catalog price, and the team can confirm the price on WhatsApp.";
}
