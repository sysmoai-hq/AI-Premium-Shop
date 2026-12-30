import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  ChevronDown,
  ChevronRight,
  Code2,
  GraduationCap,
  Image,
  Layout,
  LifeBuoy,
  Menu,
  MessageCircle,
  MessageSquare,
  Music,
  Newspaper,
  Package,
  Palette,
  Pen,
  Search,
  Sparkles,
  Users,
  Video,
  WalletCards,
  X,
} from "lucide-react";
import { PrimaryBrandLogo } from "@/components/PrimaryBrandLogo";
import { HOMEPAGE_V2 } from "@/generated/homepageV2";
import { BLOG_CATEGORIES } from "@/lib/blogTaxonomy";
import { taka } from "@/lib/catalogStats";
import { DIRECTORY_TOOL_COUNT } from "@/lib/directoryCount";
import { computeTopBrands } from "@/lib/topBrands";
import { AIPS_QUALIFIED_HELP_HREF } from "@/lib/whatsapp";
import { productPath } from "@/lib/productRoutes";
import { serviceBySlug, servicePriceLabel, trackServiceCrossSell } from "@/lib/services";
import productsData from "../../../data/catalog-lite.json";

const WHATSAPP_LINK = AIPS_QUALIFIED_HELP_HREF;
const RETIRED_PRODUCT_SLUGS = new Set(["replit-bangladesh"]);
const ACTIVE_PRODUCT_FAMILIES = new Set(
  productsData.products.filter((product) => !RETIRED_PRODUCT_SLUGS.has(product.slug)).map((product) => product.slug),
).size;
const PAYMENT_LABELS = HOMEPAGE_V2.payments.map((payment) => payment.label);

type MenuKey = "products" | "bundles" | "solutions" | "learn";
type LiteProduct = (typeof productsData.products)[number];

const CATEGORY_DEFS = [
  { id: "ai-assistant", label: "AI Chat & Assistants", href: "/ai-assistant", icon: MessageSquare, note: "Chat, reasoning, research and general assistants" },
  { id: "ai-image", label: "AI Image & Design", href: "/ai-image", icon: Image, note: "Image generation, editing and creative assets" },
  { id: "ai-video", label: "AI Video", href: "/ai-video", icon: Video, note: "Video generation, avatars, editing and production" },
  { id: "ai-voice-music", label: "AI Voice & Music", href: "/ai-voice-music", icon: Music, note: "Voice, speech, audio and music creation" },
  { id: "ai-code", label: "AI Code & Development", href: "/ai-code", icon: Code2, note: "Coding copilots, IDE agents and app builders" },
  { id: "ai-workspace", label: "AI Workspace", href: "/ai-workspace", icon: Layout, note: "Productivity, documents, meetings and operations" },
  { id: "ai-writing", label: "AI Writing & SEO", href: "/ai-writing", icon: Pen, note: "Writing, rewriting, marketing and search workflows" },
  { id: "ai-design", label: "AI Design & Creative", href: "/ai-design", icon: Palette, note: "Design systems, graphics and creative production" },
  { id: "bundles", label: "Bundles & Services", href: "/bundles", icon: Package, note: "Multi-tool packages, setup and implementation" },
] as const;

type CategoryId = (typeof CATEGORY_DEFS)[number]["id"];

const CATEGORY_SUBCATEGORIES: Record<CategoryId, readonly { label: string; href: string }[]> = {
  "ai-assistant": [
    { label: "Research & reasoning", href: "/products?category=ai-assistant&q=research" },
    { label: "PDF & document chat", href: "/products?category=ai-assistant&q=pdf-chat" },
    { label: "Citations", href: "/products?category=ai-assistant&q=citations" },
    { label: "Math & learning", href: "/products?category=ai-assistant&q=math" },
  ],
  "ai-image": [
    { label: "Image generation", href: "/products?category=ai-image&q=image-gen" },
    { label: "Image editing", href: "/products?category=ai-image&q=image-edit" },
    { label: "Logo creation", href: "/products?category=ai-image&q=logo" },
    { label: "Templates", href: "/products?category=ai-image&q=templates" },
  ],
  "ai-video": [
    { label: "Video generation", href: "/products?category=ai-video&q=video-gen" },
    { label: "AI avatars", href: "/products?category=ai-video&q=avatar" },
    { label: "Video editing", href: "/products?category=ai-video&q=video-edit" },
    { label: "Image-to-video", href: "/products?category=ai-video&q=image-to-video" },
  ],
  "ai-voice-music": [
    { label: "Text to speech", href: "/products?category=ai-voice-music&q=tts" },
    { label: "Music generation", href: "/products?category=ai-voice-music&q=music-gen" },
    { label: "Voice workflows", href: "/products?category=ai-voice-music&q=voice" },
    { label: "Subtitles", href: "/products?category=ai-voice-music&q=subtitles" },
  ],
  "ai-code": [
    { label: "Coding copilots", href: "/products?category=ai-code&q=code" },
    { label: "AI agents", href: "/products?category=ai-code&q=agents" },
    { label: "Automation", href: "/products?category=ai-code&q=automation" },
    { label: "No-code builders", href: "/products?category=ai-code&q=no-code" },
  ],
  "ai-workspace": [
    { label: "Meetings", href: "/products?category=ai-workspace&q=meetings" },
    { label: "Email", href: "/products?category=ai-workspace&q=email" },
    { label: "Automation", href: "/products?category=ai-workspace&q=automation" },
    { label: "Support", href: "/products?category=ai-workspace&q=support" },
  ],
  "ai-writing": [
    { label: "SEO", href: "/products?category=ai-writing&q=seo" },
    { label: "Keyword research", href: "/products?category=ai-writing&q=keywords" },
    { label: "Academic writing", href: "/products?category=ai-writing&q=academic-writing" },
    { label: "Writing", href: "/products?category=ai-writing&q=writing" },
  ],
  "ai-design": [
    { label: "Design", href: "/products?category=ai-design&q=design" },
    { label: "Templates", href: "/products?category=ai-design&q=templates" },
    { label: "Web design", href: "/products?category=ai-design&q=web-design" },
    { label: "Logo creation", href: "/products?category=ai-design&q=logo" },
  ],
  bundles: [
    { label: "Business bundles", href: "/products?category=bundles&for=business" },
    { label: "Automation bundles", href: "/products?category=bundles&q=automation" },
    { label: "Setup & services", href: "/bundles" },
    { label: "All bundle plans", href: "/products?category=bundles" },
  ],
};

