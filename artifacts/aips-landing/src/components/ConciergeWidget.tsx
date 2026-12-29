import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { MessageCircle, Send, X, Bot, RotateCcw, ArrowUpRight, ShieldCheck, ThumbsUp, ThumbsDown, Loader2, Trash2 } from "lucide-react";
import { Link, useLocation } from "wouter";
import { CONCIERGE_READY_KEY } from "@/lib/conciergeAvailability";
import { clearMemory, EMPTY_FACTS, hasFacts, mergeFacts, readMemory, TASK_LABEL_BN, writeMemory, type Facts } from "@/lib/conciergeMemory";

const WHATSAPP_FALLBACK = `https://wa.me/8801865385348?text=${encodeURIComponent("হ্যালো AI Premium Shop, আমার AI subscription নিয়ে সাহায্য লাগবে।")}`;
const STORE_KEY = "aips.concierge.v2";
const SESSION_KEY = "aips.concierge.sid";
// Small secondary text: 4.5:1 or better on the panel colours.
const MUTED = "#a9b1c6";
const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4b942]";
const ICON_BTN = `rounded-lg hover:bg-white/10 transition-colors flex-shrink-0 min-w-[44px] min-h-[44px] flex items-center justify-center ${FOCUS}`;
const PHONE = "(max-width: 639px)";

// Same guarded window.gtag pattern as WhatsAppLink.tsx. Never sends message
// content, question text, or anything the customer typed — only counts,
// booleans and the current path, matching the concierge's own no-PII rule.
function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window.gtag === "function") {
    window.gtag("event", event, { page_path: window.location.pathname, ...params });
  }
}

// Identifies a browser tab so multi-turn conversations stay stitched together
// in the log. Deliberately random and per-session: it is not tied to a person,
// survives no longer than the tab, and nothing about the customer is derived
// from it.
function sessionId() {
  try {
    let id = sessionStorage.getItem(SESSION_KEY);
    if (!id) {
      id = crypto.randomUUID();
      sessionStorage.setItem(SESSION_KEY, id);
    }
    return id;
  } catch {
    return "anon";
  }
}

const scrollMotion = (): ScrollBehavior =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

/** A card the server built from the catalog. Prices here are catalog truth —
 *  never a number the language model typed into its prose. */
type Product = {
  name: string;
  path: string;
  category: string;
  fromPrice: number | null;
  tierName: string | null;
  accessType: string | null;
  deliverySLA: string | null;
  badge: string | null;
  tierCount: number;
};

type Msg = {
  role: "user" | "assistant";
  content: string;
  products?: Product[];
  turnId?: string;
  feedback?: 1 | -1;
  /** Set when the server created an order reference for the WhatsApp hand-off. */
  orderId?: string;
  /** A fixed answer that points to a person: show the WhatsApp button under it. */
  handoff?: boolean;
};

const OPENERS = [
  "পড়াশোনার জন্য কোন AI ভালো?",
  "Best AI for coding?",
  "ফ্রি ভার্সনে কি আমার কাজ চলবে?",
];

const taka = (n: number) => `৳${n.toLocaleString("en-US")}`;

const CATEGORY_LABEL: Record<string, string> = {
  "ai-assistant": "AI Assistant",
  "ai-image": "Image & Design",
  "ai-video": "Video",
  "ai-voice-music": "Voice & Music",
  "ai-code": "Code",
  "ai-workspace": "Workspace",
  "ai-writing": "Writing",
  "ai-design": "Design",
  bundles: "Bundle",
};

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** The model is told to write bare page paths so the server can resolve cards
 *  from them. Left as-is they read as noise ("Dekhun /claude-pro-bangladesh"),
 *  and simply deleting them strands the sentence ("Dekhun  ar ."). So: drop the
 *  path where it's a parenthetical after the name, and elsewhere swap it for
 *  the product's name as a link. */
