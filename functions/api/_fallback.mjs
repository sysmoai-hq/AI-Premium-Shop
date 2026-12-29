// Catalog answer for the AI Concierge: what the customer gets when no AI model
// can answer (provider refused, account limit, outage) or today's turn limit is
// used up. Before 2026-12-29 that customer saw only an error, and on 24 Dec a
// real visitor tried three times and left.
//
// Everything here is deterministic and free: the product, plan and price come
// from the governed public catalog the caller passes in, never from chat text.
// It promises no delivery time, no refund and no vendor status, never mentions
// shared plans, and states no price for an item only the team can quote.
//
// Pure functions with no imports, so node:test can load them directly and the
// vm-based handler tests can inject them.

/* ------------------------------------------------------------------ *
 * Reading the question
 * ------------------------------------------------------------------ */

// Bangla spellings and common typing slips, turned into the catalog's own words.
const SPELLINGS = [
  [/চ্যাট\s*জি\s*পি\s*টি|চ্যাটজিপিটি|\bchat\s+gpt|\bchat?gtp\b|\bchargpt\b|\bcgpt\b/g, "chatgpt"],
  [/\bgpt(?:[\s-]?\d[\d.]*o?)?\b/g, "chatgpt"],
  [/\bsonnet\b|\bopus\b(?!\s*clip)|\bclaude\s+(?:sonnet|opus|haiku)\b/g, "claude"],
  [/জেমিনাই|জেমিনি|জেমেনি|\bgemeni\b|\bgemni\b|\bjemini\b/g, "gemini"],
  [/ক্লড|ক্লদ|\bclaud\b|\bcloude\b|\bclude\b/g, "claude"],
  [/পারপ্লেক্সিটি|পার্প্লেক্সিটি|\bperplex(?:ity|city|ety)\b/g, "perplexity"],
  [/মিডজার্নি|মিডজার্নী|\bmid\s+journey\b|\bmidjourny\b/g, "midjourney"],
  [/ক্যানভা|কেনভা|\bcanvas?\s*pro\b/g, (m) => (/canva/.test(m) ? "canva pro" : "canva")],
  [/সুপার\s*গ্রক|\bsuper\s+grok\b|\bsupergrok\b/g, "grok"],
  [/গ্রক/g, "grok"],
  [/সুনো/g, "suno"],
  [/ইলেভেন\s*ল্যাবস?|\beleven\s+labs?\b|\belevenlab\b/g, "elevenlabs"],
  [/রানওয়ে/g, "runway"],
  [/ক্যাপকাট|কেপকাট|\bcap\s+cut\b/g, "capcut"],
  [/হেইজেন|হেজেন|\bhey\s+gen\b/g, "heygen"],
  [/কার্টেশিয়া|কার্টেসিয়া|\bcartesea\b/g, "cartesia"],
  [/কোপাইলট|কো-পাইলট|\bco-?\s?pilot\b/g, "copilot"],
  [/নোশন/g, "notion"],
  [/গ্রামারলি|\bgrammerly\b/g, "grammarly"],
  [/লিংকডইন|লিঙ্কডইন|\blinked\s+in\b/g, "linkedin"],
  [/ফটোশপ|\bphotoshop\b/g, "adobe creative cloud"],
  [/গুগল/g, "google"], [/মাইক্রোসফট/g, "microsoft"], [/অ্যাডোবি|এডোবি/g, "adobe"],
  [/প্লাস/g, "plus"], [/প্রো(?![ঀ-৿])/g, "pro"], [/ম্যাক্স/g, "max"], [/আল্ট্রা/g, "ultra"],
  [/বিজনেস/g, "business"], [/প্রিমিয়াম/g, "premium"], [/প্রিমিয়ার/g, "premier"], [/ক্রিয়েটর/g, "creator"], [/স্টার্টার/g, "starter"], [/গো(?![ঀ-৿])/g, "go"],
];

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";

