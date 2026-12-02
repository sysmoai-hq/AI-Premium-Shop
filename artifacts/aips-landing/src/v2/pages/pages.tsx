import { servicePriceLabel } from "@/lib/services";
import { useV2, V2Shell, WaButton } from "../components/Shell";
import { AuthorBox, Crumbs, EmptyStories, FamilyCard, Faq, HowItWorks, Illustration, Notice, PlanChooser, ScopeSheet, Search, Section, Steps } from "../components/Parts";
import { familyBySlug, serviceBySlug, V2_CATEGORIES, V2_FAMILIES, V2_SEGMENTS, V2_SERVICES } from "../lib/data";
import { generalMessage, serviceMessage } from "../lib/whatsapp";
import type { V2Locale } from "../i18n";

const POPULAR = ["chatgpt-plus-bangladesh", "claude-pro-bangladesh", "gemini-advanced-bangladesh", "canva-pro-bangladesh", "github-copilot-bangladesh", "midjourney-bangladesh"];

type PageProps = { locale: V2Locale };

function HomeBody() {
  const { t, path, wa, locale } = useV2();
  const popular = POPULAR.map((slug) => familyBySlug(slug)).filter((family) => family !== undefined);
  return (
    <>
      <section className="v2-hero" aria-labelledby="v2-hero-title">
        <div className="v2-wrap v2-hero__grid">
          <div className="v2-stack">
            <p className="v2-eyebrow">{t("heroEyebrow")}</p>
            <h1 className="v2-h1" id="v2-hero-title">
              {t("heroTitleA")} <span className="v2-mark">{t("heroTitleMark")}</span> {t("heroTitleB")}
            </h1>
            <p className="v2-lead">{t("heroLead")}</p>
            <div className="v2-doors">
              <a className="v2-door" href={path("/tools")} data-testid="v2-door-tools"><strong>{t("doorToolsTitle")}</strong><span className="v2-small">{t("doorToolsText")}</span></a>
              <a className="v2-door" href={path("/services")} data-testid="v2-door-services"><strong>{t("doorServicesTitle")}</strong><span className="v2-small">{t("doorServicesText")}</span></a>
            </div>
            <div className="v2-actions"><WaButton message={generalMessage(t, wa)} label={t("waAsk")} location="hero" /></div>
          </div>
          <div className="v2-hero__art"><Illustration scene="scene-4-set-up" alt={t("heroAlt")} /></div>
        </div>
      </section>
      <Section><Search /></Section>
      <Section title={t("segmentsTitle")} tint>
        <ul className="v2-grid v2-grid--3 v2-list">
          {V2_SEGMENTS.map((segment) => (
            <li key={segment.key} className="v2-card v2-card--flat">
              <h3 className="v2-h3"><a href={path(`/segment/${segment.key}`)}>{t(segment.title)}</a></h3>
              <p className="v2-small">{t(segment.text)}</p>
            </li>
          ))}
        </ul>
      </Section>
      <HowItWorks />
      <Section title={t("familiesTitle")}>
        <div className="v2-grid v2-grid--3">{popular.map((family) => (<FamilyCard key={family.slug} family={family} />))}</div>
        <p><a className="v2-btn" href={path("/tools")}>{t("navTools")}</a></p>
      </Section>
      <Section title={t("proofTitle")} tint>
        <div className="v2-grid v2-grid--2">
          <div className="v2-card v2-card--ink"><p>{t("proofText")}</p><p className="v2-small">{t("footerAbout")}</p></div>
          <EmptyStories />
        </div>
      </Section>
      <Section><Faq /></Section>
      <span hidden data-v2-locale-probe={locale} />
    </>
  );
}

export function V2Home({ locale }: PageProps) {
  return <V2Shell locale={locale} sub="/"><HomeBody /></V2Shell>;
}