const SOLUTIONS = [
  { label: "Students", href: "/best-ai-for-students", icon: GraduationCap, note: "Study, research and exam workflows" },
  { label: "Freelancers", href: "/best-ai-for-freelancers", icon: Users, note: "Proposals, client delivery and productivity" },
  { label: "Creators", href: "/best-ai-for-creators", icon: Palette, note: "Content, visuals, video and publishing" },
  { label: "Business", href: "/best-ai-for-business", icon: Building2, note: "Operations, teams and automation" },
  { label: "Developers", href: "/best-ai-for-developers", icon: Code2, note: "Build, debug and ship faster" },
  { label: "Job Seekers", href: "/best-ai-for-job-seekers", icon: Briefcase, note: "CV, interview and career workflows" },
] as const;

const LEARN_LINKS = [
  { label: "AI Tools Directory", href: "/ai-tools", icon: Search, note: "Every tool by category and need" },
  { label: "All Guides", href: "/guides", icon: BookOpen, note: "Practical AI workflows by audience" },
  { label: "AI Blog", href: "/blog", icon: Newspaper, note: "Research, comparisons and buying guidance" },
  { label: "Pricing", href: "/pricing", icon: WalletCards, note: "Compare current public plan records" },
  { label: "Support", href: "/support", icon: LifeBuoy, note: "Help before and after choosing" },
] as const;

const SEO_DEEP_LINKS = [
  { label: "AI tools under BDT 500", href: "/ai-under-500" },
  { label: "AI tools under BDT 1,000", href: "/ai-under-1000" },
  { label: "AI tools under BDT 3,000", href: "/ai-under-3000" },
  { label: "ChatGPT vs Claude", href: "/chatgpt-vs-claude" },
  { label: "ChatGPT vs Gemini", href: "/chatgpt-vs-gemini" },
  { label: "Copilot vs Cursor", href: "/copilot-vs-cursor" },
  { label: "Midjourney vs Ideogram", href: "/midjourney-vs-ideogram" },
  { label: "Best AI subscription 2026", href: "/best-ai-subscription-2026" },
] as const;

const FOOTER_PRODUCT_LINKS = [
  { label: "ChatGPT", href: "/chatgpt-plans-bangladesh" },
  { label: "Claude", href: "/claude-pro-bangladesh" },
  { label: "Midjourney", href: "/midjourney-bangladesh" },
  { label: "Google AI Pro", href: "/gemini-advanced-bangladesh" },
  { label: "GitHub Copilot", href: "/github-copilot-bangladesh" },
  { label: "All products", href: "/products" },
] as const;

function isActiveProduct(product: LiteProduct) {
  return !RETIRED_PRODUCT_SLUGS.has(product.slug);
}

function activeCategoryStats(categoryId: CategoryId) {
  const records = productsData.products.filter((product) => isActiveProduct(product) && product.category === categoryId);
  const publicPrices = records
    .filter((product) => !product.requestPrice && product.price != null)
    .map((product) => product.price as number);
  return {
    productCount: new Set(records.map((product) => product.slug)).size,
    fromPrice: publicPrices.length ? Math.min(...publicPrices) : null,
  };
}

function uniqueCheapestProducts(categoryId: CategoryId, limit = 8): LiteProduct[] {
  const cheapest = new Map<string, LiteProduct>();
  for (const product of productsData.products) {
    if (!isActiveProduct(product) || product.category !== categoryId) continue;
    const current = cheapest.get(product.slug);
    if (!current || (product.price ?? Number.POSITIVE_INFINITY) < (current.price ?? Number.POSITIVE_INFINITY)) {
      cheapest.set(product.slug, product);
    }
  }
  return Array.from(cheapest.values())
    .sort((a, b) => (a.price ?? Number.POSITIVE_INFINITY) - (b.price ?? Number.POSITIVE_INFINITY))
    .slice(0, limit);
}

function categorySearchText(category: string) {
  const definition = CATEGORY_DEFS.find((item) => item.id === category);
  const tasks = CATEGORY_SUBCATEGORIES[category as CategoryId] ?? [];
  return `${definition?.label ?? ""} ${definition?.note ?? ""} ${tasks.map((task) => task.label).join(" ")}`.toLowerCase();
}

function searchScore(product: LiteProduct, normalized: string) {
  const name = product.name.toLowerCase();
  const brand = product.brand.toLowerCase();
  const tier = (product.tier ?? "").toLowerCase();
  if (name === normalized || brand === normalized) return 0;
  if (name.startsWith(normalized) || brand.startsWith(normalized)) return 1;
  if (`${name} ${brand} ${tier}`.includes(normalized)) return 2;
  if (categorySearchText(product.category).includes(normalized)) return 3;
  return Number.POSITIVE_INFINITY;
}