/** Lower case, ASCII digits, Bangla brand names in the catalog's spelling. */
export function normalizeQuestion(text) {
  let t = ` ${String(text ?? "").normalize("NFC").toLowerCase()} `.replace(/[০-৯]/g, (d) => String(BN_DIGITS.indexOf(d)));
  for (const [re, to] of SPELLINGS) t = t.replace(re, to);
  return t.replace(/\s+/g, " ");
}

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
// A whole word, with the Banglish case endings people attach ("suno-r", "claude er", "chatgpter").
const hasWord = (t, word) => new RegExp(`(?<![a-z0-9])${escapeRe(word)}(?:-?(?:er|r|ta|te|ke))?(?![a-z0-9+])`).test(t);

// Brand names that are also everyday words: only the full product name counts.
const EVERYDAY = new Set(["plus", "brain", "make", "pitch", "captions", "simplified", "read", "you", "timeless", "polymer", "playground", "relay", "stack", "motion array", "opus", "loom", "bolt", "replit agent", "google", "microsoft", "adobe", "meta", "x premium", "aips", "poe", "frase", "zoom", "elements", "monica", "framer"]);
// Other names people use for a catalog product.
const ALSO = {
  "/gemini-advanced-bangladesh": ["gemini", "google ai"],
  "/product/google-ai-plus-bangladesh": ["gemini", "google ai"],
  "/product/google-ai-ultra-bangladesh": ["gemini", "google ai"],
  "/github-copilot-bangladesh": ["copilot"],
  "/product/microsoft-365-copilot-bangladesh": ["microsoft 365", "office 365", "ms office", "microsoft office"],
  "/product/adobe-creative-cloud-bangladesh": ["creative cloud"],
  "/adobe-firefly-bangladesh": ["firefly"],
  "/product/adobe-lightroom-bangladesh": ["lightroom"],
  "/product/linkedin-premium-career-bangladesh": ["linkedin", "linkedin premium"],
  "/product/linkedin-premium-business-bangladesh": ["linkedin", "linkedin premium"],
  "/product/make-pro-bangladesh": ["make.com", "integromat"],
  "/product/x-premium-bangladesh": ["x premium", "twitter premium"],
  "/services/ai-workspace-setup-training": ["ai training", "ai workspace setup"],
};
const FILLER = new Set(["ai", "the", "and", "service", "setup", "plan", "all", "plans"]);

const words = (s) => String(s ?? "").toLowerCase().split(/[^a-z0-9+.]+/).map((w) => w.replace(/^\.+|\.+$/g, "")).filter((w) => w && !FILLER.has(w));

function brandKeys(p) {
  const name = p.name.toLowerCase().replace(/\s*\([^)]*\)/g, "").trim();
  const brand = String(p.brand ?? "").toLowerCase().replace(/\s*\([^)]*\)/g, "").trim();
  const bare = brand.replace(/\.(?:ai|com|io|new|dev|app|fm)$/, "").replace(/\s+(?:ai|pro)$/, "").trim();
  const keys = new Set([name, ...(ALSO[p.path] ?? [])]);
  for (const k of [brand, bare]) if (k.length >= 3 && !EVERYDAY.has(k)) keys.add(k);
  return [...keys].filter((k) => k.length >= 3);
}

/**
 * Catalog products the text names, best match first (at most `max`). "chatgpt
 * plus" gives ChatGPT Plus alone; "chatgpt" gives the family, cheapest first.
 */
