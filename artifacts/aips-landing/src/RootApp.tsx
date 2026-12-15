import { lazy, Suspense } from "react";
import { Router as WouterRouter } from "wouter";
import { ConciergeGate } from "./components/ConciergeGate";
import { CONCIERGE_AI_ENABLED } from "./lib/conciergeAvailability";
import HomepageSkipLink from "./components/homepage/HomepageSkipLink";
import SafeQuarantineApp from "./SafeQuarantineApp";
import LoadFailureBoundary from "./components/LoadFailureBoundary";
import { PUBLICATION_STATE } from "./generated/publicationState";

const App = lazy(() => import("./App"));
const HomeV2 = lazy(() => import("./pages/HomeV2"));
const HomepagePremiumShell = lazy(() => import("./components/homepage/HomepagePremiumShell"));
// The homepage does not use PageLayout, so it had no floating WhatsApp button.
const FloatingWhatsApp = lazy(() => import("./components/FloatingWhatsApp").then((m) => ({ default: m.FloatingWhatsApp })));
const PlanPage = lazy(() => import("./pages/PlanPage"));
// v2 design preview: additive, noindex, and compiled in only when the build sets
// VITE_V2_PREVIEW=1. With the flag unset this branch is removed at build time.
const V2_PREVIEW_ENABLED = import.meta.env.VITE_V2_PREVIEW === "1";
const V2PreviewApp = import.meta.env.VITE_V2_PREVIEW === "1" ? lazy(() => import("./v2/V2PreviewApp")) : null;
const V2_PREVIEW_PATH = "/__preview/v2";

const HOMEPAGE_V2_PREVIEW_PATH = "/__preview/homepage-v2";
const PLAN_PATH = /^\/product\/([^/]+)\/plans\/([^/]+)\/?$/;

function RouteLoadingFallback() {
  return (
    <div
      className="min-h-screen bg-[#07101f]"
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      <span className="sr-only">Loading page</span>
    </div>
  );
}

export default function RootApp() {
  if (!PUBLICATION_STATE.publicationAllowed || PUBLICATION_STATE.quarantine) {
    return <SafeQuarantineApp />;
  }

  const pathname = typeof window === "undefined" ? "/" : window.location.pathname;
  const isHomepage = pathname === "/" || pathname === HOMEPAGE_V2_PREVIEW_PATH || pathname === `${HOMEPAGE_V2_PREVIEW_PATH}/`;

  if (isHomepage) {
    return (
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <HomepageSkipLink />
        <Suspense fallback={<RouteLoadingFallback />}>
          <HomepagePremiumShell>
            <HomeV2 />
          </HomepagePremiumShell>
        </Suspense>
        <LoadFailureBoundary optional>
          <Suspense fallback={null}>
            <FloatingWhatsApp />
          </Suspense>
        </LoadFailureBoundary>
        <LoadFailureBoundary optional>
          {CONCIERGE_AI_ENABLED && <ConciergeGate />}
        </LoadFailureBoundary>
      </WouterRouter>
    );
  }

  if (V2_PREVIEW_ENABLED && V2PreviewApp && (pathname === V2_PREVIEW_PATH || pathname.startsWith(`${V2_PREVIEW_PATH}/`))) {
    return (
      <Suspense fallback={<RouteLoadingFallback />}>
        <V2PreviewApp />
      </Suspense>
    );
  }

  const match = pathname.match(PLAN_PATH);
  if (match) {
    const [, productSlug, planKey] = match;
    return (
      <Suspense fallback={<RouteLoadingFallback />}>
        <PlanPage productSlug={decodeURIComponent(productSlug)} planKey={decodeURIComponent(planKey)} />
      </Suspense>
    );
  }

  return (
    <Suspense fallback={<RouteLoadingFallback />}>
      <App />
    </Suspense>
  );
}