function ToolsBody() {
  const { t, path } = useV2();
  return (
    <>
      <Section>
        <Crumbs items={[{ label: t("crumbHome"), href: path("/") }, { label: t("directoryTitle") }]} />
        <h1 className="v2-h1">{t("directoryTitle")}</h1>
        <p className="v2-lead">{t("directoryLead")}</p>
        <Search />
      </Section>
      {V2_CATEGORIES.map((category) => {
        const families = V2_FAMILIES.filter((family) => family.category === category);
        if (!families.length) return null;
        return (
          <Section key={category} id={category}>
            <h2 className="v2-h2">{category.replace(/^ai-/, "AI ").replace(/-/g, " ")} <span className="v2-chip">{t("directoryTools", { count: families.length })}</span></h2>
            <details open={category === "ai-assistant"}>
              <summary className="v2-btn">{t("viewDetails")}</summary>
              <div className="v2-grid v2-grid--3" style={{ marginBlockStart: "1rem" }}>{families.map((family) => (<FamilyCard key={family.slug} family={family} />))}</div>
            </details>
          </Section>
        );
      })}
      <Section tint><Notice /></Section>
    </>
  );
}

export function V2Tools({ locale }: PageProps) {
  return <V2Shell locale={locale} sub="/tools"><ToolsBody /></V2Shell>;
}

function ProductBody({ slug }: { slug: string }) {
  const { t, path } = useV2();
  const family = familyBySlug(slug);
  if (!family) return <Section><h1 className="v2-h1">{t("productNotFound")}</h1><p><a className="v2-btn" href={path("/tools")}>{t("navTools")}</a></p></Section>;
  return (
    <>
      <Section>
        <Crumbs items={[{ label: t("crumbHome"), href: path("/") }, { label: t("navTools"), href: path("/tools") }, { label: family.name }]} />
        <div className="v2-grid v2-grid--2">
          <div className="v2-stack">
            <h1 className="v2-h1">{family.name}</h1>
            <p className="v2-chips"><span className="v2-chip">{family.category.replace(/^ai-/, "AI ").replace(/-/g, " ")}</span></p>
            <p className="v2-slot">{t("guideVisualSlot")}</p>
          </div>
          <PlanChooser family={family} />
        </div>
      </Section>
      <HowItWorks />
      <Section><Faq /></Section>
    </>
  );
}

export function V2Product({ locale, slug }: PageProps & { slug: string }) {
  return <V2Shell locale={locale} sub={`/product/${slug}`}><ProductBody slug={slug} /></V2Shell>;
}

function ServicesBody() {
  const { t, path } = useV2();
  return (
    <Section>
      <Crumbs items={[{ label: t("crumbHome"), href: path("/") }, { label: t("navServices") }]} />
      <h1 className="v2-h1">{t("servicesAll")}</h1>
      <p className="v2-small">{t("serviceContentNote")}</p>
      <ul className="v2-grid v2-grid--2 v2-list">
        {V2_SERVICES.map((service) => (
          <li key={service.slug} className="v2-card v2-card--link">
            <h2 className="v2-h3"><a className="v2-card__link" href={path(`/service/${service.slug}`)} lang="en">{service.name}</a></h2>
            <p className="v2-small" lang="en">{service.summary}</p>
          </li>
        ))}
      </ul>
      <Notice />
    </Section>
  );
}

export function V2Services({ locale }: PageProps) {
  return <V2Shell locale={locale} sub="/services"><ServicesBody /></V2Shell>;
}

