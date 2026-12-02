import { useMemo, useState, type ReactNode } from "react";
import { useV2, WaButton } from "./Shell";
import { formatTaka, type V2Family } from "../lib/data";
import { searchDocs, type SearchHit } from "../lib/search";
import { buildSearchIndex } from "../lib/searchIndex";
import { itemMessage } from "../lib/whatsapp";
import type { V2Key } from "../i18n";

// Story pictures live in src/v2/story and are read as text (?raw), so they travel inside the
// v2 chunk as data URIs and are never copied into dist/public as files. This module is only
// imported when the build sets VITE_V2_PREVIEW=1, so a normal build ships none of it.
const STORY_SVG = import.meta.glob<string>("../story/*.svg", { query: "?raw", import: "default", eager: true });
const storySrc = (scene: string) => {
  const svg = STORY_SVG[`../story/${scene}.svg`];
  return svg ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}` : undefined;
};

/** A story scene. Always shown with the visible "Illustration" label: the character is fiction, never a customer or a result. */
export function Illustration({ scene, alt }: { scene: string; alt: string }) {
  const { t } = useV2();
  return (
    <figure className="v2-figure">
      <img src={storySrc(scene)} alt={alt} width={400} height={300} decoding="async" />
      <figcaption>{t("illustration")}</figcaption>
    </figure>
  );
}

export function Crumbs({ items }: { items: Array<{ label: string; href?: string }> }) {
  return (
    <nav className="v2-crumbs" aria-label="Breadcrumb">
      <ol>
        {items.map((item) => (
          <li key={item.label}>{item.href ? <a href={item.href}>{item.label}</a> : <span aria-current="page">{item.label}</span>}</li>
        ))}
      </ol>
    </nav>
  );
}

/** The single caution block per template. Body copy elsewhere stays plain. */
export function Notice() {
  const { t } = useV2();
  return (
    <aside className="v2-notice" aria-labelledby="v2-notice-title">
      <p className="v2-h3" id="v2-notice-title">{t("noticeTitle")}</p>
      <p>{t("noticeText")}</p>
    </aside>
  );
}

export function EmptyStories() {
  const { t } = useV2();
  return (
    <div className="v2-empty" data-testid="v2-empty-stories">
      <p className="v2-h3">{t("storiesEmptyTitle")}</p>
      <p className="v2-small">{t("storiesEmptyText")}</p>
    </div>
  );
}

export function Steps({ items, row, animate }: { items: string[]; row?: boolean; animate?: boolean }) {
  return (
    <ol className={`v2-steps${row ? " v2-steps--row" : ""}`} data-animate={animate ? "" : undefined}>
      {items.map((item) => (<li key={item}><span>{item}</span></li>))}
    </ol>
  );
}

export function HowItWorks() {
  const { t } = useV2();
  const keys: V2Key[] = ["howStep1", "howStep2", "howStep3", "howStep4", "howStep5"];
  return (
    <section className="v2-section v2-section--tint" id="how" aria-labelledby="v2-how-title">
      <div className="v2-wrap v2-stack">
        <h2 className="v2-h2" id="v2-how-title">{t("howTitle")}</h2>
        <Steps items={keys.map((key) => t(key))} row animate />
        <Notice />
      </div>
    </section>
  );
}

export function Faq() {
  const { t } = useV2();
  const pairs: Array<[V2Key, V2Key]> = [["faqQ1", "faqA1"], ["faqQ2", "faqA2"], ["faqQ3", "faqA3"]];
  return (
    <section className="v2-faq v2-stack" aria-labelledby="v2-faq-title">
      <h2 className="v2-h2" id="v2-faq-title">{t("faqTitle")}</h2>
      <div>
        {pairs.map(([q, a]) => (
          <details key={q}>
            <summary>{t(q)}</summary>
            <div>{t(a)}</div>
          </details>
        ))}
      </div>
    </section>
  );
}

function kindLabel(kind: SearchHit["kind"]): V2Key {
  return kind === "tool" ? "searchKindTool" : kind === "service" ? "searchKindService" : "searchKindSegment";
}

/** Search that understands plain audience words in both languages and small typos. Results are links; nothing is sent anywhere. */
export function Search({ initial = "" }: { initial?: string }) {
  const { t, locale } = useV2();
  const [query, setQuery] = useState(initial);
  const index = useMemo(() => buildSearchIndex(t, locale), [t, locale]);
  const hits = useMemo(() => searchDocs(index, query), [index, query]);
  return (
    <form className="v2-search" role="search" onSubmit={(event) => event.preventDefault()} data-testid="v2-search">
      <label className="v2-h3" htmlFor="v2-q">{t("searchLabel")}</label>
      <div className="v2-search__row">
        <input className="v2-input" id="v2-q" name="q" type="search" autoComplete="off" enterKeyHint="search" placeholder={t("searchPlaceholder")} value={query} onChange={(event) => setQuery(event.target.value)} aria-describedby="v2-q-status" />
        <button className="v2-btn v2-btn--ink" type="submit">{t("searchButton")}</button>
      </div>
      <p className="v2-small" id="v2-q-status" role="status" aria-live="polite">
        {query.trim() ? (hits.length ? t("searchResults", { count: hits.length }) : t("searchNone")) : ""}
      </p>
      {hits.length > 0 && (
        <ul className="v2-results" data-testid="v2-search-results">
          {hits.map((hit) => (
            <li key={hit.id}>
              <a className="v2-result" href={hit.href} data-kind={hit.kind}>
                <span className="v2-small">{t(kindLabel(hit.kind))}</span>
                <strong>{hit.title}</strong>
              </a>
            </li>
          ))}
        </ul>
      )}
    </form>
  );
}

/** Price as the catalog states it, or the "ask" label. Never a number typed in a component. */
export function PriceLine({ amount, prefixKey }: { amount: number | null; prefixKey?: V2Key }) {
  const { t, locale } = useV2();
  if (amount === null) return <p className="v2-small">{t("familyAskPrice")}</p>;
  return (
    <p className="v2-price">
      {prefixKey ? <small>{t(prefixKey)} </small> : null}
      {formatTaka(amount, locale)}
    </p>
  );
}

export function FamilyCard({ family }: { family: V2Family }) {
  const { t, path } = useV2();
  return (
    <article className="v2-card v2-card--link" data-testid="v2-family">
      <p className="v2-small">{t("familyPlans", { count: family.plans.length })}</p>
      <h3 className="v2-h3"><a className="v2-card__link" href={path(`/product/${family.slug}`)}>{family.name}</a></h3>
      <PriceLine amount={family.fromPrice} prefixKey="familyFrom" />
    </article>
  );
}

/** Plan chooser with a readable preview of the WhatsApp message. Works as plain radios without JavaScript. */
export function PlanChooser({ family }: { family: V2Family }) {
  const { t, wa, locale } = useV2();
  const [selected, setSelected] = useState(family.plans[0]?.key ?? "");
  const plan = family.plans.find((item) => item.key === selected) ?? family.plans[0];
  const message = itemMessage(t, wa, family.name, plan ? plan.label : "");
  return (
    <div className="v2-stack" data-testid="v2-plan-chooser">
      <fieldset className="v2-plans">
        <legend>{t("planChoose")}</legend>
        {family.plans.map((item) => (
          <label className="v2-plan" key={item.key}>
            <input type="radio" name={`plan-${family.slug}`} value={item.key} checked={item.key === (plan?.key ?? "")} onChange={() => setSelected(item.key)} />
            <span>{item.label}</span>
            <span className="v2-price">{item.price === null ? <small>{t("familyAskPrice")}</small> : <>{formatTaka(item.price, locale)} <small>{t("planPerMonth")}</small></>}</span>
          </label>
        ))}
      </fieldset>
      <p className="v2-small">{t("planPriceNote")}</p>
      <div>
        <p className="v2-small">{t("msgPreviewTitle")}</p>
        <p className="v2-msg" data-testid="v2-msg-preview">{message}</p>
      </div>
      <WaButton message={message} label={t("waAskAbout", { item: family.name })} location="plan" />
    </div>
  );
}

export function ScopeSheet({ included, limits }: { included: string[]; limits: string[] }) {
  const { t } = useV2();
  const confirm: V2Key[] = ["serviceConfirm1", "serviceConfirm2", "serviceConfirm3"];
  return (
    <div className="v2-scope" data-testid="v2-scope">
      <div className="v2-scope__yes"><h3 className="v2-h3">{t("serviceIncluded")}</h3><ul>{included.map((item) => (<li key={item}>{item}</li>))}</ul></div>
      <div className="v2-scope__no"><h3 className="v2-h3">{t("serviceLimits")}</h3><ul>{limits.map((item) => (<li key={item}>{item}</li>))}</ul></div>
      <div><h3 className="v2-h3">{t("serviceConfirm")}</h3><ul>{confirm.map((key) => (<li key={key}>{t(key)}</li>))}</ul></div>
    </div>
  );
}

export function AuthorBox() {
  const { t } = useV2();
  return (
    <div className="v2-author" data-testid="v2-author">
      <span className="v2-author__mono" aria-hidden="true">AI</span>
      <p className="v2-small">
        {t("guideBy")} <strong>{"{{OWNER_NAME}}"}</strong>, {"{{CITY}}"} · {t("guideUpdated")} {"{{DATE}}"}
        <br />
        {t("guideReviewed")}
      </p>
    </div>
  );
}

export function Section({ title, children, tint, id }: { title?: string; children: ReactNode; tint?: boolean; id?: string }) {
  return (
    <section className={`v2-section${tint ? " v2-section--tint" : ""}`} id={id}>
      <div className="v2-wrap v2-stack">
        {title ? <h2 className="v2-h2">{title}</h2> : null}
        {children}
      </div>
    </section>
  );
}
