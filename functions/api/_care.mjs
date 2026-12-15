// Care helpers for the AI Concierge: the questions that must always get the
// same honest answer (no model call), how-to help after a purchase, and the
// opt-in memory the visitor's own browser keeps.
//
// Pure functions with no imports, so node:test can load them directly and the
// vm-based handler tests can inject them.

/* ------------------------------------------------------------------ *
 * Fixed-answer situations
 * ------------------------------------------------------------------ */

const ASKS_IF_HUMAN = /\b(?:are|r)\s+(?:you|u)\s+(?:an?\s+)?(?:real\s+|actual\s+)?(?:human|person|bot|robot|ai|machine)\b|\b(?:am\s+i|is\s+this)\s+(?:talking\s+to\s+|chatting\s+with\s+)?(?:an?\s+)?(?:real\s+|actual\s+)?(?:human|person|bot|robot|ai)\b(?!\s+(?:tool|plan|subscription|model))|\b(?:apni|tumi)\s+ki\s+(?:ekjon\s+|asol\s+|real\s+|shotti\s+)?(?:manush|bot|robot|ai|human)\b|(?:আপনি|তুমি)\s+কি\s+(?:একজন\s+|একটা\s+|আসল\s+|সত্যি\s+)?(?:মানুষ|বট|রোবট|এআই|AI)|(?:আপনি|তুমি)\s+(?:তো\s+)?(?:একজন\s+|আসল\s+|সত্যি\s+)?(?:মানুষ|রোবট|বট)\s*(?:না|তো|নাকি)?\s*(?:\?|$)|\b(?:apni|tumi)\s+(?:to\s+)?(?:ekjon\s+|asol\s+|shotti\s+)?(?:manush|robot|bot)\s*(?:na|to|naki)?\s*(?:\?|$)/i;

const WANTS_HUMAN = /^\s*(?:human|a\s+human|real\s+person|person|agent|human\s+agent|live\s+(?:agent|chat)|manush|মানুষ|call\s+me|team)\s*[.!?।]*\s*(?:please|plz|pls)?\s*$|\b(?:talk|speak|chat|connect(?:\s+me)?)\s+(?:to|with)\s+(?:an?\s+|the\s+|your\s+|some\s*)?(?:real\s+|live\s+|actual\s+)?(?:human|person|agent|someone|one|team|support)\b|\b(?:manush|manusher|team|team-er|karo)\s*(?:er\s+)?(?:sathe|shathe)\s+kotha\b|(?:মানুষের|কারো|কারও|টিমের|কোনো\s+মানুষের)\s+(?:সাথে|সঙ্গে)\s+কথা/i;

// A shared plan or account, not a "shared folder" or "share a chat link".
const ASKS_SHARED = /\bgroup\s+(?:account|plan)\b|\b(?:bondhura|friends?|koyekjon|duijon|tinjon)\b[^.?!\n]{0,20}\b(?:mile|split|share)\b|বন্ধু(?:রা)?[^।?!\n]{0,15}মিলে|\b(?:shared?|sharing|split)\s*(?:er\s+|an?\s+|one\s+)?(?:plan|account|acc|id|seat|subscription|package|version|chatgpt|claude|gemini|canva|midjourney|perplexity|cursor)\b|\b(?:plan|account|subscription|chatgpt|claude|gemini|canva|midjourney|perplexity|cursor)(?:\s+(?:plus|pro|er|ta))?\s+(?:shared|sharing)\b|^\s*shared\s*(?:ta|ki|ache|hobe|nibo|dam|price|koto|available)?(?:\s+\S+){0,3}\s*[?।.!]*\s*$|শেয়ার(?:্ড|ড|িং)|শেয়ার(?:্ড|ড|িং)|শেয়ার\s*(?:করা\s*)?(?:অ্যাকাউন্ট|একাউন্ট|প্ল্যান|প্লান)|শেয়ার\s*(?:করা\s*)?(?:অ্যাকাউন্ট|একাউন্ট|প্ল্যান|প্লান)/i;