function renderBody(text: string, products: Product[] | undefined, onOpen: (path: string) => void) {
  if (!products?.length) return text;

  const paths = products.map((p) => p.path).sort((a, b) => b.length - a.length);
  const alternation = paths.map(escapeRe).join("|");

  // "ChatGPT Plus (/chatgpt-plus-bangladesh)" -> "ChatGPT Plus"
  const cleaned = text
    .replace(new RegExp(`\\s*[([]\\s*(?:${alternation})\\s*[)\\]]`, "g"), "")
    .replace(/[ \t]{2,}/g, " ")
    .trim();

  const parts = cleaned.split(new RegExp(`(${alternation})`, "g"));
  return parts.map((part, i) => {
    const hit = products.find((p) => p.path === part);
    if (!hit) return <span key={i}>{part}</span>;
    return (
      <button
        key={i}
        onClick={() => onOpen(hit.path)}
        className={`underline underline-offset-2 font-semibold hover:opacity-80 ${FOCUS}`}
        style={{ color: "#f4b942" }}
      >
        {hit.name}
      </button>
    );
  });
}

function ProductCard({ product, onOpen }: { product: Product; onOpen: (path: string) => void }) {
  const meta = [
    product.tierName,
    product.accessType === "personal" ? "personal" : null,
    product.deliverySLA,
  ].filter((v, i, all) => v && all.findIndex((x) => x?.toLowerCase() === v.toLowerCase()) === i);
  // A one-time service or bundle has no monthly price.
  const monthly = product.accessType !== "service" && product.accessType !== "bundle";

  return (
    <button
      onClick={() => onOpen(product.path)}
      className={`group w-full text-left rounded-xl border border-white/10 hover:border-[#f4b942]/50 transition-colors p-3 ${FOCUS}`}
      style={{ backgroundColor: "#11172f" }}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-[13px] font-semibold text-white truncate">{product.name}</span>
            {product.badge && (
              <span
                className="text-[11px] font-bold px-1.5 py-0.5 rounded-full whitespace-nowrap"
                style={{ backgroundColor: "rgba(244,185,66,0.16)", color: "#f4b942" }}
              >
                {product.badge}
              </span>
            )}
          </div>
          <div className="text-xs mt-0.5 truncate" style={{ color: MUTED }}>
            {CATEGORY_LABEL[product.category] ?? product.category}
            {meta.length > 0 && ` · ${meta.join(" · ")}`}
          </div>
        </div>
        <ArrowUpRight
          className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 opacity-40 group-hover:opacity-100 transition-opacity"
          style={{ color: "#f4b942" }}
        />
      </div>
      <div className="mt-2 flex items-baseline gap-1.5">
        {product.fromPrice != null ? (
          <>
            <span className="text-sm font-bold" style={{ color: "#f4b942" }}>
              {taka(product.fromPrice)}
            </span>
            <span className="text-xs" style={{ color: MUTED }}>{monthly ? "/মাস থেকে" : "থেকে"}</span>
          </>
        ) : (
          <span className="text-xs" style={{ color: MUTED }}>
            দাম টিম WhatsApp-এ জানাবে
          </span>
        )}
        {product.tierCount > 1 && (
          <span className="text-xs ml-auto" style={{ color: MUTED }}>
            {product.tierCount}টি প্ল্যান
          </span>
        )}
      </div>
    </button>
  );
}

