import { createRoot } from "react-dom/client";
import RootApp from "./RootApp";
import LoadFailureBoundary from "./components/LoadFailureBoundary";
import { installPublicBrandGuard } from "./lib/publicBrandGuard";
import { installWhatsAppClickCount } from "./lib/whatsappClickCount";
import { installStructuredDataDedupe } from "./lib/structuredDataDedupe";
import "./index.css";
import "./accessibility.css";

installPublicBrandGuard();
// Must run before React renders, so only the prerendered JSON-LD is tagged as the prerender copy.
installStructuredDataDedupe();
installWhatsAppClickCount();
createRoot(document.getElementById("root")!).render(
  <LoadFailureBoundary>
    <RootApp />
  </LoadFailureBoundary>,
);
