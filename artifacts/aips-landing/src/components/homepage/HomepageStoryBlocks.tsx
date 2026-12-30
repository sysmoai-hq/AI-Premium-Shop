// Below-the-fold story blocks for the home pages (/ and /bn): the drawn illustrations, the "Who are you?" segment
// block, the five-step "How an order works" block and the "Who is behind this" block.
//
// Source: the v2 design work (src/v2). Text below is copied from the v2 dictionaries (en.ts, bn.ts) and
// keeps their review status: every public string still needs owner review, every Bangla string a native
// reviewer. Nothing here is a price, a plan name, an access label, a count or a speed claim.
//
// Rules this file keeps:
// - Illustrations are drawn SVG with alt text that says so; no badge is printed on a picture. The segment
//   block carries one small muted line saying the drawn people are fictional (not a customer review).
// - "Who is behind this" shows only wording already used on the site. Name, city, photo and bio stay
//   hidden until the owner supplies approved facts (decision D3).
// - Motion is CSS only (transform, opacity, stroke offset), switched off for prefers-reduced-motion,
//   and every image has a reserved aspect ratio, so nothing moves the layout.
import { useRef } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { useRevealWithin } from "@/hooks/useScrollReveal";
import { AIPS_QUALIFIED_HELP_HREF } from "@/lib/whatsapp";

import { StoryNote, type StoryLocale } from "./HomepageStory";

const WHATSAPP_LINK = AIPS_QUALIFIED_HELP_HREF;

