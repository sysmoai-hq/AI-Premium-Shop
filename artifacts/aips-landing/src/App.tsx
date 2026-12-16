import { useState, useEffect, lazy, Suspense } from "react";
import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MessageCircle } from "lucide-react";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CookieBanner } from "@/components/CookieBanner";
import { BRAND_PAGE_SLUGS, productPath } from "@/lib/productRoutes";
import { ConciergeGate } from "@/components/ConciergeGate";
import LoadFailureBoundary from "@/components/LoadFailureBoundary";
import { CONCIERGE_AI_ENABLED } from "@/lib/conciergeAvailability";
import { ScrollToTop } from "@/components/ScrollToTop";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { FacebookPixel } from "@/components/FacebookPixel";
import informationalProductsData from "../data/informational-products.json";
import NotFound from "@/pages/not-found";

const ProductsPage = lazy(() => import("@/pages/ProductsPage"));
const CategoryPage = lazy(() => import("@/pages/CategoryPage"));
const AboutPage = lazy(() => import("@/pages/AboutPage"));
const ContactPage = lazy(() => import("@/pages/ContactPage"));
const FAQPage = lazy(() => import("@/pages/FAQPage"));
const PricingPage = lazy(() => import("@/pages/PricingPage"));
const ServicesPage = lazy(() => import("@/pages/ServicesPage"));
const ServiceDetailPage = lazy(() => import("@/pages/ServiceDetailPage"));
const RefundPolicyPage = lazy(() => import("@/pages/RefundPolicyPage"));
const TermsPage = lazy(() => import("@/pages/TermsPage"));
const PrivacyPolicyPage = lazy(() => import("@/pages/PrivacyPolicyPage"));
const GuidePage = lazy(() => import("@/pages/GuidePage"));
const ComparisonPage = lazy(() => import("@/pages/ComparisonPage"));
const BudgetPage = lazy(() => import("@/pages/BudgetPage"));
const BlogPage = lazy(() => import("@/pages/BlogPage"));
const BlogPostPage = lazy(() => import("@/pages/BlogPostPage"));
const BrandPage = lazy(() => import("@/pages/BrandPage"));
const SupportPage = lazy(() => import("@/pages/SupportPage"));
const HowToOrderPage = lazy(() => import("@/pages/HowToOrderPage"));
const ReferralPage = lazy(() => import("@/pages/ReferralPage"));
const GlobalServicesPage = lazy(() => import("@/pages/GlobalServicesPage"));
const BestAISubscriptionPage = lazy(() => import("@/pages/BestAISubscriptionPage"));
const ProductPage = lazy(() => import("@/pages/ProductPage"));
const AiDirectoryPage = lazy(() => import("@/pages/AiDirectoryPage"));
const AiDirectoryCategoryPage = lazy(() => import("@/pages/AiDirectoryCategoryPage"));
const AiDirectoryNeedPage = lazy(() => import("@/pages/AiDirectoryNeedPage"));
const ProviderRestrictedPage = lazy(() => import("@/pages/ProviderRestrictedPage"));
const HiggsfieldPage = lazy(() => import("@/pages/HiggsfieldPage"));
const GuidesIndexPage = lazy(() => import("@/pages/GuidesIndexPage"));
const StudentsGuide = lazy(() => import("@/pages/guides/StudentsGuide"));
const FreelancersGuide = lazy(() => import("@/pages/guides/FreelancersGuide"));
const CreatorsGuide = lazy(() => import("@/pages/guides/CreatorsGuide"));
const SMBGuide = lazy(() => import("@/pages/guides/SMBGuide"));
const EducatorsGuide = lazy(() => import("@/pages/guides/EducatorsGuide"));
const BanglaBN = lazy(() => import("@/pages/BanglaBN"));
const StudentsBN = lazy(() => import("@/pages/StudentsBN"));
const DevelopersBN = lazy(() => import("@/pages/DevelopersBN"));
const FreelancersBN = lazy(() => import("@/pages/FreelancersBN"));
const CreatorsBN = lazy(() => import("@/pages/CreatorsBN"));
const SMBBangla = lazy(() => import("@/pages/SMBBangla"));
const EducatorsBangla = lazy(() => import("@/pages/EducatorsBangla"));
const ToolBN = lazy(() => import("@/pages/ToolBN"));