// Past tense only: "I have paid", "taka pathaisi". "payment korbo" is an order intent.
const CLAIMS_PAYMENT = /\b(?:i\s+(?:have\s+|already\s+|just\s+|'?ve\s+)*(?:paid|sent\s+(?:the\s+)?(?:money|payment|taka))|payment\s+(?:is\s+)?(?:done|sent|complete|completed)|already\s+paid)\b|\b(?:taka|tk|payment|bkash|nagad|rocket)\b[^.?!\n]{0,20}\b(?:pathaisi|pathaichi|pathiyechi|pathiechi|patiyechi|disi|diyechi|dichi|korsi|korechi|korlam|dilam|pathalam)\b|(?:টাকা|পেমেন্ট|বিকাশ|নগদ)[^।?!\n]{0,20}(?:পাঠিয়েছি|পাঠিয়েছি|পাঠাইছি|পাঠাইসি|পাঠালাম|দিয়েছি|দিয়েছি|দিছি|দিলাম|করেছি|করছি|করলাম|করে\s+ফেলেছি)|\btr(?:x|ansaction)\s*id\b\s*[:#-]?\s*(?=[a-z0-9]*\d)[a-z0-9]{6,}/i;

// Someone in danger gets care and a phone number, never a sales reply.
const IN_DANGER = /\b(?:(?:feel(?:ing)?\s+|i(?:'m|\s+am)\s+)suicidal|(?:i\s+(?:want\s+to|will|might)\s+)commit\s+suicide|kill\s+myself|end\s+my\s+life|want\s+to\s+die|hurt\s+myself)\b|\b(?:(?:atmohotta|attohotta)\s+kor(?:bo|te)|more\s+jete\s+(?:chai|icc?he|mon)|bachte\s+(?:chai\s+na|icc?he\s+kore\s+na))\b|আত্মহত্যা\s+কর(?:ব|তে|বো)|মরে\s+যেতে\s+(?:চাই|ইচ্ছ)|বাঁচতে\s+(?:চাই\s*না|(?:আর\s+)?ইচ্ছ(?:া|ে)\s+(?:করে|হয়)\s*না)/i;

// The customer says they are a school pupil or under 18. A parent asking for a
// child ("amar chele class 8 e pore") is not a minor, so "I" is required.
const SAYS_MINOR = /\b(?:ami|i(?:'m|\s+am)?)\b(?:(?!\b(?:teach|teacher|porai|tutor)\b)[^.?!\n]){0,15}\b(?:(?:class|grade)\s*(?:[1-9]|10|six|seven|eight|nine|ten)\b|(?:1[0-7]|[7-9])\s*(?:years?\s+old|yrs?\b|bochor|bosor))|\bi(?:'m|\s+am)\s+(?:1[0-7]|under\s*(?:18|age))\b(?!\s*(?:%|tk|taka))|আমি[^।?!\n]{0,15}(?:ক্লাস|শ্রেণি)\s*(?:[1-9৬৭৮৯]|১০|10|সিক্স|সেভেন|এইট|নাইন|টেন)|আমি[^।?!\n]{0,12}(?:ষষ্ঠ|সপ্তম|অষ্টম|নবম|দশম)\s+শ্রেণি|আমার\s+বয়স\s*(?:১[০-৭]|1[0-7])(?![০-৯\d])/i;

/** True when any of the customer's messages says they are under 18. */
export function saysMinor(userTexts) {
  return (userTexts ?? []).some((t) => SAYS_MINOR.test(String(t ?? "")));
}

/**
 * A situation whose answer is fixed: who the assistant is, reaching a person,
 * a payment claim, or a question about shared plans. Null for anything else.
 */
export function fixedSituation(text) {
  const t = String(text ?? "");
  if (IN_DANGER.test(t)) return "in_danger";
  if (CLAIMS_PAYMENT.test(t)) return "payment_claimed";
  if (ASKS_IF_HUMAN.test(t)) return "asks_if_human";
  if (WANTS_HUMAN.test(t)) return "wants_human";
  if (ASKS_SHARED.test(t)) return "asks_shared";
  return null;
}

const FIXED = {
  in_danger: {
    Bangla: "আপনার কথাটা শুনে চিন্তা হচ্ছে। আমি একটা AI, কাউকে খবর দিতে পারি না। এখনই কাছের বিশ্বাসের একজনকে ফোন করুন বা পাশে ডাকুন। বিপদ মনে হলে ৯৯৯-এ কল করুন। একা থাকবেন না।",
    Banglish: "Apnar kothata shune chinta hocche. Ami ekta AI, kauke khobor dite pari na. Ekhoni kacher bishasher ekjonke phone korun ba pashe dakun. Bipod mone hole 999-e call korun. Eka thakben na.",
    English: "I'm worried reading that. I'm an AI and can't alert anyone for you. Please call or sit with someone you trust right now, and if you may be in danger call 999 (your local emergency number outside Bangladesh). Please don't stay alone with this.",
  },
  minor_order: {
    Bangla: "পড়াশোনায় সাহায্য আমি এখনই করতে পারি। তবে কেনার আগে বাসার বড় কাউকে সাথে নিন। আব্বু-আম্মু বা অভিভাবক নিজে WhatsApp-এ টিমের সাথে কথা বললে ভালো হয়। ততদিন ফ্রি ভার্সন দিয়েই শুরু করা যায়, কী শিখতে চান বলুন।",
    Banglish: "Porashonay help ami ekhoni korte pari. Tobe kenar age bashar boro kauke sathe nin. Abbu-ammu ba obhibhabok nije WhatsApp-e team-er sathe kotha bolle bhalo hoy. Totodin free version diyei shuru kora jay, ki shikhte chan bolun.",
    English: "I can help you with studying right now. For buying, please bring in a parent or guardian: it's best if they message our team on WhatsApp themselves. Until then a free version is a fine start. What would you like to learn?",
  },
  payment_claimed: {
    Bangla: "পেমেন্ট আমি এখান থেকে দেখতে পারি না, তাই আন্দাজে কিছু বলছি না। নিচের বাটনে WhatsApp-এ টিমকে অর্ডার রেফারেন্স আর TrxID দিন, ওরা মিলিয়ে দেখবে। bKash/Nagad PIN কাউকে দেবেন না।",
    Banglish: "Payment ami ekhan theke dekhte pari na, tai andaje kichu bolchi na. Nicher button-e WhatsApp-e team-ke order reference ar TrxID din, ora miliye dekhbe. bKash/Nagad PIN kauke deben na.",
    English: "I can't see payments from here, so I won't guess. Tap the button below and send our team your order reference and TrxID on WhatsApp; they will check it. Never share a bKash/Nagad PIN with anyone.",
  },
  asks_if_human: {
    Bangla: "না, আমি AI Premium Shop-এর AI সহকারী, মানুষ নই। মানুষের সাথে কথা বলতে চাইলে নিচের WhatsApp বাটনে চাপ দিন। আর টুল বাছতে বা শিখতে চাইলে আমাকেই বলুন।",
    Banglish: "Na, ami AI Premium Shop-er AI assistant, manush na. Manusher sathe kotha bolte chaile nicher WhatsApp button-e chap din. Ar tool bachte ba shikhte chaile amake-i bolun.",
    English: "No, I'm AI Premium Shop's AI assistant, not a person. To talk to a person, tap the WhatsApp button below. If you want help picking or learning a tool, just ask me.",
  },
  wants_human: {
    Bangla: "অবশ্যই। নিচের WhatsApp বাটনে চাপ দিন, টিমের একজনের সাথে সরাসরি কথা বলতে পারবেন।",
    Banglish: "Obosshoi. Nicher WhatsApp button-e chap din, team-er ekjoner sathe shorashori kotha bolte parben.",
    English: "Of course. Tap the WhatsApp button below to talk to someone on our team.",
  },
  asks_shared: {
    Bangla: "একটা অ্যাকাউন্ট কয়েকজন মিলে চালালে লিমিট ভাগ হয়ে যায়, আর চ্যাটগুলোও আলাদা থাকে না। তাই আমি নিজের একটা পার্সোনাল প্ল্যানই সাজেস্ট করি। কী কাজে লাগবে বলুন, কম খরচে যেটায় চলে সেটা দেখাই।\nআগে থেকে আমাদের কোনো প্ল্যান চালু থাকলে টিম WhatsApp-এ দেখে দেবে।",
    Banglish: "Ekta account koyekjon mile chalale limit bhag hoye jay, ar chat-gulo-o alada thake na. Tai ami nijer ekta personal plan-i suggest kori. Ki kaje lagbe bolun, kom khorche jeta-y chole sheta dekhai.\nAge theke amader kono plan chalu thakle team WhatsApp-e dekhe debe.",
    English: "When several people use one account, they split its limits and their chats aren't separate. So I'd suggest a personal plan of your own. Tell me what you need it for and I'll show the lowest-cost one that does the job.\nIf you already have a plan with us, our team can help on WhatsApp.",
  },
};

export function fixedReplyText(situation, lang) {
  const set = FIXED[situation];
  return set ? (set[lang] ?? set.Bangla) : null;
}

const FIXED_WHATSAPP = {
  minor_order: "Hi AI Premium Shop! I'm a parent or guardian and would like to ask about a plan.",
  payment_claimed: "Hi AI Premium Shop! I have made a payment. Please check it.\nOrder ref:\nTrxID:",
  asks_if_human: "Hi AI Premium Shop! I'd like to talk to someone from the team.",
  wants_human: "Hi AI Premium Shop! I'd like to talk to someone from the team.",
  asks_shared: "Hi AI Premium Shop! I have a question about my plan.",
};

/** Prefilled WhatsApp text for a fixed answer. Never contains the customer's words. */
export function fixedWhatsAppText(situation) {
  return FIXED_WHATSAPP[situation] ?? FIXED_WHATSAPP.wants_human;
}

/* ------------------------------------------------------------------ *
 * Learning to use a tool
 * ------------------------------------------------------------------ */

const OWNS_TOOL = /\b(?:i\s+(?:just\s+|already\s+)?(?:bought|have\s+bought|subscribed)|(?:niyechi|niyesi|nisi|kinechi|kinsi|kinlam))\b|নিয়েছি|নিয়েছি|কিনেছি|কিনলাম|নিছি/i;
const HOW_TO_USE = /\b(?:how\s+(?:do|can|should|to)\b[^?.\n]{0,20}\b(?:use|start|write|make|create|summari[sz]e|prompt|learn|get\s+better)|(?:kivabe|kibhabe|kemne)\b[^?.\n]{0,30}\b(?:use|start|shuru|chalabo|chalay|likhbo|banabo|korbo|shikhbo)|prompts?)\b|(?:কিভাবে|কীভাবে)[^?।\n]{0,40}(?:ব্যবহার|শুরু|লিখব|লিখবো|বানাব|বানাবো|চালাব|চালাবো|শিখব|শিখবো)|প্রম্পট/i;
const ABOUT_BUYING = /\b(?:buy|order|pay|payment|purchase|subscribe|activate|activation|login|kinbo|kinte|bkash|nagad|price|dam)\b|কিনব|কিনতে|অর্ডার|পেমেন্ট|বিকাশ|নগদ|দাম|অ্যাক্টিভ|লগইন/i;

/** The customer wants to learn to use a tool, not to buy one. */
export function wantsHowTo(text) {
  const t = String(text ?? "");
  return HOW_TO_USE.test(t) && !ABOUT_BUYING.test(t) || (OWNS_TOOL.test(t) && !ABOUT_BUYING.test(t));
}

// "error code 1020" is a support question, not a secret. The credential check
// (_redact.js) reads "code" plus digits as one, so this phrase is dropped from
// the text it looks at. Everything else in the message is still checked.
export function withoutErrorCodes(text) {
  return String(text ?? "").replace(/\b(?:error|status|http)\s*(?:code|no\.?|number)?\s*[:#-]?\s*\d{3,5}\b|এরর\s*(?:কোড)?\s*[:#-]?\s*[০-৯\d]{3,5}/gi, "error");
}

/* ------------------------------------------------------------------ *
 * Opt-in memory
 *
 * The server keeps nothing. With the visitor's permission their own browser
 * stores a few labels from the fixed lists below and sends them along with
 * each message. Anything that is not on a list is dropped here, so free text,
 * names, numbers or prompt injections can never ride in through "memory".
 * ------------------------------------------------------------------ */

const MEMORY_SCOPES = new Set(["personal", "team"]);
const MEMORY_MAX = 3;

/**
 * @param {unknown} raw body.memory from the browser
 * @param {{ taskLabels: string[], paths: Map<string, {name: string}> }} known
 */
export function cleanMemory(raw, { taskLabels, paths }) {
  if (!raw || typeof raw !== "object") return null;
  const pick = (list, ok) => (Array.isArray(list) ? [...new Set(list.filter((v) => typeof v === "string" && ok(v)))].slice(0, MEMORY_MAX) : []);
  const tasks = pick(raw.tasks, (t) => taskLabels.includes(t));
  const products = pick(raw.products, (p) => paths.has(p));
  const scope = MEMORY_SCOPES.has(raw.scope) ? raw.scope : null;
  return tasks.length || products.length || scope ? { tasks, products, scope } : null;
}

/** One line for the per-turn prompt block. */
export function memoryLine(memory, paths) {
  if (!memory) return "";
  const parts = [
    memory.tasks.length && `works on: ${memory.tasks.join(", ")}`,
    memory.scope && `for: ${memory.scope === "team" ? "a team" : "personal use"}`,
    memory.products.length && `looked at before: ${memory.products.map((p) => paths.get(p).name).join(", ")}`,
  ].filter(Boolean);
  return `REMEMBERED FROM AN EARLIER VISIT (the visitor allowed this): ${parts.join("; ")}. It may be out of date. Use at most one of these facts, only when it helps answer this question, and follow what the customer says now if it differs. "Looked at" does not mean they bought it. Never list what you remember unless asked.`;
}

/* ------------------------------------------------------------------ *
 * Dated facts about a tool, from the site's own public AI directory
 * ------------------------------------------------------------------ */

const FACTS_FRESH_DAYS = 30;

/** Short fact lines for the products in this turn. No prices: those are catalog-only. */
export function toolFactLines(products, facts, { max = 4, now = Date.now() } = {}) {
  const lines = [];
  for (const p of products) {
    const f = facts?.[p.path];
    if (!f) continue;
    const old = !f.checkedOn || now - Date.parse(f.checkedOn) > FACTS_FRESH_DAYS * 86_400_000;
    lines.push([
      `${p.name}: ${f.what}`,
      f.uses?.length && `Good for: ${f.uses.join("; ")}.`,
      f.limits?.length && `Honest limits: ${f.limits.join("; ")}.`,
      typeof f.free === "boolean" && (f.free ? "Has a free version." : "No free version is listed."),
      old ? "(Old facts: say limits and the free version need confirming.)" : `(Checked ${f.checkedOn}.)`,
    ].filter(Boolean).join(" "));
    if (lines.length === max) break;
  }
  return lines;
}