export function productsNamedIn(text, catalog, max = 3) {
  const t = normalizeQuestion(text);
  const hits = [];
  for (const p of catalog) {
    const key = brandKeys(p).filter((k) => hasWord(t, k)).sort((a, b) => b.length - a.length)[0];
    if (!key) continue;
    const keyWords = new Set(words(key));
    const plan = new Set([...words(p.name), ...p.tiers.flatMap((x) => (x.priceBDT != null ? words(x.tier) : []))].filter((w) => w !== "personal"));
    const own = words(p.name).filter((w) => !keyWords.has(w) && hasWord(t, w)).length;
    const tier = [...plan].filter((w) => !keyWords.has(w) && hasWord(t, w)).length;
    hits.push({ p, family: words(p.brand)[0] ?? words(p.name)[0], full: hasWord(t, p.name.toLowerCase()), score: own * 2 + tier, at: t.indexOf(key), from: fromPrice(p) });
  }
  if (!hits.length) return [];
  // Inside one brand keep only the best-matching plans; different brands ("claude naki chatgpt") all stay.
  const best = new Map();
  for (const h of hits) best.set(h.family, Math.max(best.get(h.family) ?? 0, h.full ? 100 : h.score));
  const kept = hits.filter((h) => (h.full ? 100 : h.score) === best.get(h.family));
  kept.sort((a, b) => (a.family === b.family ? 0 : a.at - b.at) || (a.from ?? Infinity) - (b.from ?? Infinity));
  const families = [...new Set(kept.map((h) => h.family))];
  if (families.length === 1) {
    const priced = kept.filter((h) => h.from != null);
    return (priced.length ? priced : kept).slice(0, max).map((h) => h.p);
  }
  return families.map((f) => kept.find((h) => h.family === f && h.from != null) ?? kept.find((h) => h.family === f)).slice(0, max).map((h) => h.p);
}

// Family plans are never offered in the chat (owner rule), even when a catalog row carries one.
const pricedTiers = (p) => p.tiers.filter((t) => typeof t.priceBDT === "number" && Number.isFinite(t.priceBDT) && !/family/i.test(t.tier ?? "")).sort((a, b) => a.priceBDT - b.priceBDT);
function fromPrice(p) {
  return pricedTiers(p)[0]?.priceBDT ?? null;
}

// Catalog price is for one seat.
const PER_SEAT = new Set(["/chatgpt-business-bangladesh"]);

const PLAN_WORD = /^(?:pro|plus|premium|standard|creator|business|starter|basic|core)$/i;
// "Claude Pro" lists its Pro plan as "Personal"; customers know it as "Pro".
function planLabel(p, tier) {
  const last = p.name.replace(/\s*\([^)]*\)\s*$/, "").trim().split(/\s+/).pop();
  const lastIsPlan = PLAN_WORD.test(last);
  const taken = p.tiers.some((t) => String(t.tier).toLowerCase() === last.toLowerCase());
  return tier.tier === "Personal" && lastIsPlan && !taken ? last : tier.tier;
}

/** The product without its default plan word: "Suno AI Pro" is "Suno AI", so another plan reads "Suno AI Premier". */
function baseName(p) {
  const name = p.name.replace(/\s*\([^)]*\)\s*$/, "").trim();
  for (const label of p.tiers.map((t) => planLabel(p, t)).sort((x, y) => String(y).length - String(x).length)) {
    if (label && name.toLowerCase().endsWith(` ${String(label).toLowerCase()}`)) return name.slice(0, -String(label).length - 1);
  }
  return name.replace(/\s+(\S+)$/, (end, last) => (PLAN_WORD.test(last) ? "" : end));
}

/** What to call one plan: "Claude Max", "ElevenLabs Creator", "Suno AI Pro". */
export function planName(p, tier) {
  if (!tier || p.tiers.length < 2) return p.name;
  const label = planLabel(p, tier);
  if (label === "Personal" || /^(?:all plans|personal)$/i.test(label)) return p.name;
  return ` ${p.name.toLowerCase()} `.includes(` ${String(label).toLowerCase()} `) ? p.name : `${baseName(p)} ${label}`;
}

/** The plan the customer names ("claude max"), or null. */
export function tierNamedIn(text, product) {
  const t = normalizeQuestion(text);
  return product.tiers
    .map((tier) => ({ tier, label: String(planLabel(product, tier) ?? "").toLowerCase() }))
    .filter((x) => x.label && !/^(?:personal|all plans|family)$/.test(x.label) && hasWord(t, x.label))
    .sort((a, b) => b.label.length - a.label.length)[0]?.tier ?? null;
}