const INFORMATIONAL_PRODUCT_SLUGS = new Set(
  ((informationalProductsData as { products?: Array<{ slug?: string }> }).products ?? [])
    .map((product) => product.slug)
    .filter((slug): slug is string => Boolean(slug)),
);
const INFORMATIONAL_PRODUCT_PATHS = new Set([...INFORMATIONAL_PRODUCT_SLUGS].map((slug) => productPath(slug)));

const WHATSAPP = "https://wa.me/8801865385348?text=Hi%2C%20I%20need%20help%20confirming%20a%20current%20AI%20plan%20before%20payment.";
const MOBILE_BAR_EXCLUDED_ROUTES = new Set([
  "/contact",
  "/support",
  "/how-to-order",
  "/faq",
  "/privacy",
  "/privacy-policy",
  "/refund-policy",
  "/terms",
]);

function MobileOrderBar() {
  const [visible, setVisible] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 280);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (MOBILE_BAR_EXCLUDED_ROUTES.has(location) || INFORMATIONAL_PRODUCT_PATHS.has(location)) return null;

  return (
    <aside
      aria-label="Plan help"
      className={`md:hidden fixed bottom-0 left-0 right-0 z-40 transition-transform duration-300 border-t border-white/10 ${visible ? "translate-y-0" : "translate-y-full"}`}
      style={{ backgroundColor: "#0a0e27", paddingBottom: "env(safe-area-inset-bottom)" }}
      data-testid="mobile-plan-help"
    >
      <div className="flex min-h-14 items-center justify-between gap-3 px-4 py-2">
        <div className="min-w-0">
          <div className="text-xs font-semibold text-white">Need help choosing?</div>
          <div className="mt-0.5 truncate text-[11px]" style={{ color: "#c9ceda" }}>Confirm the exact plan before payment</div>
        </div>
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 flex-shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-opacity hover:opacity-90"
          style={{ backgroundColor: "#008236", color: "#fff" }}
        >
          <MessageCircle className="h-4 w-4" />
          Ask AI Premium Shop
        </a>
      </div>
    </aside>
  );
}

const queryClient = new QueryClient();

