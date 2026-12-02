import { en, type V2Dict, type V2Key } from "./en";
import { bn } from "./bn";

/**
 * Locale registry. Adding a language = one dictionary file + one entry here.
 * `en-XA` is a pseudo-locale generated from English (accented and about 40
 * percent longer) so layouts can be stress-tested without translating anything.
 */
export type V2Locale = "en" | "bn" | "en-XA";

const ACCENTS: Record<string, string> = { a: "á", e: "é", i: "í", o: "ó", u: "ú", A: "Å", E: "É", I: "Í", O: "Ö", U: "Ü", c: "ç", n: "ñ", y: "ý", s: "š", z: "ž" };

/** Pseudo-localise one string: keeps {placeholders}, {{PLACEHOLDERS}} and line breaks intact. */
export function pseudo(text: string): string {
  const parts = text.split(/(\{\{[A-Z_]+\}\}|\{[a-z]+\}|\n)/);
  const out = parts.map((part) => (/^(\{|\n)/.test(part) ? part : part.replace(/[aeiouAEIOUcnysz]/g, (ch) => ACCENTS[ch] ?? ch)));
  const body = out.join("");
  const pad = "~".repeat(Math.max(1, Math.round(text.replace(/\{[^}]+\}/g, "").length * 0.4)));
  return `[${body}${text.includes("\n") ? "" : ` ${pad}`}]`;
}

const xa = Object.fromEntries((Object.keys(en) as V2Key[]).map((key) => [key, key === "brand" ? en.brand : pseudo(en[key])])) as V2Dict;

export const V2_LOCALES: Record<V2Locale, { dict: V2Dict; htmlLang: string; dir: "ltr" | "rtl"; pathPrefix: string; public: boolean }> = {
  en: { dict: en, htmlLang: "en", dir: "ltr", pathPrefix: "", public: true },
  bn: { dict: bn, htmlLang: "bn-BD", dir: "ltr", pathPrefix: "/bn", public: true },
  "en-XA": { dict: xa, htmlLang: "en", dir: "ltr", pathPrefix: "/en-XA", public: false },
};

export const PUBLIC_LOCALES = (Object.keys(V2_LOCALES) as V2Locale[]).filter((code) => V2_LOCALES[code].public);

export type T = (key: V2Key, vars?: Record<string, string | number>) => string;

export function makeT(locale: V2Locale): T {
  const dict = V2_LOCALES[locale].dict;
  return (key, vars) => {
    const template = dict[key] ?? en[key];
    if (!vars) return template;
    return template.replace(/\{([a-z]+)\}/g, (match, name: string) => (name in vars ? String(vars[name]) : match));
  };
}

/** Keys missing or empty in a dictionary (used by the completeness check and tests). */
export function missingKeys(dict: Partial<V2Dict>): V2Key[] {
  return (Object.keys(en) as V2Key[]).filter((key) => !dict[key] || !String(dict[key]).trim());
}

/** Placeholders that a translation dropped or invented, per key. */
export function placeholderMismatches(dict: V2Dict): V2Key[] {
  const tokens = (text: string) => (text.match(/\{\{[A-Z_]+\}\}|\{[a-z]+\}/g) ?? []).sort().join(",");
  return (Object.keys(en) as V2Key[]).filter((key) => tokens(en[key]) !== tokens(dict[key]));
}

export type { V2Dict, V2Key };