const ASKS = {
  price: /\b(?:price|cost|rate|charge|how\s+much|koto|kot[oa]|dam|dame|daam|taka|tk)\b|দাম|কত|টাকা|খরচ|মূল্য/i,
  buy: /\b(?:buy|order|purchase|subscribe|get|kinbo|kinte|kena|nibo|nebo|nite|lagbe|chai)\b|কিন(?:ব|তে|বো)|কেনা|অর্ডার|নিব|নেব|নিতে|লাগবে|চাই/i,
  pay: /\b(?:pay|payment|bkash|nagad|rocket|upay|bank|card)\b|বিকাশ|নগদ|রকেট|উপায়|পেমেন্ট|ব্যাংক|কার্ড/i,
  terms: /\b(?:refund|warranty|replacement|delivery|how\s+long|legit|legal|official|authori[sz]ed|safe|genuine|asol|ferot|kotokkhon|koto\s+(?:somoy|din|khon))\b|রিফান্ড|ফেরত|ওয়ারেন্টি|ডেলিভারি|কতক্ষণ|কত\s*(?:সময়|দিন)|নিরাপদ|আসল|অফিসিয়াল|বৈধ/i,
  discount: /\b(?:discount|kom\s*(?:rakh\w*|hobe|koren)|koman|komiye|offer)\b|ডিসকাউন্ট|ছাড়|কম\s*(?:রাখ|হবে)|কমান|কমিয়ে|অফার/i,
};

// Work the team prices itself, and places where a provider does not offer its tool: a person answers those.
const CUSTOM_WORK = /\bcustom\s+(?:ai\s+)?(?:agents?|bots?|chat\s?bots?|gpts?|automations?|software|apps?)\b|\b(?:website|chat\s?bot|automation|software|app)\s+(?:ta\s+)?(?:banate|baniye|banabo|toiri|develop\w*|build)\b|\b(?:build|make|develop)\s+(?:me\s+)?(?:an?\s+)?(?:website|chat\s?bot|app|software)\b|(?:ওয়েবসাইট|চ্যাটবট|সফটওয়্যার|অ্যাপ|অটোমেশন)\s*(?:টা\s*)?(?:বানা|তৈরি|বানিয়ে)/;
const REGION = /\b(?:china|vpn)\b|চীন|চায়না|ভিপিএন/;

// A job, when no product is named: two known tools for it, checked against the catalog.
const JOBS = [
  ["music", /\b(?:music|song|gaan|gan)\b|গান|মিউজিক/i, ["/suno-ai-bangladesh", "/udio-bangladesh"], ["গানের জন্য", "ganer jonno", "For music"]],
  ["voice", /\b(?:voice|voiceover|kontho)\b|ভয়েস|কণ্ঠ/i, ["/elevenlabs-bangladesh", "/product/cartesia-bangladesh"], ["ভয়েসের জন্য", "voice-er jonno", "For voice"]],
  ["video", /\b(?:video|reels?|youtube|tiktok)\b|ভিডিও|ভিডিয়ো|ইউটিউব|টিকটক|রিল/i, ["/capcut-pro-bangladesh", "/runway-bangladesh"], ["ভিডিওর জন্য", "video-r jonno", "For video"]],
  ["image", /\b(?:images?|photos?|pictures?|chobi|logo|design|poster|thumbnail)\b|ছবি|ইমেজ|ডিজাইন|লোগো|পোস্টার/i, ["/midjourney-bangladesh", "/leonardo-ai-bangladesh"], ["ছবির জন্য", "chobir jonno", "For images"]],
  ["code", /\b(?:cod(?:e|ing)|program(?:ming)?|developer|website|app)\b|কোড|প্রোগ্রাম|ডেভেলপ|ওয়েবসাইট/i, ["/github-copilot-bangladesh", "/claude-pro-bangladesh"], ["কোডিংয়ের জন্য", "coding-er jonno", "For coding"]],
  ["research", /\b(?:research|thesis|gobeshona)\b|রিসার্চ|গবেষণা|থিসিস/i, ["/perplexity-pro-bangladesh", "/chatgpt-go-bangladesh"], ["রিসার্চের জন্য", "research-er jonno", "For research"]],
  ["study", /\b(?:stud(?:y|ies|ent)|assignment|porashona|porasona)\b|পড়াশোনা|পড়ালেখা|ছাত্র|শিক্ষার্থী|অ্যাসাইনমেন্ট/i, ["/chatgpt-go-bangladesh", "/product/google-ai-plus-bangladesh"], ["পড়াশোনার জন্য", "porashonar jonno", "For studying"]],
  ["writing", /\b(?:writ(?:e|ing)|content|blog|lekha|lekhalekhi|likh\w*)\b|লেখা|লিখ|কন্টেন্ট|ব্লগ/i, ["/chatgpt-go-bangladesh", "/claude-pro-bangladesh"], ["লেখালেখির জন্য", "lekhar jonno", "For writing"]],
];

