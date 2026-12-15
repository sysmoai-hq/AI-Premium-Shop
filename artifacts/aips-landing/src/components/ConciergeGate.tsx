import { lazy, Suspense, useEffect, useState } from "react";
import { CONCIERGE_READY_KEY } from "@/lib/conciergeAvailability";

const ConciergeWidget = /* @__PURE__ */ lazy(() => import("./ConciergeWidget").then((m) => ({ default: m.ConciergeWidget })));

const RECHECK_MS = 10 * 60_000;

/**
 * Shows the AI assistant only when the server says it can answer: switched on,
 * a key set, a daily limit set and not used up. In every other case (and on any
 * error) nothing appears and the page keeps its normal WhatsApp button.
 * The chat code is downloaded only after a "ready" answer, when the page is idle.
 */
export function ConciergeGate() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let live = true;
    const check = async () => {
      try {
        const saved = JSON.parse(sessionStorage.getItem(CONCIERGE_READY_KEY) ?? "null");
        if (saved && Date.now() - saved.at < RECHECK_MS) {
          if (live) setReady(saved.ready === true);
          return;
        }
      } catch {
        /* storage unavailable: ask the server */
      }
      let ok = false;
      try {
        const r = await fetch("/api/concierge", { headers: { Accept: "application/json" } });
        ok = r.ok && (await r.json()).ready === true;
      } catch {
        /* offline or no API: stay quiet */
      }
      try {
        sessionStorage.setItem(CONCIERGE_READY_KEY, JSON.stringify({ ready: ok, at: Date.now() }));
      } catch {
        /* ignore */
      }
      if (live) setReady(ok);
    };

    // After load and idle, so it never competes with the page itself.
    let cancel = () => {};
    const whenIdle = () => {
      if (typeof window.requestIdleCallback === "function") {
        const id = window.requestIdleCallback(check, { timeout: 4000 });
        cancel = () => window.cancelIdleCallback(id);
      } else {
        const id = setTimeout(check, 1500);
        cancel = () => clearTimeout(id);
      }
    };
    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });
    return () => {
      live = false;
      window.removeEventListener("load", whenIdle);
      cancel();
    };
  }, []);

  return ready ? (
    <Suspense fallback={null}>
      <ConciergeWidget />
    </Suspense>
  ) : null;
}
