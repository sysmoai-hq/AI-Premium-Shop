import { CheckCircle2, MessageCircle, ShieldCheck } from "lucide-react";
import { Link } from "wouter";
import { PageLayout } from "@/components/PageLayout";
import { SEOHead } from "@/components/SEOHead";
import { Breadcrumb } from "@/components/Breadcrumb";
import { HeroScene, HomeWhoBehind, StoryNote } from "@/components/homepage/HomepageStory";
import { BusinessStartPicks } from "@/components/BusinessStartPicks";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { AI_SERVICES, BUSINESS_SERVICES, servicePriceLabel as priceLabel, serviceWhatsApp as whatsapp, SERVICES_WHATSAPP, type Service } from "@/lib/services";

function ServiceCard({ service }: { service: Service }) {
  return (
            <article className="scroll-reveal flex h-full flex-col rounded-2xl border border-white/10 bg-[#151b3d] p-6 transition-colors duration-300 hover:border-[#f4b942]/40">
              <h3 className="text-xl font-bold text-white">{service.name}</h3>
              <p className="mt-2 text-2xl font-extrabold text-[#f4b942]">{priceLabel(service)}</p>
              <p className="mt-3 text-sm leading-6 text-[#c9ceda]">{service.summary}</p>

              <ul className="mt-5 space-y-2">
                {service.features.slice(0, 5).map((feature) => (
                  <li key={feature} className="flex gap-2 text-sm text-slate-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex gap-3 pt-6">
                <Link
                  href={`/services/${service.slug}`}
                  className="flex min-h-11 flex-1 items-center justify-center rounded-xl border border-white/10 px-4 py-3 text-sm font-bold text-white hover:bg-white/5"
                >
                  View details
                </Link>
                <WhatsAppLink
                  href={whatsapp(service)}
                  productName={service.slug}
                  buttonLocation="services_card"
                  className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#008236] px-4 py-3 text-sm font-bold text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  Ask on WhatsApp
                </WhatsAppLink>
              </div>
            </article>
  );
}

export default function ServicesPage() {
  useScrollReveal();
  return (
    <PageLayout whatsapp={{ href: SERVICES_WHATSAPP, productName: "services_overview" }}>
      <SEOHead
        title="AI Setup, Training, Agent Services in Bangladesh"
        description="AI Premium Shop services: AI workspace setup and training, team workshops, a monthly managed AI plan, custom AI agents, websites, SEO and content. Prices in BDT."
        canonical="https://aipremiumshop.com/services"
      />
      <Breadcrumb items={[{ name: "Home", href: "/" }, { name: "Services" }]} />

      <div id="main-content" className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-14">
        <header className="mb-10 grid items-center gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
          <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#f4b942]/20 bg-[#f4b942]/[0.07] px-3 py-1.5 text-xs font-semibold text-[#f4b942]">
            <ShieldCheck className="h-3.5 w-3.5" /> AIPS service packages
          </div>
          <h1 className="mt-4 text-3xl md:text-5xl font-bold text-white">
            AI services: setup, training, automation and websites
          </h1>
          <p className="mt-4 max-w-3xl leading-7 text-[#c9ceda]">
            Choose a ready package or ask us to scope your exact requirement. One-time service fees, recurring provider costs and optional maintenance are separated before payment.
          </p>
          </div>
          <div className="max-w-md lg:max-w-none"><HeroScene flush /><StoryNote className="mt-2" /></div>
        </header>

        <BusinessStartPicks className="mb-12" />

        <section aria-labelledby="ai-services-title">
          <h2 id="ai-services-title" className="text-2xl font-bold text-white">AI setup, training and managed plans</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-[#c9ceda]">
            For people and teams who want more than access: the right tools set up on your own accounts, your people trained, and one partner to keep it working.
          </p>
          <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {AI_SERVICES.map((service) => <ServiceCard key={service.slug} service={service} />)}
          </div>
        </section>

        <section className="mt-14" aria-labelledby="business-services-title">
          <h2 id="business-services-title" className="text-2xl font-bold text-white">Website, SEO, maintenance and content</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {BUSINESS_SERVICES.map((service) => <ServiceCard key={service.slug} service={service} />)}
          </div>
        </section>

        <section className="mt-12 rounded-2xl border border-white/10 bg-[#101633] p-6 md:p-8">
          <h2 className="text-2xl font-bold text-white">How a service order works</h2>
          <ol className="aips-steps scroll-reveal mt-4 grid gap-3 text-sm leading-6 text-[#c9ceda] md:grid-cols-4">
            <li className="aips-step rounded-xl border border-white/10 bg-[#151b3d] p-4" style={{ ["--i" as string]: 0 }}><span className="font-bold text-[#f4b942]">1.</span> Tell us on WhatsApp what you need.</li>
            <li className="aips-step rounded-xl border border-white/10 bg-[#151b3d] p-4" style={{ ["--i" as string]: 1 }}><span className="font-bold text-[#f4b942]">2.</span> We confirm scope, timeline and fee in writing.</li>
            <li className="aips-step rounded-xl border border-white/10 bg-[#151b3d] p-4" style={{ ["--i" as string]: 2 }}><span className="font-bold text-[#f4b942]">3.</span> You pay only after you agree to that scope.</li>
            <li className="aips-step rounded-xl border border-white/10 bg-[#151b3d] p-4" style={{ ["--i" as string]: 3 }}><span className="font-bold text-[#f4b942]">4.</span> We deliver on a call and hand over what we built.</li>
          </ol>
          <p className="mt-4 text-sm leading-6 text-[#c9ceda]">Outside Bangladesh? Send the same message on WhatsApp and we will confirm scope and a quote for your country.</p>
        </section>

        <section className="mt-12 rounded-2xl border border-white/10 bg-[#101633] p-6 md:p-8">
          <h2 className="text-2xl font-bold text-white">What is not automatically included</h2>
          <p className="mt-3 max-w-4xl text-sm leading-6 text-[#c9ceda]">
            Paid AI/API usage, domain registration, premium themes/plugins/software, payment gateway fees, paid hosting and other third-party provider charges are separate unless the final quotation explicitly includes them. SEO, leads, traffic, sales and AI accuracy are not guaranteed outcomes.
          </p>
        </section>
        <div className="mt-12"><HomeWhoBehind embedded /></div>
      </div>
    </PageLayout>
  );
}