/* ------------------------------------------------------------------ *
 * Writing the answer
 * ------------------------------------------------------------------ */

const bdt = (n) => `৳${Number(n).toLocaleString("en-US")}`;
const isMonthly = (p) => !p.tiers.some((t) => t.accessType === "service" || t.accessType === "bundle");
const pick = (lang, bn, banglish, en) => (lang === "English" ? en : lang === "Banglish" ? banglish : bn);

/** "Cartesia: মাসে Pro ৳1,290, Startup ৳8,390, Scale ৳50,990।" The live catalog price of one product. */
function priceLine(p, lang, question) {
  const tiers = pricedTiers(p);
  const monthly = isMonthly(p);
  const seat = PER_SEAT.has(p.path) ? pick(lang, "প্রতি জন ", "proti jon ", " per person") : "";
  const line = (name, prices) => pick(lang, `${name}: ${seat}${monthly ? "মাসে " : ""}${prices}।`, `${name}: ${seat}${monthly ? "mashe " : ""}${prices}.`, `${name}: ${prices}${seat}${monthly ? " a month" : ""}.`);
  const byTeam = (name) => pick(lang, `${name}: দাম টিম WhatsApp-এ জানিয়ে দেবে।`, `${name}: dam team WhatsApp-e janiye debe.`, `${name}: our team gives the price on WhatsApp.`);
  if (!tiers.length) return byTeam(p.name);
  const asked = tierNamedIn(question, p);
  if (asked) {
    const name = planName(p, asked);
    return asked.priceBDT == null ? byTeam(name) : line(name, bdt(asked.priceBDT));
  }
  if (tiers.length === 1) return line(p.name, bdt(tiers[0].priceBDT));
  return line(baseName(p), tiers.slice(0, 3).map((t) => `${planLabel(p, t)} ${bdt(t.priceBDT)}`).join(", "));
}

function steps(lang, payment, personal) {
  const own = personal ? pick(lang, "আপনার নিজের account-এ চালু হবে কি না, ", "apnar nijer account-e chalu hobe ki na, ", "whether it starts on your own account, ") : "";
  return pick(
    lang,
    `নিতে চাইলে:\n১. নিচের WhatsApp বাটনে চাপ দিন, মেসেজ লেখাই আছে।\n২. এখনকার দাম, ${own}আর কখন চালু হবে, টিম আগে জানাবে।\n৩. সব জেনে তারপর টাকা দিন: ${payment}।`,
    `Nite chaile:\n1. Nicher WhatsApp button-e chap din, message lekhai ache.\n2. Ekhonkar dam, ${own}ar kokhon chalu hobe, team age janabe.\n3. Shob jene tarpor taka din: ${payment}.`,
    `To get it:\n1. Tap the WhatsApp button below; the message is already written.\n2. Our team first tells you the current price, ${own}and when it can start.\n3. Pay only after that: ${payment}.`,
  );
}

