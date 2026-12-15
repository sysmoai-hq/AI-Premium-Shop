/**
 * Opt-in memory for the AI assistant.
 *
 * Kept only in the visitor's own browser, only after they tap "মনে রাখুন", and
 * only as labels from fixed lists: what kind of work, personal or team, and up
 * to three product pages the assistant showed. No name, number, budget or chat
 * text. It expires 90 days after the last update. The server stores none of it
 * and drops any label it does not know (functions/api/_care.mjs, cleanMemory).
 */
const KEY = "aips.concierge.memory";
const DAYS = 90;
const MAX = 3;

export type Facts = { tasks: string[]; scope: "personal" | "team" | null; products: string[] };
type Stored = { choice: "yes" | "no"; savedAt: number; facts: Facts };

export const EMPTY_FACTS: Facts = { tasks: [], scope: null, products: [] };

export const TASK_LABEL_BN: Record<string, string> = {
  writing: "লেখালেখি",
  "image/design": "ছবি ও ডিজাইন",
  video: "ভিডিও",
  coding: "কোডিং",
  "voice/music": "ভয়েস ও মিউজিক",
  "research/study": "পড়াশোনা ও রিসার্চ",
  "business/workspace": "ব্যবসা ও অফিস",
  "chat assistant": "AI চ্যাট",
};

const strings = (v: unknown) => (Array.isArray(v) ? v.filter((s): s is string => typeof s === "string") : []);

/** Newest first, no repeats, at most three. */
const newest = (fresh: string[], old: string[]) => [...new Set([...fresh, ...old])].slice(0, MAX);

export function readMemory(): Stored | null {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (!raw || (raw.choice !== "yes" && raw.choice !== "no")) return null;
    if (!(Date.now() - raw.savedAt < DAYS * 86_400_000)) {
      localStorage.removeItem(KEY);
      return null;
    }
    const f = raw.facts ?? {};
    const scope = f.scope === "team" || f.scope === "personal" ? f.scope : null;
    return { choice: raw.choice, savedAt: raw.savedAt, facts: { tasks: strings(f.tasks), scope, products: strings(f.products) } };
  } catch {
    return null;
  }
}

/** Returns false when the browser refuses storage, so the chat never claims to remember. */
export function writeMemory(choice: "yes" | "no", facts: Facts = EMPTY_FACTS): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify({ choice, savedAt: Date.now(), facts: choice === "yes" ? facts : EMPTY_FACTS }));
    return true;
  } catch {
    return false;
  }
}

export function clearMemory() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* storage unavailable: nothing was kept */
  }
}

export function mergeFacts(old: Facts, fresh: Partial<Facts>): Facts {
  return {
    tasks: newest(strings(fresh.tasks), old.tasks),
    scope: fresh.scope ?? old.scope,
    products: newest(strings(fresh.products), old.products),
  };
}

export const hasFacts = (f: Facts) => f.tasks.length > 0 || f.products.length > 0 || f.scope !== null;