function uniqueSearchResults(query: string): LiteProduct[] {
  const normalized = query.trim().toLowerCase();
  if (normalized.length < 2) return [];
  const best = new Map<string, { product: LiteProduct; score: number }>();
  for (const product of productsData.products) {
    if (!isActiveProduct(product)) continue;
    const score = searchScore(product, normalized);
    if (!Number.isFinite(score)) continue;
    const current = best.get(product.slug);
    const productPrice = product.price ?? Number.POSITIVE_INFINITY;
    const currentPrice = current?.product.price ?? Number.POSITIVE_INFINITY;
    if (!current || score < current.score || (score === current.score && productPrice < currentPrice)) {
      best.set(product.slug, { product, score });
    }
  }
  return Array.from(best.values())
    .sort((a, b) => a.score - b.score || (a.product.price ?? Number.POSITIVE_INFINITY) - (b.product.price ?? Number.POSITIVE_INFINITY) || a.product.name.localeCompare(b.product.name))
    .slice(0, 8)
    .map(({ product }) => product);
}

function formatPrice(product: LiteProduct) {
  return product.requestPrice || product.price == null ? "Check current price" : taka(product.price);
}

function NavButton({ id, label, openMenu, setOpenMenu }: {
  id: MenuKey;
  label: string;
  openMenu: MenuKey | null;
  setOpenMenu: (value: MenuKey | null) => void;
}) {
  const reduced = useReducedMotion();
  const open = openMenu === id;
  return (
    <button
      type="button"
      aria-haspopup="true"
      aria-expanded={open}
      onMouseEnter={() => setOpenMenu(id)}
      onFocus={() => setOpenMenu(id)}
      onClick={() => setOpenMenu(open ? null : id)}
      className={`group inline-flex items-center gap-1.5 rounded-xl px-2 py-2 text-sm font-semibold transition xl:px-3.5 ${open ? "bg-white/[0.07] text-[#ffd26f]" : "text-slate-300 hover:bg-white/[0.05] hover:text-white"}`}
    >
      {label}
      <motion.span
        animate={reduced ? undefined : { rotate: open ? 180 : 0 }}
        style={reduced ? { transform: open ? "rotate(180deg)" : "rotate(0deg)" } : undefined}
        transition={{ duration: 0.18 }}
        className="inline-flex"
      >
        <ChevronDown className="h-3.5 w-3.5" />
      </motion.span>
    </button>
  );
}