const NOTES = {
  open: ["এই প্রশ্নের পুরো উত্তর এখন দিতে পারছি না, টিম WhatsApp-এ বলে দেবে। দাম আর নেওয়ার নিয়ম এখানে:", "Ei proshner puro uttor ekhon dite parchi na, team WhatsApp-e bole debe. Dam ar neyar niyom ekhane:", "I can't answer this fully right now; our team will on WhatsApp. Here are the price and how to get it:"],
  terms: ["চালু হওয়ার সময় আর অন্য শর্ত অর্ডার অনুযায়ী আলাদা হয়, তাই টাকা দেওয়ার আগে টিমের কাছ থেকে WhatsApp-এ লিখিত জেনে নিন।", "Chalu howar somoy ar onno shorto order onujayi alada hoy, tai taka deyar age team-er kach theke WhatsApp-e likhito jene nin.", "Start time and other terms depend on the order, so get them in writing from our team on WhatsApp before you pay."],
  discount: ["দাম কমানোর কথা আমি দিতে পারি না, এটা নিয়ে টিমের সাথে WhatsApp-এ কথা বলুন।", "Dam komanor kotha ami dite pari na, eta niye team-er sathe WhatsApp-e kotha bolun.", "I can't promise a lower price; please talk to our team about it on WhatsApp."],
  missing: ["এই নামে কোনো প্ল্যান আমাদের তালিকায় পাইনি। টিম WhatsApp-এ দেখে জানাবে, অথবা কোন কাজে লাগবে লিখুন, দাম দেখিয়ে দিচ্ছি।", "Ei naame kono plan amader talikay paini. Team WhatsApp-e dekhe janabe, othoba kon kaje lagbe likhun, dam dekhiye dicchi.", "I couldn't find a plan with that name on our list. Our team can check on WhatsApp, or tell me the job and I'll show you prices."],
  hello: ["কোন টুল নিতে চান বা কী কাজে লাগবে লিখুন, এখনকার দাম দেখিয়ে দিচ্ছি। সব দাম: /pricing\nটিমের সাথে সরাসরি কথা বলতে নিচের WhatsApp বাটনে চাপ দিন।", "Kon tool nite chan ba ki kaje lagbe likhun, ekhonkar dam dekhiye dicchi. Shob dam: /pricing\nTeam-er sathe shorashori kotha bolte nicher WhatsApp button-e chap din.", "Tell me which tool you want or what you need it for and I'll show you the current price. All prices: /pricing\nTo talk to our team directly, tap the WhatsApp button below."],
  howto: ["ধাপে ধাপে দেখানোটা এখন পারছি না, একটু পরে আবার লিখুন। তাড়া থাকলে নিচের WhatsApp বাটনে টিমকে জিজ্ঞেস করুন।", "Dhape dhape dekhanota ekhon parchi na, ektu pore abar likhun. Tara thakle nicher WhatsApp button-e team-ke jiggesh korun.", "I can't walk you through it right now; please try again a little later. If it's urgent, ask our team with the WhatsApp button below."],
  longer: ["এটা এক মাসের দাম। বেশি সময়ের প্ল্যান আছে কি না, টিম WhatsApp-এ জানাবে।", "Eta ek masher dam. Beshi somoyer plan ache ki na, team WhatsApp-e janabe.", "That is the price for one month. Our team can tell you on WhatsApp whether a longer plan is available."],
  people: ["কয়েকজনের জন্য মোট কত পড়বে, টিম WhatsApp-এ হিসাব করে জানাবে।", "Koyekjoner jonno mot koto porbe, team WhatsApp-e hishab kore janabe.", "For several people, our team will work out the total on WhatsApp."],
  custom: ["এই কাজের দাম কাজ বুঝে টিম ঠিক করে দেয়, নিচের WhatsApp বাটনে লিখুন। তৈরি প্যাকেজ আর দাম এখানে: /services", "Ei kajer dam kaj bujhe team thik kore dey, nicher WhatsApp button-e likhun. Toiri package ar dam ekhane: /services", "Our team prices this after hearing what you need; message us with the WhatsApp button below. Ready packages and prices: /services"],
  team: ["এটা টিম WhatsApp-এ ভালো বলতে পারবে, নিচের বাটনে চাপ দিন।", "Eta team WhatsApp-e bhalo bolte parbe, nicher button-e chap din.", "Our team can answer this best on WhatsApp: tap the button below."],
  over: ["আপনার বাজেটের মধ্যে এটা পড়ছে না। হালকা কাজ হলে আগে ফ্রি ভার্সন দিয়ে শুরু করতে পারেন।", "Apnar budget-er moddhe eta porche na. Halka kaj hole age free version diye shuru korte paren.", "This is above your budget. For light use you can start with a free version first."],
};
const note = (key, lang) => pick(lang, ...NOTES[key]);