const COPY = {
  en: {
    heroAlt: "Illustration: a helper on a video call and a freelancer set up tools together while a checklist fills in.",
    segmentsEyebrow: "For every kind of work",
    segmentsTitle: "Who are you?",
    howTitle: "How an order works",
    howEyebrow: "Step by step",
    steps: [
      "Message us on WhatsApp with what you need.",
      "A person confirms the exact plan, price and what you get.",
      "You pay in Taka. Payment details are given on WhatsApp only after the order is confirmed.",
      "We arrange the plan or run the setup session with you.",
      "You can ask follow-up questions on WhatsApp.",
    ],
    noticeTitle: "Before you pay",
    noticeText:
      "Prices on this site are AI Premium Shop catalog prices and are confirmed for your exact order on WhatsApp. Availability, timing and any terms are confirmed there too. We never ask for a password, PIN or one-time code.",
    behindEyebrow: "About us",
    behindTitle: "Who is behind this",
    behindText: "AI Premium Shop helps people in Bangladesh get and use AI tools. A person confirms every order on WhatsApp.",
    behindAlt: "Illustration: a lamp lights a desk with a laptop; two chat bubbles with ticks sit above it.",
    aboutLink: "About AI Premium Shop",
    aboutHref: "/about",
    waAsk: "Ask on WhatsApp",
    segments: [
      { key: "students", title: "Students", text: "Study, research and write with the right help.", href: "/best-ai-for-students", scene: "scene-1-stuck" },
      { key: "freelancers", title: "Freelancers", text: "Deliver client work with a repeatable workflow.", href: "/best-ai-for-freelancers", scene: "scene-2-squeezed" },
      { key: "smb", title: "Small businesses", text: "A website, content and answers for customers.", href: "/best-ai-for-business", scene: "scene-6-growing" },
      { key: "creators", title: "Creators", text: "Plan, make and publish every month.", href: "/best-ai-for-creators", scene: "scene-5-delivered" },
      { key: "developers", title: "Developers", text: "Code, review and ship with an AI pair.", href: "/best-ai-for-developers", scene: "scene-3-discovery" },
      { key: "educators", title: "Teachers", text: "Prepare lessons and feedback responsibly.", href: "/guides/educators", scene: "scene-4-set-up" },
    ],
    sceneAlt: {
      "scene-1-stuck": "Illustration: late at night a young freelancer sits at one laptop with too many open tabs, head resting on one hand.",
      "scene-2-squeezed": "Illustration: a client message asks for a lower price and a faster delivery; two arrows point down while the freelancer leans back.",
      "scene-3-discovery": "Illustration: the freelancer finds a clear step-by-step workflow on screen and a helper appears in a small call window.",
      "scene-4-set-up": "Illustration: on a video call the helper and the freelancer set up the tools together; the checklist fills in.",
      "scene-5-delivered": "Illustration: the work is sent on time; a calm thumbs-up reply arrives from the client.",
      "scene-6-growing": "Illustration: a calmer week; a tidy desk, daylight, a plant that has grown, and room for the next job.",
    } as Record<string, string>,
  },
  bn: {
    heroAlt: "ইলাস্ট্রেশন: ভিডিও কলে একজন সহায়ক ও একজন ফ্রিল্যান্সার একসঙ্গে টুল সেটআপ করছেন, তালিকার কাজগুলো একে একে শেষ হচ্ছে।",
    segmentsEyebrow: "সব ধরনের কাজের জন্য",
    segmentsTitle: "আপনি কে?",
    howTitle: "অর্ডার যেভাবে হয়",
    howEyebrow: "ধাপে ধাপে",
    steps: [
      "কী দরকার তা WhatsApp-এ লিখে পাঠান।",
      "একজন মানুষ ঠিক কোন প্ল্যান, কত দাম ও কী পাবেন তা নিশ্চিত করেন।",
      "আপনি টাকায় পরিশোধ করেন। অর্ডার নিশ্চিত হওয়ার পরেই WhatsApp-এ পরিশোধের বিস্তারিত দেওয়া হয়।",
      "আমরা প্ল্যানের ব্যবস্থা করি অথবা আপনার সঙ্গে সেটআপ সেশন করি।",
      "পরে প্রশ্ন থাকলে WhatsApp-এ জিজ্ঞেস করতে পারেন।",
    ],
    noticeTitle: "টাকা দেওয়ার আগে",
    noticeText: "",
    behindEyebrow: "আমাদের কথা",
    behindTitle: "এর পেছনে কারা",
    behindText: "AI Premium Shop বাংলাদেশের মানুষকে AI টুল পেতে ও ব্যবহার করতে সাহায্য করে। প্রতিটি অর্ডার একজন মানুষ WhatsApp-এ নিশ্চিত করেন।",
    behindAlt: "ইলাস্ট্রেশন: একটি বাতি ল্যাপটপসহ টেবিলে আলো ফেলছে; ওপরে টিকচিহ্নসহ দুটি চ্যাট বাবল।",
    aboutLink: "AI Premium Shop সম্পর্কে",
    aboutHref: "/about",
    waAsk: "WhatsApp-এ জিজ্ঞেস করুন",
    segments: [
      { key: "students", title: "শিক্ষার্থী", text: "পড়াশোনা, গবেষণা ও লেখায় ঠিক সহায়তা।", href: "/students-bn", scene: "scene-1-stuck" },
      { key: "freelancers", title: "ফ্রিল্যান্সার", text: "ক্লায়েন্টের কাজ গুছিয়ে, একই নিয়মে শেষ করুন।", href: "/freelancers-bn", scene: "scene-2-squeezed" },
      { key: "smb", title: "ছোট ব্যবসা", text: "ওয়েবসাইট, কনটেন্ট আর ক্রেতার প্রশ্নের উত্তর।", href: "/smb-bn", scene: "scene-6-growing" },
      { key: "creators", title: "কনটেন্ট নির্মাতা", text: "প্রতি মাসে পরিকল্পনা, তৈরি ও প্রকাশ।", href: "/creators-bn", scene: "scene-5-delivered" },
      { key: "developers", title: "ডেভেলপার", text: "AI সঙ্গী নিয়ে কোড লিখুন, যাচাই করুন, প্রকাশ করুন।", href: "/developers-bn", scene: "scene-3-discovery" },
      { key: "educators", title: "শিক্ষক", text: "দায়িত্বের সঙ্গে পাঠ ও মতামত তৈরি করুন।", href: "/educators-bn", scene: "scene-4-set-up" },
    ],
    sceneAlt: {
      "scene-1-stuck": "ইলাস্ট্রেশন: গভীর রাতে একজন তরুণ ফ্রিল্যান্সার একটি ল্যাপটপের সামনে, অনেকগুলো ট্যাব খোলা, মাথা এক হাতে ভর করে আছে।",
      "scene-2-squeezed": "ইলাস্ট্রেশন: ক্লায়েন্টের বার্তায় কম দাম ও দ্রুত ডেলিভারি চাওয়া হয়েছে; দুটি তীর নিচে নামছে, ফ্রিল্যান্সার হেলান দিয়ে বসে আছেন।",
      "scene-3-discovery": "ইলাস্ট্রেশন: ফ্রিল্যান্সার পর্দায় ধাপে ধাপে একটি স্পষ্ট কাজের নিয়ম পেলেন, ছোট কল-উইন্ডোতে একজন সহায়ক দেখা দিলেন।",
      "scene-4-set-up": "ইলাস্ট্রেশন: ভিডিও কলে সহায়ক ও ফ্রিল্যান্সার একসঙ্গে টুল সেটআপ করছেন, তালিকার কাজগুলো একে একে শেষ হচ্ছে।",
      "scene-5-delivered": "ইলাস্ট্রেশন: কাজ সময়মতো পাঠানো হয়েছে; ক্লায়েন্টের কাছ থেকে শান্ত একটি থাম্বস-আপ উত্তর এসেছে।",
      "scene-6-growing": "ইলাস্ট্রেশন: একটি শান্ত সপ্তাহ; গোছানো টেবিল, দিনের আলো, বড় হয়ে ওঠা একটি গাছ, আর পরের কাজের জন্য জায়গা।",
    } as Record<string, string>,
  },
};