function SafeHomepageBootstrap() {
  useEffect(() => {
    // RootApp owns the governed homepage. If a visitor reaches / through the
    // legacy App router during client-side navigation, reload the current URL
    // so RootApp can select HomeV2. Keeping a second homepage renderer here
    // previously allowed stale commercial copy to reappear after SPA navigation.
    window.location.reload();
  }, []);

  return (
    <main className="min-h-screen bg-[#07101f]" aria-busy="true" aria-label="Loading AI Premium Shop homepage">
      <span className="sr-only">Loading AI Premium Shop homepage</span>
    </main>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={SafeHomepageBootstrap} />

      {/* Product catalog */}
      <Route path="/products" component={ProductsPage} />

      {/* AI tools directory */}
      <Route path="/ai-tools" component={AiDirectoryPage} />
      <Route path="/ai-tools/category/:key">{(params) => <AiDirectoryCategoryPage categoryKey={params.key} />}</Route>
      <Route path="/ai-tools/need/:key">{(params) => <AiDirectoryNeedPage needKey={params.key} />}</Route>

      {/* Category pages */}
      <Route path="/ai-assistant">{() => <CategoryPage categoryId="ai-assistant" />}</Route>
      <Route path="/ai-image">{() => <CategoryPage categoryId="ai-image" />}</Route>
      <Route path="/ai-video">{() => <CategoryPage categoryId="ai-video" />}</Route>
      <Route path="/ai-voice-music">{() => <CategoryPage categoryId="ai-voice-music" />}</Route>
      <Route path="/ai-code">{() => <CategoryPage categoryId="ai-code" />}</Route>
      <Route path="/ai-workspace">{() => <CategoryPage categoryId="ai-workspace" />}</Route>
      <Route path="/ai-writing">{() => <CategoryPage categoryId="ai-writing" />}</Route>
      <Route path="/ai-design">{() => <CategoryPage categoryId="ai-design" />}</Route>
      <Route path="/bundles">{() => <CategoryPage categoryId="bundles" />}</Route>

      {/* Brand pages — a provider-restricted family keeps its established URL,
          but renders a neutral informational page rather than a sellable plan. */}
      {BRAND_PAGE_SLUGS.map((slug) => (
        <Route key={slug} path={`/${slug}`}>
          {() => INFORMATIONAL_PRODUCT_SLUGS.has(slug) ? <ProviderRestrictedPage productSlug={slug} /> : <BrandPage brandSlug={slug} />}
        </Route>
      ))}

      {/* Blog */}
      <Route path="/blog" component={BlogPage} />
      <Route path="/blog/:slug">{(params) => <BlogPostPage postSlug={params.slug} />}</Route>

      {/* Guide pages */}
      <Route path="/best-ai-for-students">{() => <GuidePage guideKey="students" />}</Route>
      <Route path="/best-ai-for-freelancers">{() => <GuidePage guideKey="freelancers" />}</Route>
      <Route path="/best-ai-for-creators">{() => <GuidePage guideKey="creators" />}</Route>
      <Route path="/best-ai-for-business">{() => <GuidePage guideKey="business" />}</Route>
      <Route path="/best-ai-for-developers">{() => <GuidePage guideKey="developers" />}</Route>
      <Route path="/best-ai-for-job-seekers">{() => <GuidePage guideKey="job-seekers" />}</Route>
      <Route path="/best-ai-for-designers">{() => <GuidePage guideKey="designers" />}</Route>
      <Route path="/best-ai-for-marketers">{() => <GuidePage guideKey="marketers" />}</Route>
      <Route path="/best-ai-for-ecommerce">{() => <GuidePage guideKey="ecommerce" />}</Route>
      <Route path="/best-ai-subscription-2026" component={BestAISubscriptionPage} />

      {/* Guides Index */}
      <Route path="/guides" component={GuidesIndexPage} />

      {/* New Segment Guide Pages */}
      <Route path="/guides/students" component={StudentsGuide} />
      <Route path="/guides/freelancers" component={FreelancersGuide} />
      <Route path="/guides/creators" component={CreatorsGuide} />
      <Route path="/guides/smallbusiness" component={SMBGuide} />
      <Route path="/guides/educators" component={EducatorsGuide} />

      {/* Comparison pages */}
      <Route path="/chatgpt-vs-claude">{() => <ComparisonPage compKey="chatgpt-vs-claude" />}</Route>
      <Route path="/chatgpt-vs-claude-bangladesh">{() => <ComparisonPage compKey="chatgpt-vs-claude" />}</Route>
      <Route path="/chatgpt-vs-gemini">{() => <ComparisonPage compKey="chatgpt-vs-gemini" />}</Route>
      <Route path="/chatgpt-vs-perplexity">{() => <ComparisonPage compKey="chatgpt-vs-perplexity" />}</Route>
      <Route path="/claude-vs-gemini">{() => <ComparisonPage compKey="claude-vs-gemini" />}</Route>
      <Route path="/canva-vs-adobe-express">{() => <ComparisonPage compKey="canva-vs-adobe-express" />}</Route>
      <Route path="/copilot-vs-cursor">{() => <ComparisonPage compKey="copilot-vs-cursor" />}</Route>
      <Route path="/midjourney-vs-ideogram">{() => <ComparisonPage compKey="midjourney-vs-ideogram" />}</Route>
      <Route path="/chatgpt-plans-comparison-bangladesh">{() => <BrandPage brandSlug="chatgpt-plans-bangladesh" />}</Route>
      <Route path="/google-ai-pro-bangladesh">{() => <BrandPage brandSlug="gemini-advanced-bangladesh" />}</Route>
      <Route path="/best-ai-budget-bangladesh">{() => <BudgetPage budgetKey="ai-under-500" />}</Route>

      {/* Budget pages */}
      <Route path="/ai-under-500">{() => <BudgetPage budgetKey="ai-under-500" />}</Route>
      <Route path="/ai-under-1000">{() => <BudgetPage budgetKey="ai-under-1000" />}</Route>
      <Route path="/ai-under-3000">{() => <BudgetPage budgetKey="ai-under-3000" />}</Route>

      {/* Product detail pages.
          Higgsfield gets a dedicated component and MUST stay above the generic
          /product/:slug route — wouter matches in order, so the catch-all would
          otherwise win and render the template whose hardcoded trust claims this
          page exists to avoid. See docs/compliance/higgsfield-offer-review.md. */}
      <Route path="/product/higgsfield-ai-bangladesh" component={HiggsfieldPage} />
      <Route path="/product/:slug">
        {(params) => INFORMATIONAL_PRODUCT_SLUGS.has(params.slug) ? <ProviderRestrictedPage productSlug={params.slug} /> : <ProductPage productSlug={params.slug} />}
      </Route>

      {/* Services */}
      <Route path="/services" component={ServicesPage} />
      <Route path="/services/:slug">{(params) => <ServiceDetailPage serviceSlug={params.slug} />}</Route>

      {/* Info pages */}
      <Route path="/about" component={AboutPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/faq" component={FAQPage} />
      <Route path="/pricing" component={PricingPage} />
      <Route path="/support" component={SupportPage} />
      <Route path="/how-to-order" component={HowToOrderPage} />
      <Route path="/referral" component={ReferralPage} />
      <Route path="/ai-setup-and-automation" component={GlobalServicesPage} />
      <Route path="/refund-policy" component={RefundPolicyPage} />
      <Route path="/terms" component={TermsPage} />
      <Route path="/privacy-policy" component={PrivacyPolicyPage} />
      {/* /privacy is a URL people and crawlers commonly try; it previously fell
          through to NotFound while still returning HTTP 200 via the SPA rewrite. */}
      <Route path="/privacy" component={PrivacyPolicyPage} />

      {/* Bangla pages */}
      <Route path="/bn" component={BanglaBN} />
      <Route path="/students-bn" component={StudentsBN} />
      <Route path="/developers-bn" component={DevelopersBN} />
      <Route path="/freelancers-bn" component={FreelancersBN} />
      <Route path="/creators-bn" component={CreatorsBN} />
      <Route path="/smb-bn" component={SMBBangla} />
      <Route path="/educators-bn" component={EducatorsBangla} />
      {/* Bangla buyer pages (src/generated/bnToolPages.json). Listed one by one so
          scripts/validate-catalog.mjs can match every sitemap URL to a route. */}
      <Route path="/chatgpt-plus-bangladesh-bn">{() => <ToolBN route="/chatgpt-plus-bangladesh-bn" />}</Route>
      <Route path="/gemini-advanced-bangladesh-bn">{() => <ToolBN route="/gemini-advanced-bangladesh-bn" />}</Route>
      <Route path="/claude-pro-bangladesh-bn">{() => <ToolBN route="/claude-pro-bangladesh-bn" />}</Route>
      <Route path="/canva-pro-bangladesh-bn">{() => <ToolBN route="/canva-pro-bangladesh-bn" />}</Route>
      <Route path="/capcut-pro-bangladesh-bn">{() => <ToolBN route="/capcut-pro-bangladesh-bn" />}</Route>
      <Route path="/supergrok-bangladesh-bn">{() => <ToolBN route="/supergrok-bangladesh-bn" />}</Route>
      <Route path="/deepseek-api-setup-bangladesh-bn">{() => <ToolBN route="/deepseek-api-setup-bangladesh-bn" />}</Route>
      <Route path="/meta-ai-bangladesh-bn">{() => <ToolBN route="/meta-ai-bangladesh-bn" />}</Route>
      <Route path="/figma-bangladesh-bn">{() => <ToolBN route="/figma-bangladesh-bn" />}</Route>
      <Route path="/elevenlabs-bangladesh-bn">{() => <ToolBN route="/elevenlabs-bangladesh-bn" />}</Route>
      <Route path="/notebooklm-bangladesh-bn">{() => <ToolBN route="/notebooklm-bangladesh-bn" />}</Route>
      <Route path="/perplexity-pro-bangladesh-bn">{() => <ToolBN route="/perplexity-pro-bangladesh-bn" />}</Route>
      <Route path="/quillbot-premium-bangladesh-bn">{() => <ToolBN route="/quillbot-premium-bangladesh-bn" />}</Route>
      <Route path="/suno-ai-bangladesh-bn">{() => <ToolBN route="/suno-ai-bangladesh-bn" />}</Route>
      <Route path="/notion-business-bangladesh-bn">{() => <ToolBN route="/notion-business-bangladesh-bn" />}</Route>
      <Route path="/leonardo-ai-bangladesh-bn">{() => <ToolBN route="/leonardo-ai-bangladesh-bn" />}</Route>
      <Route path="/n8n-cloud-bangladesh-bn">{() => <ToolBN route="/n8n-cloud-bangladesh-bn" />}</Route>
      <Route path="/grammarly-premium-bangladesh-bn">{() => <ToolBN route="/grammarly-premium-bangladesh-bn" />}</Route>
      <Route path="/framer-bangladesh-bn">{() => <ToolBN route="/framer-bangladesh-bn" />}</Route>
      <Route path="/heygen-bangladesh-bn">{() => <ToolBN route="/heygen-bangladesh-bn" />}</Route>
      <Route path="/supabase-bangladesh-bn">{() => <ToolBN route="/supabase-bangladesh-bn" />}</Route>
      <Route path="/calendly-bangladesh-bn">{() => <ToolBN route="/calendly-bangladesh-bn" />}</Route>
      <Route path="/membership-io-bangladesh-bn">{() => <ToolBN route="/membership-io-bangladesh-bn" />}</Route>
      <Route path="/timeos-bangladesh-bn">{() => <ToolBN route="/timeos-bangladesh-bn" />}</Route>
      <Route path="/superhuman-bangladesh-bn">{() => <ToolBN route="/superhuman-bangladesh-bn" />}</Route>
      <Route path="/huru-ai-bangladesh-bn">{() => <ToolBN route="/huru-ai-bangladesh-bn" />}</Route>
      <Route path="/jobcopilot-bangladesh-bn">{() => <ToolBN route="/jobcopilot-bangladesh-bn" />}</Route>
      <Route path="/thoughtspot-bangladesh-bn">{() => <ToolBN route="/thoughtspot-bangladesh-bn" />}</Route>
      <Route path="/replit-bangladesh-bn">{() => <ToolBN route="/replit-bangladesh-bn" />}</Route>
      <Route path="/adobe-firefly-bangladesh-bn">{() => <ToolBN route="/adobe-firefly-bangladesh-bn" />}</Route>
      <Route path="/midjourney-bangladesh-bn">{() => <ToolBN route="/midjourney-bangladesh-bn" />}</Route>
      <Route path="/manus-ai-bangladesh-bn">{() => <ToolBN route="/manus-ai-bangladesh-bn" />}</Route>
      <Route path="/semrush-ai-writing-assist-bangladesh-bn">{() => <ToolBN route="/semrush-ai-writing-assist-bangladesh-bn" />}</Route>
      <Route path="/microsoft-copilot-pro-bangladesh-bn">{() => <ToolBN route="/microsoft-copilot-pro-bangladesh-bn" />}</Route>
      <Route path="/clickup-ai-bangladesh-bn">{() => <ToolBN route="/clickup-ai-bangladesh-bn" />}</Route>
      <Route path="/cartesia-bangladesh-bn">{() => <ToolBN route="/cartesia-bangladesh-bn" />}</Route>
      <Route path="/wondershare-filmora-bangladesh-bn">{() => <ToolBN route="/wondershare-filmora-bangladesh-bn" />}</Route>
      <Route path="/cursor-bangladesh-bn">{() => <ToolBN route="/cursor-bangladesh-bn" />}</Route>
      <Route path="/github-copilot-bangladesh-bn">{() => <ToolBN route="/github-copilot-bangladesh-bn" />}</Route>
      <Route path="/hailuo-ai-minimax-bangladesh-bn">{() => <ToolBN route="/hailuo-ai-minimax-bangladesh-bn" />}</Route>
      <Route path="/lovable-bangladesh-bn">{() => <ToolBN route="/lovable-bangladesh-bn" />}</Route>
      <Route path="/ahrefs-bangladesh-bn">{() => <ToolBN route="/ahrefs-bangladesh-bn" />}</Route>
      <Route path="/adobe-express-premium-bangladesh-bn">{() => <ToolBN route="/adobe-express-premium-bangladesh-bn" />}</Route>
      <Route path="/adobe-creative-cloud-bangladesh-bn">{() => <ToolBN route="/adobe-creative-cloud-bangladesh-bn" />}</Route>
      <Route path="/envato-elements-bangladesh-bn">{() => <ToolBN route="/envato-elements-bangladesh-bn" />}</Route>
      <Route path="/zapier-ai-automation-bangladesh-bn">{() => <ToolBN route="/zapier-ai-automation-bangladesh-bn" />}</Route>
      <Route path="/consensus-bangladesh-bn">{() => <ToolBN route="/consensus-bangladesh-bn" />}</Route>
      <Route path="/veed-pro-bangladesh-bn">{() => <ToolBN route="/veed-pro-bangladesh-bn" />}</Route>
      <Route path="/deepl-pro-bangladesh-bn">{() => <ToolBN route="/deepl-pro-bangladesh-bn" />}</Route>
      <Route path="/runway-bangladesh-bn">{() => <ToolBN route="/runway-bangladesh-bn" />}</Route>
      <Route path="/linkedin-premium-career-bangladesh-bn">{() => <ToolBN route="/linkedin-premium-career-bangladesh-bn" />}</Route>
      <Route path="/opus-clip-bangladesh-bn">{() => <ToolBN route="/opus-clip-bangladesh-bn" />}</Route>
      <Route path="/descript-pro-bangladesh-bn">{() => <ToolBN route="/descript-pro-bangladesh-bn" />}</Route>
      <Route path="/fliki-bangladesh-bn">{() => <ToolBN route="/fliki-bangladesh-bn" />}</Route>
      <Route path="/synthesia-bangladesh-bn">{() => <ToolBN route="/synthesia-bangladesh-bn" />}</Route>
      <Route path="/dify-ai-bangladesh-bn">{() => <ToolBN route="/dify-ai-bangladesh-bn" />}</Route>
      <Route path="/bolt-bangladesh-bn">{() => <ToolBN route="/bolt-bangladesh-bn" />}</Route>
      <Route path="/captions-bangladesh-bn">{() => <ToolBN route="/captions-bangladesh-bn" />}</Route>
      <Route path="/coursera-plus-bangladesh-bn">{() => <ToolBN route="/coursera-plus-bangladesh-bn" />}</Route>
      <Route path="/jasper-ai-bangladesh-bn">{() => <ToolBN route="/jasper-ai-bangladesh-bn" />}</Route>
      <Route path="/make-pro-bangladesh-bn">{() => <ToolBN route="/make-pro-bangladesh-bn" />}</Route>
      <Route path="/monica-bangladesh-bn">{() => <ToolBN route="/monica-bangladesh-bn" />}</Route>
      <Route path="/murf-ai-bangladesh-bn">{() => <ToolBN route="/murf-ai-bangladesh-bn" />}</Route>
      <Route path="/fireflies-bangladesh-bn">{() => <ToolBN route="/fireflies-bangladesh-bn" />}</Route>
      <Route path="/otter-ai-bangladesh-bn">{() => <ToolBN route="/otter-ai-bangladesh-bn" />}</Route>
      <Route path="/surfer-seo-ai-bangladesh-bn">{() => <ToolBN route="/surfer-seo-ai-bangladesh-bn" />}</Route>
      <Route path="/writesonic-bangladesh-bn">{() => <ToolBN route="/writesonic-bangladesh-bn" />}</Route>
      <Route path="/adcreative-bangladesh-bn">{() => <ToolBN route="/adcreative-bangladesh-bn" />}</Route>
      <Route path="/d-id-bangladesh-bn">{() => <ToolBN route="/d-id-bangladesh-bn" />}</Route>
      <Route path="/deepgram-bangladesh-bn">{() => <ToolBN route="/deepgram-bangladesh-bn" />}</Route>
      <Route path="/elicit-pro-bangladesh-bn">{() => <ToolBN route="/elicit-pro-bangladesh-bn" />}</Route>
      <Route path="/fathom-bangladesh-bn">{() => <ToolBN route="/fathom-bangladesh-bn" />}</Route>
      <Route path="/aiva-bangladesh-bn">{() => <ToolBN route="/aiva-bangladesh-bn" />}</Route>
      <Route path="/assemblyai-bangladesh-bn">{() => <ToolBN route="/assemblyai-bangladesh-bn" />}</Route>
      <Route path="/copy-ai-pro-bangladesh-bn">{() => <ToolBN route="/copy-ai-pro-bangladesh-bn" />}</Route>
      <Route path="/magnific-ai-bangladesh-bn">{() => <ToolBN route="/magnific-ai-bangladesh-bn" />}</Route>
      <Route path="/genspark-bangladesh-bn">{() => <ToolBN route="/genspark-bangladesh-bn" />}</Route>
      <Route path="/granola-bangladesh-bn">{() => <ToolBN route="/granola-bangladesh-bn" />}</Route>
      <Route path="/higgsfield-ai-bangladesh-bn">{() => <ToolBN route="/higgsfield-ai-bangladesh-bn" />}</Route>
      <Route path="/ideogram-bangladesh-bn">{() => <ToolBN route="/ideogram-bangladesh-bn" />}</Route>
      <Route path="/julius-ai-bangladesh-bn">{() => <ToolBN route="/julius-ai-bangladesh-bn" />}</Route>
      <Route path="/krea-ai-bangladesh-bn">{() => <ToolBN route="/krea-ai-bangladesh-bn" />}</Route>
      <Route path="/krisp-bangladesh-bn">{() => <ToolBN route="/krisp-bangladesh-bn" />}</Route>
      <Route path="/lindy-ai-bangladesh-bn">{() => <ToolBN route="/lindy-ai-bangladesh-bn" />}</Route>
      <Route path="/linkedin-learning-bangladesh-bn">{() => <ToolBN route="/linkedin-learning-bangladesh-bn" />}</Route>
      <Route path="/luma-dream-machine-bangladesh-bn">{() => <ToolBN route="/luma-dream-machine-bangladesh-bn" />}</Route>
      <Route path="/meetgeek-bangladesh-bn">{() => <ToolBN route="/meetgeek-bangladesh-bn" />}</Route>
      <Route path="/motion-array-bangladesh-bn">{() => <ToolBN route="/motion-array-bangladesh-bn" />}</Route>
      <Route path="/musicgpt-bangladesh-bn">{() => <ToolBN route="/musicgpt-bangladesh-bn" />}</Route>
      <Route path="/paperguide-bangladesh-bn">{() => <ToolBN route="/paperguide-bangladesh-bn" />}</Route>
      <Route path="/paperpal-bangladesh-bn">{() => <ToolBN route="/paperpal-bangladesh-bn" />}</Route>
      <Route path="/pika-labs-bangladesh-bn">{() => <ToolBN route="/pika-labs-bangladesh-bn" />}</Route>
      <Route path="/poe-bangladesh-bn">{() => <ToolBN route="/poe-bangladesh-bn" />}</Route>
      <Route path="/predis-bangladesh-bn">{() => <ToolBN route="/predis-bangladesh-bn" />}</Route>
      <Route path="/qwen-api-setup-bangladesh-bn">{() => <ToolBN route="/qwen-api-setup-bangladesh-bn" />}</Route>
      <Route path="/relevance-ai-bangladesh-bn">{() => <ToolBN route="/relevance-ai-bangladesh-bn" />}</Route>
      <Route path="/scispace-bangladesh-bn">{() => <ToolBN route="/scispace-bangladesh-bn" />}</Route>
      <Route path="/se-ranking-bangladesh-bn">{() => <ToolBN route="/se-ranking-bangladesh-bn" />}</Route>
      <Route path="/skillshare-bangladesh-bn">{() => <ToolBN route="/skillshare-bangladesh-bn" />}</Route>
      <Route path="/soundraw-bangladesh-bn">{() => <ToolBN route="/soundraw-bangladesh-bn" />}</Route>
      <Route path="/speechify-premium-bangladesh-bn">{() => <ToolBN route="/speechify-premium-bangladesh-bn" />}</Route>
      <Route path="/stable-audio-bangladesh-bn">{() => <ToolBN route="/stable-audio-bangladesh-bn" />}</Route>
      <Route path="/storyblocks-bangladesh-bn">{() => <ToolBN route="/storyblocks-bangladesh-bn" />}</Route>
      <Route path="/udio-bangladesh-bn">{() => <ToolBN route="/udio-bangladesh-bn" />}</Route>
      <Route path="/voiceflow-bangladesh-bn">{() => <ToolBN route="/voiceflow-bangladesh-bn" />}</Route>
      <Route path="/yoodli-bangladesh-bn">{() => <ToolBN route="/yoodli-bangladesh-bn" />}</Route>
      <Route path="/you-bangladesh-bn">{() => <ToolBN route="/you-bangladesh-bn" />}</Route>

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [cookieConsent, setCookieConsent] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <ScrollToTop />
          {/* Lazy routes need a Suspense boundary. The fallback is deliberately a
              plain sized spacer, not a spinner or "Loading…" text — a visible
              placeholder on every navigation reads as slower than it is, and an
              unsized one would cause layout shift (current CLS is 0). */}
          <Suspense fallback={<div style={{ minHeight: "60vh" }} aria-busy="true" />}>
            <Router />
          </Suspense>
          <MobileOrderBar />
          {CONCIERGE_AI_ENABLED && (
            <LoadFailureBoundary optional>
              <ConciergeGate />
            </LoadFailureBoundary>
          )}
          <CookieBanner onConsent={() => setCookieConsent(true)} />
        </WouterRouter>
        <GoogleAnalytics enabled={cookieConsent} />
        <FacebookPixel enabled={cookieConsent} />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;