function ServiceBody({ slug }: { slug: string }) {
  const { t, path, wa } = useV2();
  const service = serviceBySlug(slug);
  if (!service) return <Section><h1 className="v2-h1">{t("servicesAll")}</h1><p><a className="v2-btn" href={path("/services")}>{t("servicesAll")}</a></p></Section>;
  const message = serviceMessage(t, wa, service.name);
  /* The price label comes from the governed helper and data file; v2 only places it. */
  const price = servicePriceLabel(service);
  return (
    <>
      <Section>
        <Crumbs items={[{ label: t("crumbHome"), href: path("/") }, { label: t("navServices"), href: path("/services") }, { label: service.name }]} />
        <div className="v2-grid v2-grid--2">
          <div className="v2-stack">
            <h1 className="v2-h1" lang="en">{service.name}</h1>
            <p className="v2-lead" lang="en">{service.summary}</p>
            <dl className="v2-kv">
              <dt>{t("serviceStarting")}</dt><dd data-testid="v2-service-price">{price}</dd>
              <dt>{t("serviceDuration")}</dt><dd lang="en">{service.duration}</dd>
            </dl>
            <div className="v2-actions"><WaButton message={message} label={t("waAsk")} location="service-header" /></div>
            <p className="v2-small">{t("serviceContentNote")}</p>
          </div>
          <Illustration scene="scene-3-discovery" alt={t("heroAlt")} />
        </div>
      </Section>
      {service.audience ? <Section title={t("serviceWhoFor")}><p className="v2-lead" lang="en">{service.audience}</p></Section> : null}
      <Section tint>
        <div lang="en"><ScopeSheet included={service.features} limits={service.limitations} /></div>
        <div className="v2-actions"><WaButton message={message} label={t("waAskAbout", { item: service.name })} location="service-scope" /></div>
      </Section>
      {service.steps?.length ? <Section title={t("serviceSteps")}><div lang="en"><Steps items={service.steps} /></div></Section> : null}
      <Section><Notice /></Section>
    </>
  );
}

export function V2Service({ locale, slug }: PageProps & { slug: string }) {
  const service = serviceBySlug(slug);
  return (
    <V2Shell locale={locale} sub={`/service/${slug}`} dockLabel={undefined} dockMessage={service ? undefined : undefined}>
      <ServiceBody slug={slug} />
    </V2Shell>
  );
}

const SEGMENT_SCENE: Record<string, string> = { students: "scene-3-discovery", freelancers: "scene-1-stuck", smb: "scene-4-set-up", creators: "scene-5-delivered", developers: "scene-4-set-up", educators: "scene-6-growing" };

function SegmentBody({ segmentKey }: { segmentKey: string }) {
  const { t, path, wa } = useV2();
  const segment = V2_SEGMENTS.find((item) => item.key === segmentKey) ?? V2_SEGMENTS[0];
  return (
    <>
      <section className="v2-hero">
        <div className="v2-wrap v2-hero__grid">
          <div className="v2-stack">
            <Crumbs items={[{ label: t("crumbHome"), href: path("/") }, { label: t(segment.title) }]} />
            <h1 className="v2-h1">{t(segment.title)}</h1>
            <p className="v2-lead">{t(segment.text)}</p>
            <div className="v2-actions"><WaButton message={generalMessage(t, wa)} label={t("waAsk")} location="segment" /><a className="v2-btn" href={path("/guide")}>{t("navGuides")}</a></div>
          </div>
          <div className="v2-hero__art"><Illustration scene={SEGMENT_SCENE[segment.key] ?? "scene-3-discovery"} alt={t("heroAlt")} /></div>
        </div>
      </section>
      <Section><Search initial={t(segment.title)} /></Section>
      <HowItWorks />
      <Section tint><EmptyStories /></Section>
    </>
  );
}

export function V2Segment({ locale, segmentKey }: PageProps & { segmentKey: string }) {
  return <V2Shell locale={locale} sub={`/segment/${segmentKey}`}><SegmentBody segmentKey={segmentKey} /></V2Shell>;
}

/** Article + Person structured data for a guide. Placeholders stay until the owner supplies the name and date; never ship them to an indexed page. */
export function guideSchema(title: string, description: string, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    mainEntityOfPage: url,
    dateModified: "{{DATE}}",
    author: { "@type": "Person", name: "{{OWNER_NAME}}", address: { "@type": "PostalAddress", addressLocality: "{{CITY}}", addressCountry: "BD" } },
    publisher: { "@type": "Organization", name: "AI Premium Shop", url: "https://aipremiumshop.com" },
  };
}

