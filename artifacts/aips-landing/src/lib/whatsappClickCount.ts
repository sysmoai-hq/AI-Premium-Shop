/**
 * Counts presses of WhatsApp links, page by page, for every visitor.
 *
 * Google Analytics only runs after cookie consent, so most presses were never counted. This sends one
 * empty request to /api/wa-click/<page path>. It carries no cookie value we set, no message text, no
 * name and no identifier; the Worker answers 204 and keeps nothing. The number is read from
 * Cloudflare's own request counts by path (ops/commerce/WHATSAPP-CLICK-COUNT.md).
 */
export const WA_CLICK_ENDPOINT = "/api/wa-click";

let installed = false;

export function waClickPath(pathname: string): string {
  const page = pathname.replace(/^\/+|\/+$/g, "");
  return `${WA_CLICK_ENDPOINT}/${page || "home"}`;
}

export function installWhatsAppClickCount(): void {
  if (installed || typeof document === "undefined") return;
  installed = true;

  document.addEventListener(
    "click",
    (event) => {
      const target = event.target as Element | null;
      if (!target?.closest?.('a[href*="wa.me/"]')) return;
      // sendBeacon survives the jump to WhatsApp and never delays it.
      navigator.sendBeacon?.(waClickPath(window.location.pathname));
    },
    { capture: true },
  );
}
