import { CheckCircle2, MessageCircle, ShieldCheck } from "lucide-react";
import { PageLayout } from "@/components/PageLayout";
import { SEOHead } from "@/components/SEOHead";
import { Breadcrumb } from "@/components/Breadcrumb";
import globalServices from "../../data/global-services.json";

const WHATSAPP = "https://wa.me/8801865385348?text=Hi%2C%20I%20would%20like%20to%20talk%20about%20AI%20setup%2C%20training%20or%20automation%20for%20my%20team.";

export default function GlobalServicesPage() {
  const { page, packages, steps, data_note: dataNote, limits } = globalServices;
  return (
    <PageLayout>
      <SEOHead
        title="AI Setup and Automation for Small Teams | AI Premium Shop"
        description="Remote AI setup, team training and workflow automation from Bangladesh, in English and Bangla, on your own accounts. Starter prices in USD."
        canonical="https://aipremiumshop.com/ai-setup-and-automation"
      />
      <Breadcrumb items={[{ name: "Home", href: "/" }, { name: "AI setup and automation" }]} />

      <div id="main-content" className="mx-auto max-w-5xl px-4 py-12 md:px-8 md:py-16">
        <header className="max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#f4b942]/[0.08] px-3 py-1.5 text-xs font-semibold text-[#f4b942]"><ShieldCheck className="h-3.5 w-3.5" /> Your accounts, your data</div>
          <h1 className="text-3xl font-bold text-white md:text-5xl">{page.h1}</h1>
          <p className="mt-4 text-base leading-7 text-slate-300">{page.intro}</p>
        </header>

        <section className="mt-10 grid gap-4 md:grid-cols-3" aria-label="Packages and starter prices">
          {packages.map((item) => (
            <article key={item.slug} className="flex flex-col rounded-2xl border border-white/10 bg-[#151b3d] p-6" data-testid="global-package">
              <h2 className="text-lg font-bold text-white">{item.name}</h2>
              <p className="mt-2 text-2xl font-bold text-[#f4b942]">{item.price_note.startsWith("from") ? "From " : ""}${item.price_usd}<span className="ml-2 text-sm font-medium text-slate-400">{item.price_note.replace(/^from, /, "")}</span></p>
              <p className="mt-3 text-sm leading-6 text-slate-300">{item.summary}</p>
              <ul className="mt-4 space-y-2">
                {item.includes.map((line) => <li key={line} className="flex gap-2.5 text-sm leading-6 text-slate-300"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />{line}</li>)}
              </ul>
            </article>
          ))}
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-[1fr_340px]">
          <div className="rounded-2xl border border-white/10 bg-[#151b3d]/70 p-6 md:p-8">
            <h2 className="text-xl font-bold text-white">How it works</h2>
            <ol className="mt-4 space-y-3">
              {steps.map((step, index) => <li key={step} className="flex gap-3 text-sm leading-6 text-slate-300"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f4b942]/15 text-xs font-bold text-[#f4b942]">{index + 1}</span>{step}</li>)}
            </ol>
            <h2 className="mt-8 text-xl font-bold text-white">Your data</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">{dataNote}</p>
            <p className="mt-4 text-sm leading-6 text-slate-400">Payment terms and the exact scope are agreed in writing before work starts.</p>
          </div>
          <aside className="rounded-2xl border border-white/10 bg-[#151b3d] p-6">
            <h2 className="text-lg font-bold text-white">Start with one task</h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">Tell us what you repeat every week. We reply with a scope and a price.</p>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="mt-5 flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#008236] px-4 py-3 text-sm font-bold text-white"><MessageCircle className="h-4 w-4" /> Message us on WhatsApp</a>
          </aside>
        </section>

        <section className="mt-10 rounded-2xl border border-white/10 bg-[#151b3d]/70 p-6 md:p-8">
          <h2 className="text-xl font-bold text-white">What to know first</h2>
          <ul className="mt-4 space-y-3">
            {limits.map((line) => <li key={line} className="flex gap-2.5 text-sm leading-6 text-slate-300"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />{line}</li>)}
          </ul>
        </section>
      </div>
    </PageLayout>
  );
}
