/**
 * Client-side search for v2: plain words in Bangla or English, audience words,
 * and small typos. Pure functions, no dependency, no network.
 */
export type SearchKind = "tool" | "service" | "segment";
export type SearchDoc = { id: string; kind: SearchKind; title: string; href: string; text: string; tags: string[] };
export type SearchHit = SearchDoc & { score: number };

/** Audience and task words in both languages mapped to index tags. */
const SYNONYMS: Record<string, string[]> = {
  student: ["students", "ai-assistant", "ai-writing"],
  students: ["students"],
  study: ["students", "ai-assistant"],
  "শিক্ষার্থী": ["students", "ai-assistant", "ai-writing"],
  "ছাত্র": ["students"],
  "ছাত্রী": ["students"],
  "পড়াশোনা": ["students"],
  freelancer: ["freelancers", "ai-writing", "ai-design"],
  freelancing: ["freelancers"],
  "ফ্রিল্যান্সার": ["freelancers", "ai-writing", "ai-design"],
  "ফ্রিল্যান্সিং": ["freelancers"],
  shop: ["smb", "website"],
  business: ["smb", "website"],
  "দোকান": ["smb", "website"],
  "ব্যবসা": ["smb", "website"],
  website: ["website"],
  "ওয়েবসাইট": ["website"],
  creator: ["creators", "ai-video", "ai-image"],
  "কনটেন্ট": ["creators", "content"],
  content: ["creators", "content"],
  video: ["ai-video", "content"],
  "ভিডিও": ["ai-video", "content"],
  image: ["ai-image", "ai-design"],
  photo: ["ai-image"],
  "ছবি": ["ai-image", "ai-design"],
  design: ["ai-design"],
  "ডিজাইন": ["ai-design"],
  voice: ["ai-voice-music"],
  music: ["ai-voice-music"],
  "ভয়েস": ["ai-voice-music"],
  code: ["ai-code", "developers"],
  coding: ["ai-code", "developers"],
  developer: ["developers", "ai-code"],
  "কোড": ["ai-code", "developers"],
  "ডেভেলপার": ["developers", "ai-code"],
  teacher: ["educators"],
  "শিক্ষক": ["educators"],
  writing: ["ai-writing"],
  "লেখা": ["ai-writing"],
  training: ["training"],
  "প্রশিক্ষণ": ["training"],
  setup: ["training", "setup"],
  "সেটআপ": ["training", "setup"],
  seo: ["seo"],
  agent: ["agent"],
  "এজেন্ট": ["agent"],
};

export function normalize(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKC")
    .replace(/[​-‍]/g, "")
    .replace(/[^\p{L}\p{N}\p{M}\s-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Edit distance with an early exit; enough for one or two typos in short words. */
export function editDistance(a: string, b: string, max = 2): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const row = [i];
    let best = row[0];
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + cost);
      if (row[j] < best) best = row[j];
    }
    if (best > max) return max + 1;
    prev = row;
  }
  return prev[b.length];
}

/** Synonym keys go through the same normalisation as queries (matters for Bangla combining marks). */
const SYNONYM_INDEX = new Map(Object.entries(SYNONYMS).map(([key, tags]) => [normalize(key), tags]));

function closestSynonym(word: string): string[] {
  const exact = SYNONYM_INDEX.get(word);
  if (exact) return exact;
  if (word.length < 5) return [];
  for (const [key, tags] of SYNONYM_INDEX) {
    if (key.length >= 5 && editDistance(word, key, 1) <= 1) return tags;
  }
  return [];
}

const KIND_ORDER: Record<SearchKind, number> = { segment: 0, service: 1, tool: 2 };

export function searchDocs(docs: SearchDoc[], query: string, limit = 8): SearchHit[] {
  const words = normalize(query).split(" ").filter(Boolean);
  if (!words.length) return [];
  const hits: SearchHit[] = [];
  for (const doc of docs) {
    const title = normalize(doc.title);
    const titleWords = title.split(/[\s-]+/);
    const text = normalize(doc.text);
    let score = 0;
    for (const word of words) {
      if (title === word) score += 12;
      else if (titleWords.some((tw) => tw.startsWith(word))) score += 8;
      else if (title.includes(word)) score += 6;
      else if (word.length >= 4 && titleWords.some((tw) => tw.length >= 4 && editDistance(word, tw, word.length >= 7 ? 2 : 1) <= (word.length >= 7 ? 2 : 1))) score += 5;
      else if (text.includes(word)) score += 2;
      // The first tag of a synonym is its main meaning (for example the audience page); later tags are related categories.
      const tags = closestSynonym(word);
      if (tags.length && doc.tags.includes(tags[0])) score += 7;
      else if (tags.some((tag) => doc.tags.includes(tag))) score += 3;
    }
    if (score > 0) hits.push({ ...doc, score });
  }
  return hits.sort((a, b) => b.score - a.score || KIND_ORDER[a.kind] - KIND_ORDER[b.kind] || a.title.localeCompare(b.title)).slice(0, limit);
}
