import { ArrowRight, BookOpen, CircleHelp, CreditCard, Languages, ShieldCheck, Sparkles } from "lucide-react";
import type { PublicHomepageView } from "@/lib/homepageV2";

const CATEGORY_LINKS = [
  { href: "/ai-assistant", label: "AI assistants", description: "General research, reasoning and everyday AI workflows." },
  { href: "/ai-image", label: "Image AI", description: "Generate, edit and explore visual concepts." },
  { href: "/ai-video", label: "Video AI", description: "Generate and edit video with specialist AI tools." },
  { href: "/ai-code", label: "Coding AI", description: "Code assistance, review, debugging and development workflows." },
  { href: "/ai-workspace", label: "Workspace AI", description: "Docs, knowledge, productivity and team workflows." },
  { href: "/ai-writing", label: "Writing AI", description: "Writing, editing, marketing and content workflows." },
  { href: "/ai-design", label: "Design AI", description: "Design, presentation and creative production tools." },
  { href: "/bundles", label: "Bundles", description: "AIPS-curated combinations where the package record explicitly lists what is included." },
] as const;

const LEARNING_LINKS = [
  {
    href: "/guides",
    eyebrow: "Guides",
    title: "Choose by job, not hype",
    description: "Start with practical guides for students, freelancers, creators and businesses.",
    icon: BookOpen,
  },
  {
    href: "/chatgpt-vs-claude",
    eyebrow: "Comparison",
    title: "ChatGPT vs Claude",
    description: "Compare two major AI assistants before choosing a plan.",
    icon: Sparkles,
  },
  {
    href: "/bn",
    eyebrow: "বাংলা",
    title: "Bangla buying guidance",
    description: "Explore AIPS guidance and discovery paths in Bangla.",
    icon: Languages,
  },
] as const;

interface HomepageDecisionSupportProps {
  data: PublicHomepageView;
  commerceEnabled: boolean;
  whatsappHref: string;
}

