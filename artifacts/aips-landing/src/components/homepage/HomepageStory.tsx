// Entry points for the home page story work (v2 design: drawn illustrations and blocks).
//
// - HeroScene is small and sits in the first screen, so it is part of the page chunk.
// - The three blocks below the fold (Who are you?, How an order works, Who is behind this) live in
//   HomepageStoryBlocks and load as a separate chunk. Until it arrives, each block shows its own empty
//   section at about its final height, so the page does not jump and the first render stays light.
import { lazy, Suspense } from "react";
import heroSceneSvg from "./hero-scene.svg?raw";

export type StoryLocale = "en" | "bn";

const HERO_COPY = {
  en: {
    fiction: "The people in these drawings are fictional characters. This is not a customer review.",
    heroAlt: "Illustration: a helper on a video call and a freelancer set up tools together while a checklist fills in.",
  },
  bn: {
    fiction: "এই ছবির চরিত্ররা কাল্পনিক। এটি কোনো গ্রাহকের মতামত নয়।",
    heroAlt: "ইলাস্ট্রেশন: ভিডিও কলে একজন সহায়ক ও একজন ফ্রিল্যান্সার একসঙ্গে টুল সেটআপ করছেন, তালিকার কাজগুলো একে একে শেষ হচ্ছে।",
  },
};

/** One small muted line under a story: the drawn people are fictional and this is not a customer review. */
export function StoryNote({ locale = "en", className = "" }: { locale?: StoryLocale; className?: string }) {
  return <p className={`text-xs leading-5 text-slate-500 ${className}`}>{HERO_COPY[locale].fiction}</p>;
}

/** The animated hero scene: lamp glow, a checklist that completes, a live call dot, a slow float. CSS only. */
export function HeroScene({ locale = "en", flush = false }: { locale?: StoryLocale; flush?: boolean }) {
  const c = HERO_COPY[locale];
  return (
    <figure
      className={`aips-hero-scene relative m-0 ${flush ? "" : "mb-6"} overflow-hidden rounded-2xl bg-[#FBF6EC] ring-1 ring-white/10 shadow-[0_24px_60px_-34px_rgba(244,185,66,0.65)]`}
      style={{ aspectRatio: "4 / 3" }}
      data-testid="homepage-hero-scene"
    >
      {/* Static, bundled SVG from this repository (never user input). */}
      <div role="img" aria-label={c.heroAlt} className="h-full w-full [&>svg]:block [&>svg]:h-full [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: heroSceneSvg }} />
    </figure>
  );
}

/** One drawn scene as a small framed print (fixed aspect ratio, lazy image), labelled as an illustration. */
export function StoryPrint({ scene, alt, className = "", locale = "en" }: { scene: string; alt: string; className?: string; locale?: StoryLocale }) {
  return (
    <figure className={`aips-print relative m-0 overflow-hidden rounded-2xl border border-white/10 bg-[#FBF6EC] ${className}`} style={{ aspectRatio: "4 / 3" }}>
      <img src={`/story/${scene}.svg`} alt={alt} width={400} height={300} loading="lazy" decoding="async" className="block h-full w-full" />
      <figcaption className="pointer-events-none absolute bottom-1.5 left-1.5 rounded-full bg-[#0a0e27]/85 px-2 py-0.5 text-[10px] font-semibold leading-none text-[#ffd26f]">{HERO_COPY[locale].illustration}</figcaption>
    </figure>
  );
}

const Segments = lazy(() => import("./HomepageStoryBlocks").then((m) => ({ default: m.HomeSegments })));
const HowItWorks = lazy(() => import("./HomepageStoryBlocks").then((m) => ({ default: m.HomeHowItWorks })));
const WhoBehind = lazy(() => import("./HomepageStoryBlocks").then((m) => ({ default: m.HomeWhoBehind })));

interface BlockProps {
  locale?: StoryLocale;
  embedded?: boolean;
}

/** Empty stand-in with the block's approximate height (small screens, then 640 px and up). */
function Reserve({ embedded, small, large, wide }: { embedded?: boolean; small: number; large: number; wide?: number }) {
  return (
    <div
      aria-hidden="true"
      className={`aips-reserve ${embedded ? "mb-20 md:mb-24" : ""}`}
      style={{ ["--reserve-s" as string]: `${small}px`, ["--reserve-l" as string]: `${large}px`, ["--reserve-xl" as string]: `${wide ?? large}px` }}
    />
  );
}

export function HomeSegments({ locale = "en", embedded = false }: BlockProps) {
  return (
    <Suspense fallback={<Reserve embedded={embedded} small={locale === "bn" ? 915 : 1095} large={locale === "bn" ? 1200 : 1366} wide={locale === "bn" ? 895 : 1070} />}>
      <Segments locale={locale} embedded={embedded} />
    </Suspense>
  );
}

export function HomeHowItWorks({ locale = "en" }: BlockProps) {
  return (
    <Suspense fallback={<Reserve small={990} large={860} wide={600} />}>
      <HowItWorks locale={locale} />
    </Suspense>
  );
}

export function HomeWhoBehind({ locale = "en", embedded = false }: BlockProps) {
  return (
    <Suspense fallback={<Reserve embedded={embedded} small={locale === "bn" ? 560 : 665} large={locale === "bn" ? 740 : 880} wide={locale === "bn" ? 390 : 550} />}>
      <WhoBehind locale={locale} embedded={embedded} />
    </Suspense>
  );
}