/**
 * The answer sent when no model can write one.
 *
 * @param {object} q
 * @param {string} q.question the customer's message
 * @param {Array<{role: string, content: string}>} [q.history] earlier messages
 * @param {object|null} [q.pageProduct] the product page the customer is reading
 * @param {string|null} q.lang "Bangla" | "Banglish" | "English" | null
 * @param {number|null} [q.budget] a budget the customer stated
 * @param {boolean} [q.howTo] they want to learn a tool, not buy one
 * @param {Array} q.catalog governed public catalog
 * @param {string[]} q.paymentMethods approved payment methods
 * @returns {{ kind: string, text: string, products: Array, tier: object|null }}
 */
export function catalogAnswer({ question, history = [], pageProduct = null, lang, budget = null, howTo = false, catalog, paymentMethods }) {
  const t = normalizeQuestion(question);
  const payment = paymentMethods.join(", ");
  const asks = (k) => ASKS[k].test(t);
  if (REGION.test(t)) return { kind: "team", text: note("team", lang), products: [], tier: null };
  if (CUSTOM_WORK.test(t)) return { kind: "custom", text: note("custom", lang), products: [], tier: null };
  if (howTo) return { kind: "howto", text: note("howto", lang), products: [], tier: null };

  let products = productsNamedIn(question, catalog);
  const job = products.length ? null : JOBS.find(([, re]) => re.test(t));
  // "eta koto?": the product talked about last, then the page they are on.
  if (!products.length && !job) {
    for (const m of [...history].reverse()) {
      products = productsNamedIn(m.content, catalog, 1);
      if (products.length) break;
    }
    if (!products.length && pageProduct) products = [pageProduct];
    // They typed the name of something that is not on the list: never swap in another product.
    if (products.length && namesSomethingElse(t)) products = [];
  }

  let lead = null;
  let kind = "product";
  if (job) {
    const [, , paths, label] = job;
    const known = paths.map((p) => catalog.find((c) => c.path === p)).filter((p) => p && fromPrice(p) != null);
    const inBudget = budget == null ? known : known.filter((p) => fromPrice(p) <= budget);
    products = (inBudget.length ? inBudget : known.sort((a, b) => fromPrice(a) - fromPrice(b)).slice(0, 1)).slice(0, 2);
    kind = "job";
    lead = products.length ? pick(lang, `${label[0]} আমাদের তালিকায় আছে:`, `${label[1]} amader talikay ache:`, `${label[2]}, we have:`) : null;
  }

  if (!products.length) {
    if (asks("pay")) return { kind: "payment", text: `${pick(lang, `টাকা দেওয়া যায়: ${payment}।`, `Taka deya jay: ${payment}.`, `You can pay with: ${payment}.`)}\n${note("hello", lang)}`, products: [], tier: null };
    if (asks("terms")) return { kind: "terms", text: note("terms", lang), products: [], tier: null };
    if (asks("discount")) return { kind: "discount", text: note("discount", lang), products: [], tier: null };
    if (namesSomethingElse(t) && (asks("price") || asks("buy"))) return { kind: "missing", text: note("missing", lang), products: [], tier: null };
    return { kind: "hello", text: note("hello", lang), products: [], tier: null };
  }

  const lines = [];
  if (kind === "product" && !["price", "buy", "pay", "terms", "discount"].some(asks) && !isBareName(t, products)) lines.push(note("open", lang));
  if (lead) lines.push(lead);
  for (const p of products) lines.push(priceLine(p, lang, question));
  if (budget != null && products.every((p) => (fromPrice(p) ?? 0) > budget)) lines.push(note("over", lang));
  if (/\b(?:years?|yearly|annual|bochor\w*|lifetime|[36]\s*(?:months?|mash\w*))\b|বছর|লাইফটাইম|[36]\s*মাস/.test(t)) lines.push(note("longer", lang));
  if (/\b(?:team|office|staff|employees|company|\d+\s*(?:jon|people|persons|users))\b|টিম|অফিস|স্টাফ|কোম্পানি|জনের/.test(t)) lines.push(note("people", lang));
  if (asks("terms")) lines.push(note("terms", lang));
  if (asks("discount")) lines.push(note("discount", lang));
  const personal = products.every((p) => p.tiers.every((x) => x.accessType === "personal"));
  return {
    kind,
    text: `${lines.join("\n")}\n\n${steps(lang, payment, personal)}`,
    products,
    tier: products.length === 1 ? tierNamedIn(question, products[0]) : null,
  };
}