// The Bangla "Before you pay" sentence is kept in one place so it can be reviewed with the other strings.
COPY.bn.noticeText =
  "এই সাইটের দাম AI Premium Shop-এর তালিকার দাম; আপনার নির্দিষ্ট অর্ডারের দাম WhatsApp-এ নিশ্চিত করা হয়। পাওয়া যাবে কি না, সময় ও শর্তও সেখানেই নিশ্চিত করা হয়। আমরা কখনও পাসওয়ার্ড, পিন বা ওয়ান-টাইম কোড চাই না।";

/** One drawn scene as a framed print. Fixed aspect ratio: no layout shift. The alt text says it is an illustration. */
function Scene({ scene, alt, className = "", framed = true }: { scene: string; alt: string; className?: string; framed?: boolean }) {
  return (
    <figure className={`aips-print relative m-0 overflow-hidden bg-[#FBF6EC] ${framed ? "rounded-2xl ring-1 ring-white/10" : ""} ${className}`}>
      <img
        src={`/story/${scene}.svg`}
        alt={alt}
        width={400}
        height={300}
        loading="lazy"
        decoding="async"
        className="aips-print__img absolute inset-0 block h-full w-full object-cover object-[50%_35%]"
      />
    </figure>
  );
}

export function HomeSegments({ locale = "en", embedded = false }: { locale?: StoryLocale; embedded?: boolean }) {
  const c = COPY[locale];
  const root = useRef<HTMLElement>(null);
  useRevealWithin(root);
  return (
    <section ref={root} lang={locale} className={embedded ? "mb-20 md:mb-24" : "relative border-b border-white/10 bg-[#050912] px-4 py-16 md:px-8 lg:py-20"} aria-labelledby={`story-segments-${locale}`} data-testid="home-segments">
      <div className="mx-auto max-w-7xl">
        <div className="scroll-reveal">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#f4b942]">{c.segmentsEyebrow}</p>
          <h2 id={`story-segments-${locale}`} className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">{c.segmentsTitle}</h2>
        </div>
        <ul className="mt-9 grid list-none grid-cols-1 gap-3 p-0 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {c.segments.map((item, index) => (
            <li key={item.key} className="scroll-reveal" style={{ transitionDelay: `${Math.min(index, 5) * 60}ms` }}>
              <a
                href={item.href}
                className="aips-card group flex h-full flex-row overflow-hidden sm:flex-col rounded-2xl border border-white/10 bg-white/[0.035] transition duration-300 hover:-translate-y-1 hover:border-[#f4b942]/40 hover:bg-white/[0.06] focus-visible:-translate-y-1 focus-visible:border-[#f4b942]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4b942]"
              >
                <Scene scene={item.scene} alt={c.sceneAlt[item.scene]} framed={false} className="min-h-[120px] w-[46%] shrink-0 self-stretch sm:aspect-[16/10] sm:min-h-0 sm:w-full sm:self-auto" />
                <div className="flex flex-1 items-start justify-between gap-3 border-l border-white/10 p-3.5 sm:gap-4 sm:border-l-0 sm:border-t sm:p-5">
                  <div>
                    <h3 className="text-base font-bold text-white sm:text-lg">{item.title}</h3>
                    <p className="mt-1 text-sm leading-5 text-slate-400 sm:mt-1.5 sm:leading-6">{item.text}</p>
                  </div>
                  <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-600 transition group-hover:translate-x-1 group-hover:text-[#f4b942]" aria-hidden="true" />
                </div>
              </a>
            </li>
          ))}
        </ul>
        <StoryNote locale={locale} className="mt-5" />
      </div>
    </section>
  );
}

