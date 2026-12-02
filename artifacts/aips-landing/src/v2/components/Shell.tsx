import { createContext, useContext, type ReactNode } from "react";
import { makeT, PUBLIC_LOCALES, V2_LOCALES, type T, type V2Locale } from "../i18n";
import { generalMessage, waHref, type WaContext } from "../lib/whatsapp";
import "../styles/v2.css";

/** Where the v2 preview lives. Never in the sitemap or llms.txt; every page is noindex. */
export const V2_BASE = "/__preview/v2";

export type V2Context = { locale: V2Locale; t: T; sub: string; wa: WaContext; path: (sub: string, locale?: V2Locale) => string };

const Ctx = createContext<V2Context | null>(null);

export function useV2(): V2Context {
  const value = useContext(Ctx);
  if (!value) throw new Error("useV2 must be used inside <V2Shell>");
  return value;
}

export function v2Path(sub: string, locale: V2Locale): string {
  const clean = sub === "/" ? "" : sub;
  return `${V2_BASE}${V2_LOCALES[locale].pathPrefix}${clean}` || V2_BASE;
}

export function makeContext(locale: V2Locale, sub: string): V2Context {
  const t = makeT(locale);
  return { locale, t, sub, wa: { page: v2Path(sub, locale), langName: t("langName") }, path: (next, loc = locale) => v2Path(next, loc) };
}

export function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.7-5A8.5 8.5 0 1 1 21 11.5Z" />
    </svg>
  );
}

/** The one WhatsApp action. A normal link, so it works without JavaScript and is counted by the sitewide click listener. */
export function WaButton({ message, label, block, location }: { message: string; label: string; block?: boolean; location: string }) {
  return (
    <a className={`v2-btn v2-btn--wa${block ? " v2-btn--block" : ""}`} href={waHref(message)} target="_blank" rel="noopener noreferrer" data-testid={`v2-wa-${location}`} data-v2-wa={location}>
      <WhatsAppIcon />
      {label}
    </a>
  );
}

/** `secondary` renders a labelled group instead of a second navigation landmark (the footer copy). */
export function LangSwitch({ alternates, secondary }: { alternates?: Partial<Record<V2Locale, string | null>>; secondary?: boolean }) {
  const { locale, t, sub, path } = useV2();
  const Tag = secondary ? "div" : "nav";
  return (
    <Tag className="v2-lang" role={secondary ? "group" : undefined} aria-label={t("langSwitchLabel")} data-testid={secondary ? "v2-lang-footer" : "v2-lang"}>
      {PUBLIC_LOCALES.map((code) => {
        const label = V2_LOCALES[code].dict.langShort;
        const full = V2_LOCALES[code].dict.langName;
        if (code === locale) return <span key={code} aria-current="true" lang={V2_LOCALES[code].htmlLang}>{label}<span className="v2-sr"> {full}</span></span>;
        const target = alternates && code in alternates ? alternates[code] : path(sub, code);
        if (!target) return <span key={code} aria-disabled="true" title={t("langUnavailable")} lang={V2_LOCALES[code].htmlLang}>{label}<span className="v2-sr"> {t("langUnavailable")}</span></span>;
        return <a key={code} href={target} hrefLang={V2_LOCALES[code].htmlLang} lang={V2_LOCALES[code].htmlLang}>{label}<span className="v2-sr"> {full}</span></a>;
      })}
    </Tag>
  );
}

function navItems(t: T, path: V2Context["path"]) {
  return [
    { href: path("/tools"), label: t("navTools"), sub: "/tools" },
    { href: path("/services"), label: t("navServices"), sub: "/services" },
    { href: path("/guide"), label: t("navGuides"), sub: "/guide" },
    { href: path("/#how"), label: t("navHowToOrder"), sub: "#how" },
  ];
}

export function Header({ alternates }: { alternates?: Partial<Record<V2Locale, string | null>> }) {
  const { t, path, sub, wa } = useV2();
  const items = navItems(t, path);
  return (
    <header className="v2-header">
      <div className="v2-wrap v2-header__bar">
        <a className="v2-brand" href={path("/")}>
          {/* Approved logo, placed as-is. Never edited, recoloured or cropped. */}
          <img src="/images/brand/aips-logo.png" alt="" width={40} height={40} />
          <span>{t("brand")}</span>
        </a>
        <nav className="v2-nav" aria-label={t("menu")}>
          <ul>
            {items.map((item) => (
              <li key={item.sub}><a href={item.href} aria-current={sub === item.sub ? "page" : undefined}>{item.label}</a></li>
            ))}
          </ul>
        </nav>
        <LangSwitch alternates={alternates} />
        <span className="v2-header__wa"><WaButton message={generalMessage(t, wa)} label={t("waAsk")} location="header" /></span>
        <details className="v2-menu v2-menu-toggle">
          <summary>{t("menu")}</summary>
          <div>
            <ul>
              {items.map((item) => (<li key={item.sub}><a href={item.href}>{item.label}</a></li>))}
            </ul>
          </div>
        </details>
      </div>
    </header>
  );
}

export function Footer() {
  const { t } = useV2();
  return (
    <footer className="v2-footer">
      <div className="v2-wrap v2-footer__grid">
        <div className="v2-stack">
          <p><strong>{t("brand")}</strong></p>
          <p className="v2-small">{t("footerAbout")}</p>
          <p className="v2-small">{t("proofText")}</p>
          <LangSwitch secondary />
        </div>
        <nav aria-label={t("footerPolicies")}>
          <p className="v2-h3">{t("footerPolicies")}</p>
          <ul>
            <li><a href="/privacy-policy">{t("footerPrivacy")}</a></li>
            <li><a href="/terms">{t("footerTerms")}</a></li>
            <li><a href="/refund-policy">{t("footerRefund")}</a></li>
          </ul>
        </nav>
        <nav aria-label={t("footerHelp")}>
          <p className="v2-h3">{t("footerHelp")}</p>
          <ul>
            <li><a href="/how-to-order">{t("navHowToOrder")}</a></li>
            <li><a href="/support">{t("footerSupport")}</a></li>
            <li><a href="/contact">{t("footerContact")}</a></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}

/** Page frame: skip link, header, main landmark, footer, and the phone action bar (a bar, not a bubble over content). */
export function V2Shell({ locale, sub, children, theme, alternates, dockMessage, dockLabel }: { locale: V2Locale; sub: string; children: ReactNode; theme?: "light" | "dark"; alternates?: Partial<Record<V2Locale, string | null>>; dockMessage?: string; dockLabel?: string }) {
  const ctx = makeContext(locale, sub);
  const { t, wa } = ctx;
  const meta = V2_LOCALES[locale];
  return (
    <Ctx.Provider value={ctx}>
      <div className="v2-root" lang={meta.htmlLang} dir={meta.dir} data-theme={theme ?? "light"} data-v2-locale={locale}>
        <a className="v2-skip" href="#v2-main">{t("skip")}</a>
        <p className="v2-small v2-wrap" role="note" style={{ paddingBlock: "0.35rem" }}><span className="v2-label">v2</span> {t("previewBanner")}</p>
        <Header alternates={alternates} />
        <main id="v2-main" tabIndex={-1}>{children}</main>
        <Footer />
        <aside className="v2-dock" aria-label={t("waAsk")}>
          <WaButton message={dockMessage ?? generalMessage(t, wa)} label={dockLabel ?? t("waAsk")} block location="dock" />
        </aside>
      </div>
    </Ctx.Provider>
  );
}