// "Claude Pro", "chatgpt plus?" and nothing else: they want to know about buying it.
function isBareName(t, products) {
  const known = new Set(products.flatMap((p) => [...words(p.name), ...words(p.brand), ...(ALSO[p.path] ?? []).flatMap(words)]));
  return t.split(/[^a-z0-9ঀ-৿+.]+/).filter(Boolean).every((w) => known.has(w));
}

// "cursor er dam koto", "price of cursor", "কার্সরের দাম": a name right next to a price or buying word that is
// nothing we sell. Only that position counts, so ordinary words elsewhere in the message never look like a product.
const BUY_WORDS = "dam|dame|daam|price|cost|koto|kinbo|kinte|nibo|nebo|nite|lagbe|subscription|package|account";
const NOT_A_NAME = new Set("a about ache ai all every akta amar and any apnader apnar assistant bangla bangladesh bd list sub best bhai bkash business buy chai cheap card current ekhon ekhonkar ekta ei er eta eitar etar for full get good hello help hi i image in is it its jonno kemon ki kom kon konta later less licence license long lowest mash mase me month monthly more much my nagad new nijer now o of offer official on one or order our package paid pay payment personal plan plans please premium pro plus go max ultra price prices r rate seta setar shob some something subscription subscriptions t ta taka team that the them these this time tk to tool tools total tumi up upay using version video voice want writing music code coding what year yearly you your apu vai".split(" "));
const BN_NOT_A_NAME = /^(?:এ|এই|এটা|এটি|এইটা|ওটা|সেটা|এগুলো|আপনাদে|তা|কত|প্ল্যান|প্যাকেজ|সাবস্ক্রিপশন|মাসে|মাস|বছরে|বছর|টুল|কোন|কোনটা|সব|সবগুলো|ভিডিও|ছবি|গান|কোডিংয়ে|কোডিং)$/;
function namesSomethingElse(t) {
  const names = [];
  for (const m of t.matchAll(new RegExp(`([a-z][a-z0-9.]*)(?:-?(?:er|r))?(?:\\s+(?:ai|pro|plus|max|er|r|ta|plan))*\\s+(?:${BUY_WORDS})(?![a-z])`, "g"))) names.push(m[1]);
  for (const m of t.matchAll(/(?<![a-z])(?:price of|cost of|buy|get|order|purchase|how much (?:is|for))\s+(?:a\s+|an\s+|the\s+)?([a-z][a-z0-9.]*)/g)) names.push(m[1]);
  if (names.some((w) => w.length >= 3 && !NOT_A_NAME.has(w))) return true;
  const bn = t.match(/([ঀ-৿]+?)(?:য়ের|ের|র|\s*-?\s*এর)?\s+(?:প্রো\s+|প্লাস\s+)?(?:দাম|মূল্য)/);
  return !!bn && !BN_NOT_A_NAME.test(bn[1]);
}