function ProductMegaMenu({ onKeepOpen }: { onKeepOpen: () => void }) {
  const reduced = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<CategoryId>(CATEGORY_DEFS[0].id);
  const current = CATEGORY_DEFS.find((category) => category.id === activeCategory) ?? CATEGORY_DEFS[0];
  const products = useMemo(() => uniqueCheapestProducts(activeCategory, 8), [activeCategory]);
  const stats = activeCategoryStats(activeCategory);
  const subcategories = CATEGORY_SUBCATEGORIES[activeCategory];

  return (
    <div data-testid="mega-products" onMouseEnter={onKeepOpen} className="mx-auto grid max-h-[calc(100dvh-5rem)] max-w-7xl grid-cols-[280px_minmax(0,1fr)_260px] gap-6 overflow-y-auto overscroll-contain px-6 py-6">
      <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-2">
        <div className="px-3 pb-2 pt-2 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">Browse categories</div>
        {CATEGORY_DEFS.map((category) => {
          const Icon = category.icon;
          const categoryInfo = activeCategoryStats(category.id);
          const active = category.id === activeCategory;
          return (
            <a
              key={category.id}
              href={category.href}
              data-testid={`mega-category-${category.id}`}
              onMouseEnter={() => setActiveCategory(category.id)}
              onFocus={() => setActiveCategory(category.id)}
              className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 transition ${active ? "bg-[#f4b942]/10 text-white" : "text-slate-300 hover:bg-white/[0.05] hover:text-white"}`}
            >
              <span className={`flex h-8 w-8 items-center justify-center rounded-lg border ${active ? "border-[#f4b942]/30 bg-[#f4b942]/10 text-[#ffd26f]" : "border-white/8 bg-white/[0.03] text-slate-400 group-hover:text-slate-300"}`}>
                <Icon className="h-4 w-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold">{category.label}</span>
                <span className="block text-[11px] text-slate-400">{categoryInfo.productCount} tools</span>
              </span>
              <ChevronRight className={`h-4 w-4 ${active ? "text-[#f4b942]" : "text-slate-600"}`} />
            </a>
          );
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeCategory}
          initial={reduced ? false : { opacity: 0, x: 8 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduced ? undefined : { opacity: 0, x: -6 }}
          transition={{ duration: 0.14, ease: "easeOut" }}
          className="min-w-0"
        >
          <div className="flex items-start justify-between gap-5 border-b border-white/10 pb-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#f4b942]">Category explorer</p>
              <h3 data-testid="mega-active-category-title" className="mt-1 text-xl font-bold text-white">{current.label}</h3>
              <p className="mt-1 text-sm text-slate-400">{current.note}</p>
            </div>
            <a href={current.href} className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/10 px-3 py-2 text-xs font-bold text-white transition hover:border-[#f4b942]/40 hover:text-[#ffd26f]">
              View category <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2" aria-label={`${current.label} subcategories`}>
            <span className="mr-1 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">Explore tasks</span>
            {subcategories.map((subcategory) => (
              <a
                key={subcategory.href}
                data-testid="mega-subcategory-link"
                href={subcategory.href}
                className="rounded-full border border-white/10 bg-white/[0.025] px-2.5 py-1.5 text-[11px] font-semibold text-slate-300 transition hover:border-[#f4b942]/35 hover:bg-[#f4b942]/[0.06] hover:text-white"
              >
                {subcategory.label}
              </a>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 xl:grid-cols-4">
            {products.map((product) => (
              <a
                key={product.slug}
                data-testid="mega-product-link"
                href={productPath(product.slug)}
                className="group rounded-xl border border-white/8 bg-white/[0.025] p-3 transition hover:-translate-y-0.5 hover:border-[#f4b942]/30 hover:bg-[#f4b942]/[0.055]"
              >
                <p className="truncate text-[11px] font-semibold uppercase tracking-wide text-slate-400">{product.brand}</p>
                <p className="mt-1 line-clamp-2 text-sm font-semibold leading-5 text-white">{product.name}</p>
                <div className="mt-3 flex items-center justify-between gap-2 text-xs">
                  <span className="truncate text-slate-400">{product.tier ?? "Plan"}</span>
                  <span className="shrink-0 font-bold text-[#f4b942]">{formatPrice(product)}</span>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-white/8 bg-white/[0.02] px-4 py-3 text-xs text-slate-400">
            <span>{stats.productCount} active tool families in this category</span>
            {stats.fromPrice != null && <span>Public plans from {taka(stats.fromPrice)}</span>}
            <a href="/products" className="ml-auto font-bold text-[#f4b942] hover:text-[#ffd26f]">Browse the full catalog</a>
          </div>
        </motion.div>
      </AnimatePresence>

      <aside className="rounded-2xl border border-white/10 bg-[linear-gradient(180deg,rgba(244,185,66,.075),rgba(255,255,255,.02))] p-4">
        <div className="flex items-center gap-2 text-sm font-bold text-white"><Sparkles className="h-4 w-4 text-[#f4b942]" /> Find by outcome</div>
        <p className="mt-2 text-xs leading-5 text-slate-400">Start with the work you need done, then compare the relevant tools.</p>
        <div className="mt-4 space-y-1">
          {SOLUTIONS.map((solution) => {
            const Icon = solution.icon;
            return (
              <a key={solution.href} href={solution.href} className="group flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm font-semibold text-slate-300 transition hover:bg-white/[0.055] hover:text-white">
                <Icon className="h-4 w-4 text-slate-400 group-hover:text-[#f4b942]" />
                {solution.label}
                <ChevronRight className="ml-auto h-3.5 w-3.5 text-slate-600" />
              </a>
            );
          })}
        </div>
      </aside>
    </div>
  );
}

function BundlesMegaMenu({ onKeepOpen }: { onKeepOpen: () => void }) {
  const bundles = uniqueCheapestProducts("bundles", 8);
  return (
    <div onMouseEnter={onKeepOpen} className="mx-auto max-h-[calc(100dvh-5rem)] max-w-5xl overflow-y-auto overscroll-contain px-6 py-6">
      <div className="flex items-end justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#f4b942]">Bundles & services</p>
          <h3 className="mt-1 text-xl font-bold text-white">Combine tools or get implementation help</h3>
        </div>
        <a href="/bundles" className="text-sm font-bold text-[#f4b942]">View all bundles →</a>
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
        {bundles.map((bundle) => (
          <a key={bundle.slug} href={productPath(bundle.slug)} className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 transition hover:-translate-y-0.5 hover:border-[#f4b942]/30 hover:bg-white/[0.045]">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-400">{bundle.brand}</p>
            <p className="mt-1 text-sm font-semibold text-white">{bundle.name}</p>
            <p className="mt-4 text-sm font-extrabold text-[#f4b942]">{formatPrice(bundle)}</p>
          </a>
        ))}
      </div>
    </div>
  );
}

function SolutionsMegaMenu({ onKeepOpen }: { onKeepOpen: () => void }) {
  return (
    <div onMouseEnter={onKeepOpen} className="mx-auto max-h-[calc(100dvh-5rem)] max-w-5xl overflow-y-auto overscroll-contain px-6 py-6">
      <div className="grid grid-cols-3 gap-3">
        {SOLUTIONS.map((solution) => {
          const Icon = solution.icon;
          return (
            <a key={solution.href} href={solution.href} className="group rounded-2xl border border-white/10 bg-white/[0.025] p-4 transition hover:-translate-y-0.5 hover:border-[#f4b942]/30 hover:bg-[#f4b942]/[0.045]">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 group-hover:text-[#f4b942]"><Icon className="h-4 w-4" /></div>
              <h3 className="mt-3 font-bold text-white">{solution.label}</h3>
              <p className="mt-1 text-xs leading-5 text-slate-400">{solution.note}</p>
            </a>
          );
        })}
      </div>
    </div>
  );
}

function LearnMegaMenu({ onKeepOpen }: { onKeepOpen: () => void }) {
  return (
    <div onMouseEnter={onKeepOpen} className="mx-auto grid max-h-[calc(100dvh-5rem)] max-w-6xl grid-cols-2 gap-6 overflow-y-auto overscroll-contain px-6 py-6">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#f4b942]">Learn & compare</p>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {LEARN_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <a key={item.href} href={item.href} className="group rounded-2xl border border-white/10 bg-white/[0.025] p-4 transition hover:border-[#f4b942]/30 hover:bg-white/[0.045]">
                <Icon className="h-4 w-4 text-slate-400 group-hover:text-[#f4b942]" />
                <p className="mt-2 text-sm font-bold text-white">{item.label}</p>
                <p className="mt-1 text-xs leading-5 text-slate-400">{item.note}</p>
              </a>
            );
          })}
        </div>
      </div>
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#f4b942]">Blog topics</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {BLOG_CATEGORIES.slice(0, 8).map((category) => (
            <a key={category.href} href={category.href} className="rounded-xl border border-white/8 bg-white/[0.02] px-3 py-2.5 text-sm font-semibold text-slate-300 transition hover:border-white/20 hover:text-white">
              {category.emoji} {category.label}
            </a>
          ))}
        </div>
        <div className="mt-3 flex gap-3 text-sm">
          <a href="/how-to-order" className="font-semibold text-slate-400 hover:text-white">How to order</a>
          <a href="/faq" className="font-semibold text-slate-400 hover:text-white">FAQ</a>
          <a href="/bn" className="font-semibold text-slate-400 hover:text-white">বাংলা</a>
        </div>
      </div>
    </div>
  );
}

function SearchOverlay({ onClose }: { onClose: () => void }) {
  const reduced = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const results = useMemo(() => uniqueSearchResults(query), [query]);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = Array.from(dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ) ?? []);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <motion.div
      data-testid="premium-search-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[90] overflow-y-auto bg-[#02050b]/90 px-4 pb-8 pt-20 backdrop-blur-2xl"
      onClick={onClose}
      role="presentation"
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="premium-search-title"
        aria-describedby="premium-search-description"
        initial={reduced ? { opacity: 0 } : { y: -14, opacity: 0 }}
        animate={reduced ? { opacity: 1 } : { y: 0, opacity: 1 }}
        className="mx-auto max-w-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id="premium-search-title" className="sr-only">Search AI Premium Shop</h2>
        <p id="premium-search-description" className="sr-only">Search the current public AI tool catalog by product, brand, category or task.</p>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            autoFocus
            type="search"
            aria-label="Search AI tools"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search ChatGPT, Claude, video, coding, design..."
            className="w-full rounded-2xl border border-white/15 bg-[#0a1322] py-4 pl-12 pr-12 text-base text-white outline-none transition placeholder:text-slate-600 focus:border-[#f4b942]/50"
          />
          <button onClick={onClose} aria-label="Close search" className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl text-slate-400 hover:bg-white/[0.06] hover:text-white"><X className="h-5 w-5" /></button>
        </div>
        <div className="mt-3 overflow-hidden rounded-2xl border border-white/10 bg-[#07101c] shadow-2xl" aria-live="polite">
          {query.trim().length < 2 ? (
            <div className="p-6 text-sm text-slate-400">
              <p>Search the current public catalog by tool, brand or task.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {["Research", "AI avatars", "Coding", "SEO", "Music"].map((term) => (
                  <button key={term} type="button" onClick={() => setQuery(term)} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-semibold text-slate-300 transition hover:border-[#f4b942]/30 hover:text-white">
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length ? (
            results.map((product) => (
              <a key={product.slug} href={productPath(product.slug)} className="flex items-center gap-4 border-b border-white/8 px-5 py-3.5 last:border-0 hover:bg-white/[0.04]">
                <div className="min-w-0 flex-1"><p className="truncate text-sm font-bold text-white">{product.name}</p><p className="mt-0.5 text-xs text-slate-400">{product.brand} · {product.category}</p></div>
                <span className="shrink-0 text-sm font-extrabold text-[#f4b942]">{formatPrice(product)}</span>
                <ChevronRight className="h-4 w-4 shrink-0 text-slate-600" />
              </a>
            ))
          ) : (
            <div className="p-6 text-sm text-slate-400">No catalog match. <a href="/products" className="font-bold text-[#f4b942]">Browse all products</a>.</div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

function MobileMenu({ close }: { close: () => void }) {
  const reduced = useReducedMotion();
  const [section, setSection] = useState<"products" | "solutions" | "learn" | null>("products");
  const [productCategory, setProductCategory] = useState<CategoryId | null>(CATEGORY_DEFS[0].id);
  const sections = [
    { id: "products" as const, label: "Products & categories" },
    { id: "solutions" as const, label: "Find by goal" },
    { id: "learn" as const, label: "Learn & support" },
  ];

  return (
    <motion.div
      id="premium-mobile-menu"
      initial={reduced ? false : { height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      exit={reduced ? undefined : { height: 0, opacity: 0 }}
      className="overflow-hidden border-t border-white/10 bg-[#060b13] lg:hidden"
    >
      <div className="max-h-[calc(100dvh-4.75rem)] overflow-y-auto overscroll-contain">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <div className="mb-3"><a href="/services" onClick={close} className="block rounded-xl border border-white/10 px-4 py-3 text-center text-sm font-bold text-white">AI services (setup, training, workshops)</a></div>
          {sections.map((item) => (
            <div key={item.id} className="border-b border-white/8 last:border-0">
              <button type="button" onClick={() => setSection(section === item.id ? null : item.id)} className="flex w-full items-center justify-between py-3 text-left text-sm font-bold text-white" aria-expanded={section === item.id}>
                {item.label}
                <motion.span
                  animate={reduced ? undefined : { rotate: section === item.id ? 180 : 0 }}
                  style={reduced ? { transform: section === item.id ? "rotate(180deg)" : "rotate(0deg)" } : undefined}
                >
                  <ChevronDown className="h-4 w-4 text-slate-400" />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {section === item.id && (
                  <motion.div
                    initial={reduced ? false : { height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={reduced ? undefined : { height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    {item.id === "products" && (
                      <div className="grid gap-1 pb-3">
                        {CATEGORY_DEFS.map((category) => {
                          const open = productCategory === category.id;
                          const panelId = `mobile-category-${category.id}`;
                          return (
                            <div key={category.href} className="rounded-xl border border-white/[0.06] bg-white/[0.015]">
                              <div className="flex items-stretch gap-1">
                                <a href={category.href} onClick={close} className="flex min-w-0 flex-1 items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-300 hover:bg-white/[0.05] hover:text-white">
                                  <span className="truncate">{category.label}</span>
                                  <span className="ml-3 shrink-0 text-xs text-slate-400">{activeCategoryStats(category.id).productCount}</span>
                                </a>
                                <button
                                  type="button"
                                  aria-label={`${open ? "Hide" : "Show"} ${category.label} tasks`}
                                  aria-expanded={open}
                                  aria-controls={panelId}
                                  onClick={() => setProductCategory(open ? null : category.id)}
                                  className="flex w-11 shrink-0 items-center justify-center rounded-xl text-slate-400 hover:bg-white/[0.05] hover:text-white"
                                >
                                  <motion.span
                                    animate={reduced ? undefined : { rotate: open ? 180 : 0 }}
                                    style={reduced ? { transform: open ? "rotate(180deg)" : "rotate(0deg)" } : undefined}
                                  >
                                    <ChevronDown className="h-4 w-4" />
                                  </motion.span>
                                </button>
                              </div>
                              <AnimatePresence initial={false}>
                                {open && (
                                  <motion.div
                                    id={panelId}
                                    initial={reduced ? false : { height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={reduced ? undefined : { height: 0, opacity: 0 }}
                                    className="overflow-hidden"
                                  >
                                    <div className="flex flex-wrap gap-1.5 px-3 pb-3 pt-1">
                                      <a href={category.href} onClick={close} className="rounded-full border border-[#f4b942]/25 bg-[#f4b942]/[0.06] px-2.5 py-1.5 text-[11px] font-bold text-[#ffd26f]">View all</a>
                                      {CATEGORY_SUBCATEGORIES[category.id].map((task) => (
                                        <a key={task.href} data-testid="mobile-subcategory-link" href={task.href} onClick={close} className="rounded-full border border-white/10 bg-white/[0.025] px-2.5 py-1.5 text-[11px] font-semibold text-slate-300 hover:border-[#f4b942]/30 hover:text-white">
                                          {task.label}
                                        </a>
                                      ))}
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          );
                        })}
                      </div>
                    )}
                    {item.id === "solutions" && (
                      <div className="grid gap-1 pb-3 sm:grid-cols-2">
                        {SOLUTIONS.map((solution) => (
                          <a key={solution.href} href={solution.href} onClick={close} className="rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-300 hover:bg-white/[0.05] hover:text-white">{solution.label}</a>
                        ))}
                      </div>
                    )}
                    {item.id === "learn" && (
                      <div className="grid gap-1 pb-3 sm:grid-cols-2">
                        {[...LEARN_LINKS, { label: "বাংলা", href: "/bn", icon: BookOpen, note: "Bangla resources" }].map((link) => (
                          <a key={link.href} href={link.href} onClick={close} className="rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-300 hover:bg-white/[0.05] hover:text-white">{link.label}</a>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
          <a href="/ai-tools" onClick={close} className="mt-3 block rounded-xl border border-[#f4b942]/30 px-4 py-3 text-center text-sm font-bold text-[#f4b942]">AI Tools Directory</a>
          <div className="mt-2 grid grid-cols-2 gap-2"><a href="/pricing" onClick={close} className="rounded-xl border border-white/10 px-4 py-3 text-center text-sm font-bold text-white">Pricing</a><a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" onClick={close} className="rounded-xl bg-[#19a55a] px-4 py-3 text-center text-sm font-bold text-white">Ask on WhatsApp</a></div>
        </div>
      </div>
    </motion.div>
  );
}

function PremiumNavigation() {
  const reduced = useReducedMotion();
  const [openMenu, setOpenMenuState] = useState<MenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);

  const setOpenMenu = (menu: MenuKey | null) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenuState(menu);
  };
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMenuState(null), 160);
  };
  const openSearch = () => {
    setOpenMenuState(null);
    setMobileOpen(false);
    setSearchOpen(true);
  };
  const closeSearch = () => {
    setSearchOpen(false);
    window.setTimeout(() => searchButtonRef.current?.focus(), 0);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenuState(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen && !searchOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen, searchOpen]);

  return (
    <>
      <div className="border-b border-white/10 bg-[#03070d]"><div className="mx-auto flex max-w-7xl items-center justify-center gap-2 overflow-hidden px-4 py-2 text-center text-[10px] font-bold uppercase tracking-[0.13em] text-slate-400 sm:text-[11px]"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,.8)]" />{ACTIVE_PRODUCT_FAMILIES} active AI tool families · <a href="/ai-tools" data-testid="topbar-directory-link" className="underline decoration-white/25 underline-offset-2 hover:text-white">{DIRECTORY_TOOL_COUNT} tools in the AI Directory</a> · BDT pricing{PAYMENT_LABELS.length ? ` · ${PAYMENT_LABELS.join(" · ")}` : ""}</div></div>

      <header data-testid="premium-homepage-nav" onMouseLeave={scheduleClose} className="sticky top-0 z-[70] border-b border-white/10 bg-[#050912]/88 backdrop-blur-2xl supports-[backdrop-filter]:bg-[#050912]/76">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 md:px-8">
          <a href="/" className="shrink-0" aria-label="AI Premium Shop home"><PrimaryBrandLogo size="small" layout="horizontal" decorative /></a>
          <nav aria-label="Primary" className="ml-4 hidden flex-1 items-center gap-1 lg:flex">
            <NavButton id="products" label="Products" openMenu={openMenu} setOpenMenu={setOpenMenu} />
            <NavButton id="bundles" label="Bundles" openMenu={openMenu} setOpenMenu={setOpenMenu} />
            <NavButton id="solutions" label="Solutions" openMenu={openMenu} setOpenMenu={setOpenMenu} />
            <NavButton id="learn" label="Learn" openMenu={openMenu} setOpenMenu={setOpenMenu} />
            <a href="/ai-tools" onMouseEnter={() => setOpenMenu(null)} className="whitespace-nowrap rounded-xl px-2 py-2 xl:px-3.5 text-sm font-semibold text-slate-300 transition hover:bg-white/[0.05] hover:text-white">AI Directory</a>
            <a href="/pricing" onMouseEnter={() => setOpenMenu(null)} className="rounded-xl px-3.5 py-2 text-sm font-semibold text-slate-300 transition hover:bg-white/[0.05] hover:text-white">Pricing</a>
            <a href="/services" onMouseEnter={() => setOpenMenu(null)} className="hidden rounded-xl px-3.5 py-2 text-sm font-semibold text-slate-300 transition hover:bg-white/[0.05] hover:text-white xl:block">Services</a>
          </nav>
          <div className="ml-auto flex items-center gap-1.5">
            <button ref={searchButtonRef} type="button" onClick={openSearch} aria-label="Search AI tools" className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-white/20 hover:bg-white/[0.06] hover:text-white"><Search className="h-4 w-4" /></button>
            <a href="/support" className="hidden rounded-xl px-3 py-2 text-sm font-semibold text-slate-300 hover:text-white xl:inline-flex">Support</a>
            <a href="/bn" className="hidden rounded-xl px-3 py-2 text-sm font-semibold text-slate-300 hover:text-white xl:inline-flex">বাংলা</a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="hidden items-center gap-2 rounded-xl bg-[#19a55a] px-4 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-emerald-950/20 transition hover:-translate-y-0.5 hover:bg-[#20b965] sm:inline-flex"><MessageCircle className="h-4 w-4" /> Ask AIPS</a>
            <button
              type="button"
              aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={mobileOpen}
              aria-controls="premium-mobile-menu"
              onClick={() => {
                setOpenMenuState(null);
                setSearchOpen(false);
                setMobileOpen((value) => !value);
              }}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {openMenu && (
            <motion.div initial={reduced ? false : { opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={reduced ? undefined : { opacity: 0, y: -8 }} transition={{ duration: 0.18, ease: "easeOut" }} className="absolute left-0 right-0 top-full hidden border-b border-white/10 bg-[#050912]/98 shadow-[0_30px_80px_rgba(0,0,0,.45)] backdrop-blur-2xl lg:block">
              {openMenu === "products" && <ProductMegaMenu onKeepOpen={() => setOpenMenu("products")} />}
              {openMenu === "bundles" && <BundlesMegaMenu onKeepOpen={() => setOpenMenu("bundles")} />}
              {openMenu === "solutions" && <SolutionsMegaMenu onKeepOpen={() => setOpenMenu("solutions")} />}
              {openMenu === "learn" && <LearnMegaMenu onKeepOpen={() => setOpenMenu("learn")} />}
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence>{mobileOpen && <MobileMenu close={() => setMobileOpen(false)} />}</AnimatePresence>
      </header>
      <AnimatePresence>{searchOpen && <SearchOverlay onClose={closeSearch} />}</AnimatePresence>
    </>
  );
}

const HOME_SERVICE_SLUGS = ["ai-workspace-setup-training", "team-ai-training-workshop", "landing-page-lead-funnel", "ai-customer-support-assistant"];

function CategoryArchitecture() {
  const reduced = useReducedMotion();
  const topBrands = computeTopBrands().filter((brand) => !brand.href.includes("replit-bangladesh")).slice(0, 12);

  return (
    <div className="bg-[#050912] text-white">
      <section aria-labelledby="home-services-title" data-testid="home-services" className="border-t border-white/10 px-4 py-14 md:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 id="home-services-title" className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Setup, training and websites, done for you</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">Scope and fee are confirmed on WhatsApp before you pay.</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {HOME_SERVICE_SLUGS.map((slug) => serviceBySlug(slug)).map((service) => service && (
              <li key={service.slug}>
                <a href={`/services/${service.slug}`} onClick={() => trackServiceCrossSell(service.slug, "home_services")} className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-[#f4b942]/40">
                  <span className="text-base font-semibold text-white">{service.name}</span>
                  <span className="mt-auto pt-3 text-sm font-bold text-[#f4b942]">{servicePriceLabel(service)}</span>
                </a>
              </li>
            ))}
          </ul>
          <a href="/services" className="mt-5 inline-flex min-h-11 items-center text-sm font-bold text-[#f4b942]">See all services →</a>
        </div>
      </section>
      <section aria-labelledby="browse-categories-title" className="border-t border-white/10 px-4 py-16 md:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#f4b942]">Explore by category</p><h2 id="browse-categories-title" className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Every major AI category, one clear path into the catalog.</h2><p className="mt-4 text-base leading-7 text-slate-400">These are real category destinations with direct internal links to the tools inside them—not decorative filters that disappear for crawlers.</p></div>
            <a href="/products" className="inline-flex items-center gap-2 text-sm font-bold text-[#f4b942]">All {ACTIVE_PRODUCT_FAMILIES} tool families <ArrowRight className="h-4 w-4" /></a>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORY_DEFS.map((category, index) => {
              const Icon = category.icon;
              const stats = activeCategoryStats(category.id);
              const preview = uniqueCheapestProducts(category.id, 3);
              return (
                <motion.a key={category.id} href={category.href} initial={reduced ? false : { opacity: 0, y: 18 }} whileInView={reduced ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, margin: "-70px" }} transition={{ duration: 0.45, delay: Math.min(index * 0.035, 0.2) }} whileHover={reduced ? undefined : { y: -4 }} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] p-5">
                  <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#f4b942]/0 blur-3xl transition duration-500 group-hover:bg-[#f4b942]/10" />
                  <div className="relative flex items-start gap-4"><div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-400 transition group-hover:border-[#f4b942]/30 group-hover:text-[#f4b942]"><Icon className="h-5 w-5" /></div><div className="min-w-0"><h3 className="font-bold text-white">{category.label}</h3><p className="mt-1 text-xs leading-5 text-slate-400">{category.note}</p></div><ChevronRight className="ml-auto h-4 w-4 shrink-0 text-slate-700 transition group-hover:translate-x-0.5 group-hover:text-[#f4b942]" /></div>
                  <div className="relative mt-4 flex flex-wrap gap-2 text-[11px] text-slate-400"><span className="rounded-full border border-white/8 px-2.5 py-1">{stats.productCount} tools</span>{stats.fromPrice != null && <span className="rounded-full border border-white/8 px-2.5 py-1">from {taka(stats.fromPrice)}</span>}</div>
                  <div className="relative mt-4 border-t border-white/8 pt-3 text-xs text-slate-400">{preview.map((item) => item.brand).filter((brand, i, arr) => arr.indexOf(brand) === i).join(" · ")}</div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>

      <section className="overflow-hidden border-y border-white/10 bg-[#070d17] py-10">
        <div className="mx-auto max-w-7xl px-4 md:px-8"><div className="mb-5 flex items-center justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#f4b942]">Popular brand routes</p><h2 className="mt-1 text-xl font-bold">Fast paths into the catalog</h2></div><a href="/pricing" className="text-sm font-bold text-slate-400 hover:text-white">Compare pricing →</a></div></div>
        <motion.div
          aria-label="Popular AI brands"
          initial={reduced ? false : { opacity: 0, y: 12 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-4 pb-2 md:px-8"
        >
          {topBrands.map((brand) => <a key={brand.name} href={brand.href} className="flex min-w-44 snap-start items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.025] px-4 py-3 transition hover:-translate-y-0.5 hover:border-[#f4b942]/30 hover:bg-white/[0.045]"><span className="text-sm font-bold text-white">{brand.name}</span><span className="text-xs font-bold text-[#f4b942]">{brand.price}</span></a>)}
        </motion.div>
      </section>

      <section className="px-4 py-16 md:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#f4b942]">How to choose</p><h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">A simple path from discovery to the right product page.</h2><p className="mt-4 text-base leading-7 text-slate-400">The homepage can be cinematic without hiding the information needed for a buying decision.</p></div>
            <div className="grid gap-3 sm:grid-cols-3">
              {[["01", "Choose the job", "Start with a category, goal, budget or comparison instead of guessing a brand."], ["02", "Check the exact plan", "Read the product page for the current access model, public price and governed details."], ["03", "Use the buying path", "Continue through the current order or support route only after the plan fits your needs."]].map(([number, title, copy]) => (
                <motion.div key={number} whileHover={reduced ? undefined : { y: -4 }} className="rounded-2xl border border-white/10 bg-white/[0.025] p-5"><p className="text-xs font-extrabold tracking-[0.16em] text-[#f4b942]">{number}</p><h3 className="mt-3 font-bold text-white">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{copy}</p></motion.div>
              ))}
            </div>
          </div>
          <div className="mt-10 rounded-3xl border border-white/10 bg-[linear-gradient(135deg,rgba(244,185,66,.06),rgba(255,255,255,.02))] p-5 sm:p-7">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between"><div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#f4b942]">Deeper discovery</p><h2 className="mt-2 text-2xl font-bold">Budget, comparison and guide pages should be one click away.</h2><p className="mt-2 text-sm leading-6 text-slate-400">These links help visitors self-select and make the site hierarchy explicit.</p></div><a href="/guides" className="inline-flex items-center gap-2 text-sm font-bold text-[#f4b942]">Explore all guides <ArrowRight className="h-4 w-4" /></a></div>
            <div className="mt-5 flex flex-wrap gap-2">{SEO_DEEP_LINKS.map((link) => <a key={link.href} href={link.href} className="rounded-full border border-white/10 bg-white/[0.025] px-3.5 py-2 text-sm font-semibold text-slate-300 transition hover:border-[#f4b942]/30 hover:text-white">{link.label}</a>)}</div>
          </div>
        </div>
      </section>
    </div>
  );
}

function PremiumFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#03060b] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <PrimaryBrandLogo size="small" layout="horizontal" decorative />
            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">AI tool discovery, comparison and local buying guidance for Bangladesh. Check the relevant product page for current access and commercial details before purchase.</p>
            {PAYMENT_LABELS.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold" aria-label="Current payment methods">
                {PAYMENT_LABELS.map((label) => <span key={label} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-slate-300">{label}</span>)}
              </div>
            )}
          </div>
          <div><h2 className="text-sm font-bold">Popular products</h2><div className="mt-3 space-y-2">{FOOTER_PRODUCT_LINKS.map((link) => <a key={link.href} href={link.href} className="block text-sm text-slate-400 hover:text-white">{link.label}</a>)}</div></div>
          <div><h2 className="text-sm font-bold">Best AI for</h2><div className="mt-3 space-y-2">{SOLUTIONS.map((link) => <a key={link.href} href={link.href} className="block text-sm text-slate-400 hover:text-white">{link.label}</a>)}</div></div>
          <div><h2 className="text-sm font-bold">Explore</h2><div className="mt-3 space-y-2"><a href="/blog" className="block text-sm text-slate-400 hover:text-white">Blog</a><a href="/guides" className="block text-sm text-slate-400 hover:text-white">Guides</a><a href="/pricing" className="block text-sm text-slate-400 hover:text-white">Pricing</a><a href="/services" className="block text-sm text-slate-400 hover:text-white">AI services</a><a href="/support" className="block text-sm text-slate-400 hover:text-white">Support</a><a href="/how-to-order" className="block text-sm text-slate-400 hover:text-white">How to order</a><a href="/referral" className="block text-sm text-slate-400 hover:text-white">Referral</a><a href="/faq" className="block text-sm text-slate-400 hover:text-white">FAQ</a><a href="/bn" className="block text-sm text-slate-400 hover:text-white">বাংলা</a></div></div>
        </div>
        <div className="mt-9 flex flex-col gap-3 border-t border-white/8 pt-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between"><p>© 2026 AI Premium Shop</p><nav aria-label="Legal" className="flex flex-wrap gap-4"><a href="/privacy-policy" className="hover:text-white">Privacy</a><a href="/terms" className="hover:text-white">Terms</a><a href="/refund-policy" className="hover:text-white">Refund policy</a><a href="/contact" className="hover:text-white">Contact</a></nav></div>
      </div>
    </footer>
  );
}

export default function HomepagePremiumShell({ children }: { children: ReactNode }) {
  return (
    <div className="bg-[#050912]">
      <style>{`
        [data-testid="homepage-v2"] > div:first-of-type,
        [data-testid="homepage-v2"] > header,
        [data-testid="homepage-v2"] > footer { display: none !important; }
        [data-testid="homepage-v2"] { min-height: auto !important; }
      `}</style>
      <PremiumNavigation />
      {children}
      <CategoryArchitecture />
      <PremiumFooter />
    </div>
  );
}