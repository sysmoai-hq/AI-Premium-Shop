import { ExternalLink, MessageCircle, Search } from "lucide-react";
import { Link } from "wouter";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { offerFor, textIn, listIn, type DirectoryLang, type ToolRecord, type ToolSummary } from "@/lib/aiDirectory";
import { isOffered, takaText } from "@/lib/aiDirectoryShop";
import { AIPS_WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { TEXT } from "./directoryText";

export const askHref = (toolName: string) =>
  `https://wa.me/${AIPS_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi AI Premium Shop, I am asking about ${toolName}. Please tell me whether you offer it, and the exact plan, access type and price before payment.`,
  )}`;

export function LanguageSwitch({ lang, onChange }: { lang: DirectoryLang; onChange: (lang: DirectoryLang) => void }) {
  return (
    <div role="group" aria-label="Language" className="inline-flex rounded-xl border border-white/15 p-1">
      {(["en", "bn"] as const).map((value) => (
        <button
          key={value}
          type="button"
          lang={value}
          aria-pressed={lang === value}
          onClick={() => onChange(value)}
          className={`min-h-11 rounded-lg px-4 text-sm font-bold ${lang === value ? "bg-[#f4b942] text-[#0a0e27]" : "text-slate-300 hover:text-white"}`}
        >
          {value === "en" ? "English" : "বাংলা"}
        </button>
      ))}
    </div>
  );
}

export function SearchBox({ value, onChange, lang }: { value: string; onChange: (value: string) => void; lang: DirectoryLang }) {
  return (
    <label className="relative block">
      <span className="sr-only">{TEXT[lang].search}</span>
      <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={TEXT[lang].searchPlaceholder}
        className="min-h-12 w-full rounded-xl border border-white/15 bg-[#151b3d] pl-12 pr-4 text-white outline-none placeholder:text-slate-400 focus:border-[#f4b942]/60"
      />
    </label>
  );
}

const badge = "rounded-full border px-2.5 py-1 text-[11px] font-bold";

function Badges({ tool, lang }: { tool: ToolSummary; lang: DirectoryLang }) {
  const t = TEXT[lang];
  const offer = offerFor(tool.slug);
  return (
    <div className="flex flex-wrap gap-2">
      {tool.status === "closed" && <span className={`${badge} border-red-400/40 text-red-300`}>{t.closed}</span>}
      {isOffered(offer.kind) && <span className={`${badge} border-[#f4b942]/40 text-[#f4b942]`}>{t.inShop}</span>}
      {tool.free && <span className={`${badge} border-emerald-400/40 text-emerald-300`}>{t.free}</span>}
      {tool.status === "unchecked" && <span className={`${badge} border-white/20 text-slate-300`}>{t.unchecked}</span>}
    </div>
  );
}

function Offer({ tool, lang }: { tool: ToolSummary; lang: DirectoryLang }) {
  const t = TEXT[lang];
  const offer = offerFor(tool.slug);
  if (tool.status === "closed") return null;
  const ask = (
    <WhatsAppLink
      href={askHref(tool.name)}
      productName={tool.name}
      buttonLocation="ai_directory"
      aria-label={`${t.askAbout}: ${tool.name}`}
      className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#008236] px-4 text-sm font-bold text-white"
    >
      <MessageCircle aria-hidden="true" className="h-4 w-4" /> {t.askAbout}
    </WhatsAppLink>
  );

  if (offer.kind === "priced") {
    return (
      <div className="rounded-xl border border-[#f4b942]/25 bg-[#f4b942]/[0.06] p-4">
        <div className="text-xs font-bold uppercase tracking-wider text-[#f4b942]">{t.shopPlans}</div>
        <ul className="mt-2 divide-y divide-white/10">
          {offer.plans.map((plan) => (
            <li key={`${plan.label}-${plan.price}`}>
              <Link href={plan.href} className="flex min-h-11 items-center justify-between gap-3 py-1 text-sm text-slate-200 hover:text-white">
                <span>{plan.label}</span>
                <span className="shrink-0 font-bold text-[#f4b942]">{takaText(plan.price)}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs leading-5 text-slate-300">{t.confirm}</p>
        <div className="mt-3">{ask}</div>
      </div>
    );
  }

  const heading = { ask: t.ask, service: t.service, info: t.info, none: t.none }[offer.kind];
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
      <div className="text-sm font-semibold text-slate-200">{heading}</div>
      {offer.links.length > 0 && (
        <ul className="mt-1">
          {offer.links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="inline-flex min-h-11 items-center text-sm font-semibold text-[#f4b942] hover:underline">
                {link.label} →
              </Link>
            </li>
          ))}
        </ul>
      )}
      {offer.kind !== "info" && <div className="mt-2">{ask}</div>}
    </div>
  );
}

/** The full record of one tool. Category pages are the one home of these details. */
export function ToolCard({ tool, lang }: { tool: ToolRecord; lang: DirectoryLang }) {
  const t = TEXT[lang];
  const uses = listIn(tool.uses, lang);
  const limits = listIn(tool.limits, lang);
  return (
    <article id={tool.slug} className="flex scroll-mt-24 flex-col gap-4 rounded-2xl border border-white/10 bg-[#101633] p-5">
      <div>
        <h2 className="text-lg font-bold text-white">{tool.name}</h2>
        {tool.provider && tool.provider !== tool.name && <p className="text-xs text-slate-400">{tool.provider}</p>}
      </div>
      <Badges tool={tool} lang={lang} />
      <p lang={lang === "bn" && tool.what.bn ? "bn" : "en"} className="text-sm leading-6 text-slate-300">{textIn(tool.what, lang)}</p>
      {uses.length > 0 && (
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">{t.goodFor}</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-slate-300">
            {uses.map((use) => <li key={use}>{use}</li>)}
          </ul>
        </div>
      )}
      {limits.length > 0 && (
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">{t.limits}</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-slate-300">
            {limits.map((limit) => <li key={limit}>{limit}</li>)}
          </ul>
        </div>
      )}
      <div className="mt-auto space-y-3">
        <Offer tool={tool} lang={lang} />
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
          {tool.officialUrl && (
            <a href={tool.officialUrl} target="_blank" rel="nofollow noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 hover:text-white">
              {t.providerSite} <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
          )}
          {tool.checkedOn && <span>{t.checked}: {tool.checkedOn}</span>}
        </div>
      </div>
    </article>
  );
}

/** A short row that leads to the full record on its category page. */
export function ToolRow({ tool, lang }: { tool: ToolSummary; lang: DirectoryLang }) {
  const t = TEXT[lang];
  const offer = offerFor(tool.slug);
  return (
    <li className="rounded-xl border border-white/10 bg-[#101633]">
      <a href={`/ai-tools/category/${tool.category}#${tool.slug}`} className="flex h-full flex-col gap-2 p-4 hover:bg-white/[0.04]">
        <span className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-bold text-white">{tool.name}</span>
          {offer.from != null && tool.status !== "closed" && (
            <span className="text-sm font-bold text-[#f4b942]">{t.from} {takaText(offer.from)}</span>
          )}
        </span>
        <span className="text-sm leading-6 text-slate-300">{textIn(tool.what, lang)}</span>
        <Badges tool={tool} lang={lang} />
      </a>
    </li>
  );
}