export function HomepageDecisionSupport({ data, commerceEnabled, whatsappHref }: HomepageDecisionSupportProps) {
  const paymentLabels = data.payments.map((payment) => payment.label);
  const paymentText = paymentLabels.length
    ? `You can pay in Taka by ${paymentLabels.join(", ")}.`
    : "Payment methods are not being asserted on this page until an approved public fact is available.";

  const faq = [
    {
      question: "What is the difference between Personal, Bundle and Service access?",
      answer: "They describe materially different buying arrangements. Personal or dedicated access is intended for one customer where the product record supports it; Bundles combine listed tools or services; Service means AIPS is providing setup, implementation or advisory work rather than a conventional subscription login. Always review the exact product record before paying.",
    },
    {
      question: "How do I know the current price and availability?",
      answer: commerceEnabled
        ? "Each product page shows the current price in Taka, or says that we quote it on WhatsApp. We confirm the price, the access and when the plan can start before you pay."
        : "Commercial details are currently withheld by the publication state. Use the informational catalog and support path until an approved commercial projection is available.",
    },
    {
      question: "Which local payment methods are currently shown by AIPS?",
      answer: paymentText,
    },
    {
      question: "What happens if access or activation has a problem?",
      answer: "Message us on WhatsApp with the product and your order details. We review the order against the terms confirmed for it. The refund and resolution policy explains the possible outcomes; no single result is guaranteed for every case.",
    },
    {
      question: "Does seeing a provider or product on AIPS mean the provider officially authorizes AIPS?",
      answer: "No. AIPS is an independent shop in Bangladesh. We are not affiliated with or endorsed by the companies whose products we list.",
    },
  ];

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-20 md:px-8" data-testid="homepage-v2-browse-universe">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#f4b942]">Explore the AI universe</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Browse by capability when you already know the category</h2>
            <p className="mt-4 leading-7 text-slate-300">The guided finder is the fastest path for most buyers. Category routes remain available for people who already know what type of AI they need.</p>
          </div>
          <a href="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-[#f4b942]">
            Browse full catalog <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORY_LINKS.map((category) => (
            <a key={category.href} href={category.href} className="group rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition hover:-translate-y-0.5 hover:border-[#f4b942]/35 hover:bg-white/[0.04]">
              <h3 className="font-semibold text-white">{category.label}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{category.description}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#f4b942]">
                Explore <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#0a1427]" data-testid="homepage-v2-buying-flow">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#f4b942]">Buying in Bangladesh</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">How buying works, step by step</h2>
            <p className="mt-4 leading-7 text-slate-300">Start times differ by product, so we tell you the time for your plan on WhatsApp before you pay.</p>
          </div>

          <ol className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <li className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#f4b942]">01 · Choose</span>
              <h3 className="mt-3 font-semibold text-white">Pick a tool</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">Open a product page to see its plans and prices. Not sure which one? Use the finder or ask us.</p>
            </li>
            <li className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#f4b942]">02 · Ask</span>
              <h3 className="mt-3 font-semibold text-white">Message us on WhatsApp</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">A person confirms the exact plan, today’s price and the kind of access you get.</p>
            </li>
            <li className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#f4b942]">03 · Pay</span>
              <h3 className="mt-3 font-semibold text-white">Pay in Taka</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">{paymentText} Payment details are given only after the order is confirmed.</p>
            </li>
            <li className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#f4b942]">04 · Start</span>
              <h3 className="mt-3 font-semibold text-white">Start using your plan</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">We arrange the plan or run the setup session with you. We never ask for a password, PIN or one-time code.</p>
            </li>
          </ol>

          <div className="mt-7 flex flex-wrap gap-3">
            <a href="/how-to-order" className="inline-flex items-center gap-2 rounded-xl bg-[#f4b942] px-5 py-3 text-sm font-bold text-[#07101f]">
              How to order <ArrowRight className="h-4 w-4" />
            </a>
            <a href="/support" className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-white">
              Support
            </a>
            <a href="/refund-policy" className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-white">
              Refund policy
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 md:px-8" data-testid="homepage-v2-why-aips">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f4b942]/10 text-[#f4b942]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight">Why buy from AIPS</h2>
            <p className="mt-4 leading-7 text-slate-300">An independent shop in Bangladesh for AI tools. You see the price first and talk to a person before you pay.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
              <Sparkles className="h-5 w-5 text-[#f4b942]" />
              <h3 className="mt-4 font-semibold text-white">Prices in Taka</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">Each listed plan shows its price, or says that we quote it on WhatsApp.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
              <CreditCard className="h-5 w-5 text-[#f4b942]" />
              <h3 className="mt-4 font-semibold text-white">You know what you get</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">The page says whether a plan is Personal, a Bundle or a Setup service, because they are not the same thing.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
              <CircleHelp className="h-5 w-5 text-[#f4b942]" />
              <h3 className="mt-4 font-semibold text-white">No password, PIN or code</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">We never ask for them. Payment details come only after your order is confirmed.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#0a1427]" data-testid="homepage-v2-learning-hub">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#f4b942]">Learn before you buy</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Decision-ready guides and comparisons</h2>
            <p className="mt-4 leading-7 text-slate-300">Use AIPS as a learning path when you are not ready to choose a product yet.</p>
          </div>
          <div className="mt-9 grid gap-4 lg:grid-cols-3">
            {LEARNING_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <a key={item.href} href={item.href} className="group rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition hover:-translate-y-0.5 hover:border-[#f4b942]/35">
                  <Icon className="h-5 w-5 text-[#f4b942]" />
                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">{item.eyebrow}</p>
                  <h3 className="mt-2 text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{item.description}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#f4b942]">
                    Open <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-20 md:px-8" data-testid="homepage-v2-faq">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#f4b942]">FAQ</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Questions that materially affect the buying decision</h2>
        </div>
        <div className="mt-9 divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025]">
          {faq.map((item) => (
            <details key={item.question} className="group p-5 sm:p-6">
              <summary className="cursor-pointer list-none pr-8 font-semibold text-white marker:content-none">
                {item.question}
              </summary>
              <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-300">{item.answer}</p>
            </details>
          ))}
        </div>
        <div className="mt-6 text-center">
          <a href="/faq" className="inline-flex items-center gap-2 text-sm font-semibold text-[#f4b942]">
            Open full FAQ <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#050b16]" data-testid="homepage-v2-final-cta">
        <div className="mx-auto max-w-5xl px-4 py-16 text-center md:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#f4b942]">Next step</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Choose with context, not just a price tag</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-300">Use the finder for a short list, open the learning hub if you need more context, or ask AIPS about the exact product and access arrangement you are considering.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="#finder" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#f4b942] px-6 py-3 font-bold text-[#07101f]">
              Find my AI tool <ArrowRight className="h-4 w-4" />
            </a>
            <a href="/guides" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/15 px-6 py-3 font-semibold text-white">
              Browse guides
            </a>
            {commerceEnabled && (
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/15 px-6 py-3 font-semibold text-white">
                Ask AIPS
              </a>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