function GuideBody() {
  const { t, path } = useV2();
  return (
    <>
      <Section>
        <Crumbs items={[{ label: t("crumbHome"), href: path("/") }, { label: t("navGuides") }]} />
        <h1 className="v2-h1">{t("guideSampleTitle")}</h1>
        <AuthorBox />
        <div className="v2-grid v2-grid--2">
          <div className="v2-answer"><p className="v2-eyebrow">{t("guideSummary")}</p><p>{t("guideSampleAnswer")}</p></div>
          <Illustration scene="scene-3-discovery" alt={t("heroAlt")} />
        </div>
      </Section>
      <Section tint>
        <div className="v2-card v2-card--ink">
          <p className="v2-h3">{t("guideNext")}</p>
          <p>{t("guideNextText")}</p>
          <p><a className="v2-btn v2-btn--ink" href={path("/service/ai-workspace-setup-training")}>{t("navServices")}</a></p>
        </div>
        <Notice />
      </Section>
    </>
  );
}

export function V2Guide({ locale }: PageProps) {
  return <V2Shell locale={locale} sub="/guide"><GuideBody /></V2Shell>;
}

const SWATCHES = ["paper", "surface", "surface-2", "ink", "ink-soft", "line", "accent", "accent-ink", "action", "focus"];

function StyleGuideBody() {
  const { t, wa } = useV2();
  const family = familyBySlug("chatgpt-plus-bangladesh") ?? V2_FAMILIES[0];
  const service = V2_SERVICES[0];
  return (
    <>
      <Section>
        <h1 className="v2-h1">{t("styleGuideTitle")}</h1>
        <p className="v2-lead">{t("styleGuideLead")}</p>
      </Section>
      <Section title={t("sgColours")}>
        <ul className="v2-swatches">{SWATCHES.map((name) => (<li key={name} className="v2-swatch"><i style={{ background: `var(--v2-${name})` }} /><span>{name}</span></li>))}</ul>
      </Section>
      <Section title={t("sgType")} tint>
        <p className="v2-h1">{t("heroTitleA")} <span className="v2-mark">{t("heroTitleMark")}</span></p>
        <p className="v2-h2">{t("howTitle")}</p>
        <p className="v2-h3">{t("noticeTitle")}</p>
        <p className="v2-lead">{t("heroLead")}</p>
        <p>{t("footerAbout")}</p>
        <p className="v2-small">{t("planPriceNote")}</p>
      </Section>
      <Section title={t("sgButtons")}>
        <div className="v2-actions">
          <WaButton message={generalMessage(t, wa)} label={t("waAsk")} location="styleguide" />
          <a className="v2-btn v2-btn--ink" href="#v2-main">{t("searchButton")}</a>
          <a className="v2-btn" href="#v2-main">{t("viewDetails")}</a>
        </div>
      </Section>
      <Section title={t("sgComponents")} tint>
        <Search initial="student" />
        <div className="v2-grid v2-grid--3">{V2_FAMILIES.slice(0, 3).map((item) => (<FamilyCard key={item.slug} family={item} />))}</div>
        {family ? <PlanChooser family={family} /> : null}
        {service ? <div lang="en"><ScopeSheet included={service.features} limits={service.limitations} /></div> : null}
        <Steps items={[t("howStep1"), t("howStep2"), t("howStep3")]} />
        <Notice />
        <EmptyStories />
        <AuthorBox />
        <Illustration scene="scene-6-growing" alt={t("heroAlt")} />
        <Faq />
      </Section>
      <section className="v2-section" data-theme="dark" aria-label={t("sgThemes")}>
        <div className="v2-wrap v2-stack">
          <h2 className="v2-h2">{t("sgThemes")}</h2>
          <p className="v2-h1">{t("heroTitleA")} <span className="v2-mark">{t("heroTitleMark")}</span></p>
          <div className="v2-actions"><WaButton message={generalMessage(t, wa)} label={t("waAsk")} location="styleguide-dark" /><a className="v2-btn" href="#v2-main">{t("viewDetails")}</a></div>
          <Notice />
          <div className="v2-grid v2-grid--3">{V2_FAMILIES.slice(3, 6).map((item) => (<FamilyCard key={item.slug} family={item} />))}</div>
        </div>
      </section>
    </>
  );
}

export function V2StyleGuide({ locale }: PageProps) {
  return <V2Shell locale={locale} sub="/styleguide"><StyleGuideBody /></V2Shell>;
}
