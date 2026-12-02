import { useEffect } from "react";
import { V2_BASE } from "./components/Shell";
import { V2_LOCALES, type V2Locale } from "./i18n";
import { V2Guide, V2Home, V2Product, V2Segment, V2Service, V2Services, V2StyleGuide, V2Tools } from "./pages/pages";

/**
 * v2 preview entry. Only reachable when the build sets VITE_V2_PREVIEW=1 and the
 * path starts with /__preview/v2. Every page is noindex, absent from the sitemap
 * and llms.txt, and nothing on the live site links to it.
 *
 *   /__preview/v2[/bn|/en-XA][/tools|/product/:slug|/services|/service/:slug|/segment/:key|/guide|/styleguide]
 */
export function parseV2Path(pathname: string): { locale: V2Locale; sub: string } {
  let rest = pathname.slice(V2_BASE.length).replace(/\/+$/, "");
  let locale: V2Locale = "en";
  for (const code of Object.keys(V2_LOCALES) as V2Locale[]) {
    const prefix = V2_LOCALES[code].pathPrefix;
    if (prefix && (rest === prefix || rest.startsWith(`${prefix}/`))) {
      locale = code;
      rest = rest.slice(prefix.length);
    }
  }
  return { locale, sub: rest || "/" };
}

function useNoindex(locale: V2Locale) {
  useEffect(() => {
    let tag = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!tag) {
      tag = document.createElement("meta");
      tag.name = "robots";
      document.head.appendChild(tag);
    }
    tag.content = "noindex, nofollow";
    document.documentElement.lang = V2_LOCALES[locale].htmlLang;
    document.title = "v2 preview | AI Premium Shop";
  }, [locale]);
}

export default function V2PreviewApp() {
  const { locale, sub } = parseV2Path(typeof window === "undefined" ? V2_BASE : window.location.pathname);
  useNoindex(locale);
  const product = sub.match(/^\/product\/([a-z0-9-]+)$/);
  const service = sub.match(/^\/service\/([a-z0-9-]+)$/);
  const segment = sub.match(/^\/segment\/([a-z0-9-]+)$/);
  if (product) return <V2Product locale={locale} slug={product[1]} />;
  if (service) return <V2Service locale={locale} slug={service[1]} />;
  if (segment) return <V2Segment locale={locale} segmentKey={segment[1]} />;
  if (sub === "/tools") return <V2Tools locale={locale} />;
  if (sub === "/services") return <V2Services locale={locale} />;
  if (sub === "/guide") return <V2Guide locale={locale} />;
  if (sub === "/styleguide") return <V2StyleGuide locale={locale} />;
  return <V2Home locale={locale} />;
}