export function HomeHowItWorks({ locale = "en" }: { locale?: StoryLocale }) {
  const c = COPY[locale];
  const root = useRef<HTMLElement>(null);
  useRevealWithin(root);
  return (
    <section ref={root} lang={locale} id="how-an-order-works" className="relative border-y border-white/10 bg-[radial-gradient(circle_at_50%_0%,rgba(244,185,66,.08),transparent_40%),#07101a] px-4 py-16 md:px-8 lg:py-20" aria-labelledby={`story-how-${locale}`} data-testid="home-how-it-works">
      <div className="mx-auto max-w-7xl">
        <div className="scroll-reveal">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#f4b942]">{c.howEyebrow}</p>
          <h2 id={`story-how-${locale}`} className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">{c.howTitle}</h2>
        </div>
        <ol className="aips-steps scroll-reveal mt-10 grid list-none gap-3 p-0 lg:grid-cols-5 lg:gap-4">
          {c.steps.map((step, index) => (
            <li key={step} className="aips-step relative flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.035] p-4 lg:block lg:p-5" style={{ ["--i" as string]: index }}>
              <span className="aips-step__n flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#f4b942]/40 bg-[#f4b942]/10 text-sm font-bold text-[#ffd26f] lg:mb-4" aria-hidden="true">{index + 1}</span>
              <p className="text-sm leading-6 text-slate-200">{step}</p>
            </li>
          ))}
        </ol>
        <div className="scroll-reveal mt-6 flex flex-col gap-4 rounded-2xl border border-[#f4b942]/25 bg-[#f4b942]/[0.06] p-5 md:flex-row md:items-center md:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-bold text-[#ffd26f]">{c.noticeTitle}</p>
            <p className="mt-1 text-sm leading-6 text-slate-300">{c.noticeText}</p>
          </div>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            data-wa-tracked=""
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#008236] px-5 py-2.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#00954a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" /> {c.waAsk}
          </a>
        </div>
      </div>
    </section>
  );
}

export function HomeWhoBehind({ locale = "en", embedded = false }: { locale?: StoryLocale; embedded?: boolean }) {
  const c = COPY[locale];
  const root = useRef<HTMLElement>(null);
  useRevealWithin(root);
  return (
    <section ref={root} lang={locale} className={embedded ? "mb-20 md:mb-24" : "relative bg-[#050912] px-4 py-16 md:px-8 lg:py-20"} aria-labelledby={`story-behind-${locale}`} data-testid="home-who-behind">
      <div className="scroll-reveal mx-auto grid max-w-5xl items-center gap-8 rounded-[28px] border border-white/10 bg-white/[0.04] p-6 sm:p-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:p-10">
        <Scene scene="desk-lamp" alt={c.behindAlt} className="aspect-[4/3]" />
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#f4b942]">{c.behindEyebrow}</p>
          <h2 id={`story-behind-${locale}`} className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-white sm:text-3xl">{c.behindTitle}</h2>
          <p className="mt-4 text-base leading-7 text-slate-300">{c.behindText}</p>
          <a href={c.aboutHref} className="group mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-[#f4b942]/50 hover:text-[#ffd26f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4b942]">
            {c.aboutLink} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
