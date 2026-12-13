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
      ? "এই প্রশ্নের উত্তর আমাদের টিম WhatsApp-এ সরাসরি দেবে, নিচের বাটনে চাপ দিন। নিজের জন্য personal plan চাইলে কাজটা বলুন, আমি catalog থেকে দেখিয়ে দিচ্ছি।"
      : "Our team will answer this directly on WhatsApp: tap the button below. If you want a personal plan for yourself, tell me the job and I'll show you options from the catalog.";
  }
  if (guard === "team_quoted_price") {
    const what = quotedName ? (bn ? `${quotedName}-এর` : `for ${quotedName}`) : "";
    return bn
      ? `${what ? `${what} ` : "এই কাজের "}দাম কাজের ধরন দেখে আমাদের টিম quote দেয়। নিচের WhatsApp বাটনে চাপ দিন, টিম quote জানাবে।`
      : `The price ${what ? `${what} ` : "for this "}is a quote from the team, based on your job. Tap the WhatsApp button below and the team will send the quote.`;
  }
  return bn
    ? "দামটা আমি এখানে নিশ্চিত করে বলতে পারছি না। নিচের কার্ডে catalog দাম দেখুন; exact দাম আমাদের টিম WhatsApp-এ confirm করবে।"
    : "I can't confirm that price here. The cards below show the catalog price; the team confirms the exact price on WhatsApp.";
}
