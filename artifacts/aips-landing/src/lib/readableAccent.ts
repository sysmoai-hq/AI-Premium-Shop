// A brand colour used as TEXT on the site's dark background must stay readable.
// Some brand colours are near-black (#111827, #1a1a2e, #000000): on the dark hero they are invisible (contrast about 1.1:1).

const PAGE_BG = "#0a0e27";
const FALLBACK = "#f4b942"; // the site's amber, about 10:1 on the dark background

function hexToRgb(hex: string): [number, number, number] | null {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return null;
  const h = m[1].length === 3 ? m[1].split("").map((c) => c + c).join("") : m[1];
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

function luminance([r, g, b]: [number, number, number]): number {
  const f = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

export function contrastRatio(foreground: string, background: string = PAGE_BG): number | null {
  const a = hexToRgb(foreground);
  const b = hexToRgb(background);
  if (!a || !b) return null;
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** The brand colour when it is readable as text on the dark background (4.5:1), otherwise the site amber. */
export function readableAccent(accent: string | null | undefined): string {
  if (!accent) return FALLBACK;
  const ratio = contrastRatio(accent);
  return ratio !== null && ratio >= 4.5 ? accent : FALLBACK;
}