export function ConciergeWidget() {
  const [location, navigate] = useLocation();
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [streaming, setStreaming] = useState("");
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastFailedText, setLastFailedText] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [whatsapp, setWhatsapp] = useState(WHATSAPP_FALLBACK);
  // Opt-in memory (lib/conciergeMemory.ts). `facts` holds this chat's labels in
  // memory only; they reach localStorage only after the visitor says yes.
  const [choice, setChoice] = useState<"yes" | "no" | null>(() => readMemory()?.choice ?? null);
  const [facts, setFacts] = useState<Facts>(() => readMemory()?.facts ?? EMPTY_FACTS);
  const [showData, setShowData] = useState(false);
  const [dataNote, setDataNote] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const lastQuestionRef = useRef<HTMLDivElement>(null);
  const scrolledFor = useRef(0);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const hasOpenedRef = useRef(false);
  const abortRef = useRef<AbortController | null>(null);
  const feedbackLock = useRef<Set<string>>(new Set());

  // Restore across navigations BEFORE paint — useLayoutEffect avoids the
  // flash-of-empty-state that useEffect causes on every route change.
  useLayoutEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (Array.isArray(saved?.msgs)) setMsgs(saved.msgs);
      if (Array.isArray(saved?.suggestions)) setSuggestions(saved.suggestions);
      if (typeof saved?.whatsapp === "string") setWhatsapp(saved.whatsapp);
    } catch {
      /* corrupt or unavailable storage is not worth surfacing */
    }
  }, []);

  useEffect(() => {
    if (!msgs.length) return;
    try {
      sessionStorage.setItem(STORE_KEY, JSON.stringify({ msgs, suggestions, whatsapp }));
    } catch {
      /* quota or private mode — the chat still works in memory */
    }
  }, [msgs, suggestions, whatsapp]);

  // While waiting, follow the bottom (only when already near it). When the
  // answer lands, put the question at the top, so it is read from its first line.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const question = lastQuestionRef.current;
    if (!busy && question && msgs[msgs.length - 1]?.role === "assistant") {
      // Once per answer: rating it must not move the page.
      if (scrolledFor.current === msgs.length) return;
      scrolledFor.current = msgs.length;
      el.scrollTo({ top: question.offsetTop - el.offsetTop - 12, behavior: scrollMotion() });
      return;
    }
    const nearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 120;
    if (nearBottom) endRef.current?.scrollIntoView({ behavior: scrollMotion(), block: "nearest" });
  }, [msgs, streaming, busy]);

  // On a phone the chat covers the screen, so the page behind must not scroll.
  useEffect(() => {
    if (!open || !window.matchMedia(PHONE).matches) return undefined;
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = before;
    };
  }, [open]);

  // Skip on mount — only move focus on an actual open/close transition, never
  // steal focus from the page on first render (open starts false).
  useEffect(() => {
    if (open) {
      track("chatbot_open");
      hasOpenedRef.current = true;
      inputRef.current?.focus();
    } else if (hasOpenedRef.current) {
      launcherRef.current?.focus();
    }
  }, [open]);

  // Keyboard: Escape closes, / opens, focus trap inside dialog.
  useEffect(() => {
    if (!open) return () => {};
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); return; }
      if (e.key === "Tab") {
        const panel = panelRef.current;
        if (!panel) return;
        const focusable = panel.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Global / shortcut to open from anywhere on the page.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "/" && !open && document.activeElement === document.body) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // On a phone the panel follows the visible area, so the input stays above
  // the on-screen keyboard instead of being pushed off-screen.
  useEffect(() => {
    if (!open || typeof window === "undefined" || !window.visualViewport) return;
    const vv = window.visualViewport;
    const onResize = () => {
      const panel = panelRef.current;
      if (!panel) return;
      const phone = window.matchMedia(PHONE).matches;
      panel.style.height = phone ? `${vv.height}px` : "";
      panel.style.top = phone ? `${vv.offsetTop}px` : "";
    };
    onResize();
    vv.addEventListener("resize", onResize);
    vv.addEventListener("scroll", onResize);
    return () => {
      vv.removeEventListener("resize", onResize);
      vv.removeEventListener("scroll", onResize);
    };
  }, [open]);

  useEffect(() => () => abortRef.current?.abort(), []);

  const openProduct = useCallback(
    (path: string) => {
      navigate(path);
      setOpen(false);
    },
    [navigate],
  );

  const send = useCallback(
    async (text: string) => {
      const content = text.trim();
      if (!content || busy) return;

      const next: Msg[] = [...msgs, { role: "user", content }];
      setMsgs(next);
      setInput("");
      setBusy(true);
      setErrorMsg(null);
      setLastFailedText(null);
      setSuggestions([]);
      setStreaming("");
      // turn_number, not message content — the concierge's own no-PII rule.
      track("chatbot_message_sent", { turn_number: next.filter((m) => m.role === "user").length });

      const ctrl = new AbortController();
      abortRef.current = ctrl;

      try {
        const r = await fetch("/api/concierge", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            sessionId: sessionId(),
            // What they're reading is the strongest intent signal available;
            // without it a "koto taka?" on a product page got a generic answer.
            page: location,
            messages: next.slice(-10).map(({ role, content: c }) => ({ role, content: c })),
            // Labels only, and only with the visitor's yes. The server keeps none of it.
            ...(choice === "yes" && hasFacts(facts) ? { memory: facts } : {}),
          }),
          signal: ctrl.signal,
        });

        // Every failure path upstream answers JSON, not a stream, so a
        // non-SSE content type here means the request never got a model.
        if (!r.ok || !r.body || !r.headers.get("content-type")?.includes("text/event-stream")) {
          const data = await r.json().catch(() => ({}));
          // Switched off or out of budget: the next page load asks again.
          if (r.status === 503) {
            try {
              sessionStorage.removeItem(CONCIERGE_READY_KEY);
            } catch {
              /* ignore */
            }
          }
          throw new Error(data.error || "no reply");
        }

        const reader = r.body.getReader();
        const decoder = new TextDecoder();
        let buf = "";
        let full = "";
        let products: Product[] = [];
        let turnId: string | undefined;
        let orderId: string | undefined;
        let handoff = false;
        let fresh: Partial<Facts> | undefined;

        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          buf += decoder.decode(value, { stream: true });
          const frames = buf.split("\n\n");
          buf = frames.pop() ?? "";
          for (const frame of frames) {
            const line = frame.split("\n").find((l) => l.startsWith("data:"));
            if (!line) continue;
            let evt: {
              type?: string;
              v?: string;
              products?: Product[];
              suggestions?: string[];
              whatsapp?: string;
              turnId?: string;
              orderIntent?: { orderId?: string; hasProduct?: boolean };
              handoff?: boolean;
              facts?: Partial<Facts>;
            };
            try {
              evt = JSON.parse(line.slice(5).trim());
            } catch {
              continue;
            }
            if (evt.type === "delta" && evt.v) {
              full += evt.v;
              setStreaming(full);
            } else if (evt.type === "done") {
              products = evt.products ?? [];
              turnId = evt.turnId;
              handoff = evt.handoff === true;
              fresh = evt.facts;
              setSuggestions(evt.suggestions ?? []);
              if (evt.whatsapp) setWhatsapp(evt.whatsapp);
              if (evt.orderIntent?.orderId) {
                orderId = evt.orderIntent.orderId;
                // Count-only GA4 event (consent-gated like every track call):
                // no order id, product name, price or message text.
                track("concierge_order_intent", {
                  has_product: evt.orderIntent.hasProduct ? 1 : 0,
                  turn_number: next.filter((m) => m.role === "user").length,
                });
              }
            }
          }
        }

        if (!full.trim()) throw new Error("no reply");
        setMsgs([...next, { role: "assistant", content: full.trim(), products, turnId, orderId, handoff }]);
        if (fresh) {
          const merged = mergeFacts(facts, { ...fresh, products: products.map((p) => p.path) });
          setFacts(merged);
          if (choice === "yes") writeMemory("yes", merged);
        }
      } catch (e) {
        if ((e as Error).name === "AbortError") return;
        // reason is our own description, never the raw error/message text.
        track("chatbot_error", { reason: (e as Error).message === "Too many messages — please continue on WhatsApp" ? "rate_limited" : "no_reply" });
        setErrorMsg(describeError(e));
        setLastFailedText(content);
      } finally {
        setStreaming("");
        setBusy(false);
        abortRef.current = null;
      }
    },
    [busy, msgs, location, choice, facts],
  );

  function describeError(e: unknown) {
    const msg = e instanceof Error ? e.message : "";
    return msg === "Too many messages — please continue on WhatsApp"
      ? "একটু দ্রুত অনেকগুলো মেসেজ হয়ে গেছে, এক মিনিট পরে লিখুন"
      : "এই মুহূর্তে উত্তর দিতে পারছি না";
  }

  // Fire-and-forget with dedup — a failed rating is not worth interrupting
  // a conversation, but rapid double-clicks shouldn't send two requests.
  const rate = useCallback((turnId: string, value: 1 | -1) => {
    if (feedbackLock.current.has(turnId)) return;
    feedbackLock.current.add(turnId);
    track("chatbot_feedback", { value });
    setMsgs((prev) => prev.map((m) => (m.turnId === turnId ? { ...m, feedback: value } : m)));
    fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ turnId, value }),
    }).catch(() => {
      // Surface silently in dev — the UI already reflects the action optimistically
      if (import.meta.env.DEV) console.warn("[concierge] feedback POST failed for", turnId);
    });
  }, []);

  function reset() {
    abortRef.current?.abort();
    setMsgs([]);
    setStreaming("");
    setSuggestions([]);
    setErrorMsg(null);
    setWhatsapp(WHATSAPP_FALLBACK);
    try {
      sessionStorage.removeItem(STORE_KEY);
    } catch {
      /* ignore */
    }
    inputRef.current?.focus();
  }

  function decide(next: "yes" | "no") {
    if (!writeMemory(next, facts) && next === "yes") {
      setDataNote("এই ব্রাউজার কিছু সেভ করতে দিচ্ছে না, তাই মনে রাখা যাচ্ছে না।");
      setShowData(true);
      setChoice("no");
      return;
    }
    setChoice(next);
  }

  // One tap: what this browser kept, this chat on the screen, and the copy of
  // this chat in our log. Says so plainly if the log copy could not be removed.
  async function deleteAll() {
    setDeleting(true);
    setDataNote(null);
    abortRef.current?.abort();
    clearMemory();
    setChoice(null);
    setFacts(EMPTY_FACTS);
    setMsgs([]);
    setSuggestions([]);
    setErrorMsg(null);
    setLastFailedText(null);
    setWhatsapp(WHATSAPP_FALLBACK);
    let id: string | null = null;
    try {
      sessionStorage.removeItem(STORE_KEY);
      id = sessionStorage.getItem(SESSION_KEY);
    } catch {
      /* ignore */
    }
    let ok = true;
    if (id) {
      ok = await fetch("/api/concierge", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId: id }),
      }).then((res) => res.ok, () => false);
      // Keep the id after a failure, so "try again" still finds the same chat.
      if (ok) sessionStorage.removeItem(SESSION_KEY);
    }
    setDeleting(false);
    setDataNote(ok
      ? "মুছে ফেলা হয়েছে: এই চ্যাট আর এই ব্রাউজারে মনে রাখা তথ্য।"
      : "এই ব্রাউজার থেকে মুছেছে, কিন্তু আমাদের সার্ভারের কপিটা এখন মোছা গেল না। একটু পরে আবার চাপ দিন।");
  }

  const lastMsg = msgs[msgs.length - 1];
  const hasOrder = msgs.some((m) => m.orderId);
  const showCta = !busy && msgs.some((m) => m.products?.length || m.orderId || m.handoff);
  const askMemory = choice === null && !busy && lastMsg?.role === "assistant" && !lastMsg.handoff && hasFacts(facts);
  const remembers = choice === "yes" && hasFacts(facts);

  const chips = msgs.length === 0 ? OPENERS : suggestions;
  const launcherStyle = useMemo(
    () => ({
      backgroundColor: "#f4b942",
      width: 52,
      height: 52,
      right: "max(24px, env(safe-area-inset-right, 24px))",
      bottom: "calc(152px + var(--cookie-banner-height, 0px) + env(safe-area-inset-bottom, 0px))",
    }),
    [],
  );

  return (
    <>
      {/* Launcher — stacked above FloatingWhatsApp with safe-area awareness */}
      <button
        ref={launcherRef}
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close AI assistant" : "Open AI assistant — press / to open"}
        aria-expanded={open}
        aria-controls="concierge-panel"
        className="fixed z-50 rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0e27] focus-visible:ring-[#f4b942]"
        style={launcherStyle}
      >
        {open ? <X className="w-6 h-6" style={{ color: "#0a0e27" }} /> : <Bot className="w-6 h-6" style={{ color: "#0a0e27" }} />}
      </button>

      {open && (
        <div
          ref={panelRef}
          id="concierge-panel"
          role="dialog"
          aria-modal="true"
          aria-label="AI Premium Shop AI Assistant chat"
          // Phone: the whole screen. Larger screens: a panel beside the buttons.
          className="fixed z-[70] inset-x-0 top-0 h-[100dvh] flex flex-col overflow-hidden border-white/10 shadow-2xl sm:left-auto sm:top-auto sm:right-24 sm:bottom-[84px] sm:h-[min(620px,calc(100dvh-108px))] sm:w-[400px] sm:rounded-2xl sm:border"
          style={{ backgroundColor: "#0f1430", paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
        >
          <div className="pl-4 pr-2 py-2 border-b border-white/10 flex items-center gap-1" style={{ backgroundColor: "#151b3d" }}>
            <Bot className="w-5 h-5 flex-shrink-0" style={{ color: "#f4b942" }} />
            <div className="flex-1 min-w-0">
              <div className="text-sm font-bold text-white pl-1">AI Assistant</div>
              <div className="text-xs pl-1" style={{ color: MUTED }}>
                আমি AI, মানুষ নই
              </div>
            </div>
            {msgs.length > 0 && (
              <button
                onClick={reset}
                aria-label="Start a new conversation"
                title="New conversation"
                className={ICON_BTN}
              >
                <RotateCcw className="w-4 h-4" style={{ color: MUTED }} />
              </button>
            )}
            <button
              onClick={() => {
                setShowData((v) => !v);
                setDataNote(null);
              }}
              aria-label="Your data: see or delete"
              aria-expanded={showData}
              title="Your data"
              className={ICON_BTN}
            >
              <ShieldCheck className="w-5 h-5" style={{ color: showData ? "#f4b942" : MUTED }} />
            </button>
            <button onClick={() => setOpen(false)} aria-label="Close chat" title="Close" className={ICON_BTN}>
              <X className="w-5 h-5" style={{ color: MUTED }} />
            </button>
          </div>

          {/* A person is always one tap away. */}
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("chatbot_whatsapp_click", { location: "human_bar" })}
            className={`flex items-center justify-center gap-2 min-h-[44px] px-4 text-sm font-semibold border-b border-white/10 hover:bg-white/5 ${FOCUS} focus-visible:ring-inset`}
            style={{ color: "#4ade80" }}
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" /> মানুষের সাথে কথা বলুন (WhatsApp)
          </a>

          {showData && (
            <section aria-label="Your data" className="px-4 py-3 border-b border-white/10 text-sm space-y-2 max-h-[60%] overflow-y-auto flex-shrink-0" style={{ backgroundColor: "#11172f", color: "#e5e9f2" }}>
              <p className="font-semibold">এই ব্রাউজারে যা মনে রাখা আছে</p>
              {remembers ? (
                <ul className="list-disc pl-5 space-y-0.5" data-testid="concierge-remembered">
                  {facts.tasks.length > 0 && <li>কাজ: {facts.tasks.map((t) => TASK_LABEL_BN[t] ?? t).join(", ")}</li>}
                  {facts.scope && <li>{facts.scope === "team" ? "টিমের জন্য" : "নিজের জন্য"}</li>}
                  {facts.products.length > 0 && <li className="break-words">দেখা টুলের পেজ: {facts.products.join(", ")}</li>}
                </ul>
              ) : (
                <p style={{ color: MUTED }}>কিছু মনে রাখা নেই।</p>
              )}
              <p className="text-xs leading-relaxed" style={{ color: MUTED }}>
                উত্তর বানাতে আপনার লেখা একটা বাইরের AI সার্ভিসে যায়। সেবার মান দেখতে চ্যাটের কপি আমাদের কাছে প্রায় ৯০ দিন থাকতে পারে।{" "}
                <Link href="/privacy-policy" onClick={() => setOpen(false)} className={`underline ${FOCUS}`}>
                  প্রাইভেসি পলিসি
                </Link>
              </p>
              <button
                onClick={deleteAll}
                disabled={deleting}
                className={`inline-flex items-center gap-2 min-h-[44px] px-4 rounded-xl border border-white/20 font-semibold hover:bg-white/5 disabled:opacity-60 ${FOCUS}`}
                style={{ color: "#fca5a5" }}
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" /> {deleting ? "মোছা হচ্ছে…" : "এই চ্যাট ও মনে রাখা তথ্য মুছুন"}
              </button>
              <p role="status" className="text-xs">
                {dataNote}
              </p>
            </section>
          )}

          <div ref={scrollRef} role="log" aria-label="Conversation" tabIndex={0} className={`flex-1 min-h-0 overflow-y-auto overscroll-contain px-3 py-3 space-y-3 ${FOCUS} focus-visible:ring-inset`}>
            {msgs.length === 0 && (
              <div className="text-sm rounded-xl px-3 py-2 max-w-[90%]" style={{ backgroundColor: "#151b3d", color: "#c9ceda" }}>
                {remembers
                  ? "আবার দেখা হলো! আমি AI Premium Shop-এর AI সহকারী, মানুষ নই। আজ কী কাজে সাহায্য লাগবে বলুন।"
                  : "আসসালামু আলাইকুম! আমি AI Premium Shop-এর AI সহকারী, মানুষ নই। কী কাজে AI লাগবে বলুন, একসাথে দেখি কোনটা আপনার জন্য ঠিক। কেনা টুল কীভাবে ব্যবহার করবেন, সেটাও জিজ্ঞেস করতে পারেন।"}
              </div>
            )}

            {msgs.map((m, i) => (
              <div key={i} ref={m.role === "user" ? lastQuestionRef : undefined} className="space-y-2">
                <div className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                  <div
                    className="text-sm rounded-xl px-3 py-2 max-w-[90%] whitespace-pre-wrap leading-relaxed"
                    style={
                      m.role === "user"
                        ? { backgroundColor: "#f4b942", color: "#0a0e27" }
                        : { backgroundColor: "#151b3d", color: "#e5e9f2" }
                    }
                  >
                    {m.role === "assistant" ? renderBody(m.content, m.products, openProduct) : m.content}
                  </div>
                </div>
                {m.products && m.products.length > 0 && (
                  <div className="space-y-2">
                    {m.products.map((p) => (
                      <ProductCard key={p.path} product={p} onOpen={openProduct} />
                    ))}
                  </div>
                )}
                {m.role === "assistant" && m.turnId && (
                  <div className="flex items-center gap-1 pl-1">
                    {m.feedback ? (
                      <span className="text-xs" style={{ color: MUTED }}>
                        {m.feedback === 1 ? "ধন্যবাদ!" : "জানানোর জন্য ধন্যবাদ। WhatsApp-এ জিজ্ঞেস করলে মানুষ উত্তর দেবে।"}
                      </span>
                    ) : (
                      <>
                        <span className="text-xs mr-1" style={{ color: MUTED }}>
                          সাহায্য হলো?
                        </span>
                        <button
                          onClick={() => rate(m.turnId!, 1)}
                          aria-label="This answer was helpful"
                          className={ICON_BTN}
                        >
                          <ThumbsUp className="w-4 h-4" style={{ color: MUTED }} />
                        </button>
                        <button
                          onClick={() => rate(m.turnId!, -1)}
                          aria-label="This answer was not helpful"
                          className={ICON_BTN}
                        >
                          <ThumbsDown className="w-4 h-4" style={{ color: MUTED }} />
                        </button>
                      </>
                    )}
                  </div>
                )}
              </div>
            ))}

            {streaming && (
              <div className="flex justify-start">
                <div
                  className="text-sm rounded-xl px-3 py-2 max-w-[90%] whitespace-pre-wrap leading-relaxed"
                  style={{ backgroundColor: "#151b3d", color: "#e5e9f2" }}
                >
                  {streaming}
                  <span className="inline-block w-1.5 h-3.5 ml-0.5 align-middle animate-pulse motion-reduce:animate-none" style={{ backgroundColor: "#f4b942" }} />
                </div>
              </div>
            )}

            {busy && !streaming && (
              <div className="flex justify-start">
                <div className="text-sm rounded-xl px-3 py-2 inline-flex items-center gap-2" style={{ backgroundColor: "#151b3d", color: MUTED }}>
                  <Loader2 className="w-3.5 h-3.5 animate-spin motion-reduce:animate-none" aria-hidden="true" />
                  <span>দেখে বলছি…</span>
                </div>
              </div>
            )}

            {errorMsg && (
              <div className="text-sm rounded-xl px-3 py-2" style={{ backgroundColor: "rgba(239,68,68,0.12)", color: "#fca5a5" }}>
                {errorMsg}।{" "}
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => track("chatbot_whatsapp_click", { location: "error_fallback" })} className={`underline font-semibold ${FOCUS}`} style={{ color: "#4ade80" }}>
                  WhatsApp-এ মেসেজ করুন
                </a>
                ।
                {lastFailedText && (
                  <>
                    {" "}
                    <button onClick={() => send(lastFailedText)} className="underline font-semibold" style={{ color: "#f4b942" }}>
                      আবার চেষ্টা করুন
                    </button>
                  </>
                )}
              </div>
            )}

            {/* Once something has been recommended, the WhatsApp link carries
                those exact tools and prices — the customer arrives at sales
                with context instead of retyping the conversation. */}
            {showCta && (
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("chatbot_whatsapp_click", { location: lastMsg?.handoff ? "human_cta" : hasOrder ? "order_intent_cta" : "order_cta" })}
                className={`flex items-center justify-center gap-2 w-full min-h-[44px] px-3 py-2.5 rounded-xl text-sm font-bold hover:opacity-90 ${FOCUS}`}
                style={{ backgroundColor: "#008236", color: "#fff" }}
              >
                <MessageCircle className="w-4 h-4" />
                {lastMsg?.handoff ? "WhatsApp-এ টিমের সাথে কথা বলুন" : hasOrder ? "WhatsApp-এ অর্ডার শেষ করুন" : "এটা নিয়ে WhatsApp-এ কথা বলুন"}
              </a>
            )}

            {askMemory && (
              <div role="group" aria-label="Remember for next time?" className="rounded-xl border border-white/15 px-3 py-3 text-sm space-y-2" style={{ color: "#e5e9f2" }}>
                <p>
                  পরেরবার আবার শুরু থেকে বলতে না হয়, তাই আপনার কাজের ধরন আর দেখা টুলগুলো মনে রাখব? শুধু এই ব্রাউজারে থাকবে, সর্বোচ্চ ৯০ দিন। নাম, নম্বর বা চ্যাটের লেখা এতে থাকে না। উপরের ঢাল চিহ্নে চেপে যেকোনো সময় মুছতে পারবেন।
                </p>
                <div className="flex gap-2">
                  <button onClick={() => decide("yes")} className={`min-h-[44px] flex-1 rounded-xl border border-white/25 font-semibold hover:bg-white/5 ${FOCUS}`}>
                    মনে রাখুন
                  </button>
                  <button onClick={() => decide("no")} className={`min-h-[44px] flex-1 rounded-xl border border-white/25 font-semibold hover:bg-white/5 ${FOCUS}`}>
                    না, দরকার নেই
                  </button>
                </div>
              </div>
            )}

            {!busy && chips.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {chips.map((q) => (
                  <button
                    key={q}
                    onClick={() => send(q)}
                    className={`text-sm min-h-[44px] px-4 py-2 rounded-full border border-white/20 hover:border-white/40 hover:bg-white/5 text-left ${FOCUS}`}
                    style={{ color: "#f4b942" }}
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            <div ref={endRef} />
          </div>

          <div className="p-3 border-t border-white/10">
            <div className="flex gap-2">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                // A Bangla keyboard uses Enter to accept a word; that must not send.
                onKeyDown={(e) => e.key === "Enter" && !e.nativeEvent.isComposing && send(input)}
                maxLength={1500}
                enterKeyHint="send"
                autoComplete="off"
                placeholder="আপনার প্রশ্ন…"
                aria-label="Ask the AI assistant"
                className="flex-1 min-w-0 min-h-[44px] text-base rounded-xl px-3 py-2 border border-white/40 bg-transparent text-white placeholder:text-white/60 focus:border-[#f4b942]"
              />
              <button
                onClick={() => send(input)}
                disabled={busy || !input.trim()}
                aria-label="Send"
                className={`min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl disabled:opacity-40 ${FOCUS}`}
                style={{ backgroundColor: "#f4b942" }}
              >
                <Send className="w-4 h-4" style={{ color: "#0a0e27" }} />
              </button>
            </div>
            <p className="mt-2 text-xs flex items-start gap-1.5 leading-snug" style={{ color: MUTED }}>
              <ShieldCheck className="w-3.5 h-3.5 flex-shrink-0 mt-px" aria-hidden="true" />
              <span>Never share a PIN or OTP. AI ভুল করতে পারে, দাম প্রোডাক্ট পেজে মিলিয়ে নিন।</span>
            </p>
          </div>
        </div>
      )}
    </>
  );
}
