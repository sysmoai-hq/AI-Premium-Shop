import { Component, type ReactNode } from "react";
import { AIPS_WHATSAPP_NUMBER } from "../lib/whatsapp";

/* Without a boundary, one script file that fails to arrive (a dropped mobile
   connection, or a file replaced by a newer deploy) makes React unmount the
   whole tree: an empty dark screen with no way to order. This reloads once for
   a missing file, and otherwise shows a reload button and a WhatsApp link.

   It is bundled with the entry script and uses inline styles on purpose: the
   thing that just failed may be any other file, the stylesheet included. */

const RELOAD_KEY = "aips-load-retry-at";
const RELOAD_GAP_MS = 60_000;
const MISSING_FILE = /dynamically imported module|module script failed|unable to preload|loading (css )?chunk/i;

// True only when the attempt could be recorded, so a reload can never loop.
function claimReload(): boolean {
  try {
    const last = Number(sessionStorage.getItem(RELOAD_KEY) || 0);
    if (Date.now() - last < RELOAD_GAP_MS) return false;
    sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
    return true;
  } catch {
    return false;
  }
}

type Props = {
  children: ReactNode;
  /** For add-ons such as the floating button: drop them and keep the page. */
  optional?: boolean;
};

export default class LoadFailureBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    if (this.props.optional) return;
    const message = error instanceof Error ? error.message : String(error);
    if (MISSING_FILE.test(message) && claimReload()) window.location.reload();
  }

  render() {
    if (!this.state.failed) return this.props.children;
    if (this.props.optional) return null;

    const text = `Hi AI Premium Shop, this page did not load for me: ${window.location.pathname}`;
    const button = {
      display: "block",
      width: "100%",
      minHeight: 48,
      lineHeight: "48px",
      borderRadius: 12,
      fontSize: 16,
      fontWeight: 700,
      textAlign: "center" as const,
      textDecoration: "none",
    };

    return (
      <main
        role="alert"
        data-testid="load-failure"
        style={{ maxWidth: 420, margin: "0 auto", padding: "64px 20px", color: "#ffffff" }}
      >
        <h1 style={{ fontSize: 22, lineHeight: 1.3 }}>This page did not load completely</h1>
        <p style={{ lineHeight: 1.6, opacity: 0.85 }}>
          Check your connection and reload, or ask us on WhatsApp.
        </p>
        <p lang="bn" style={{ lineHeight: 1.7, opacity: 0.85 }}>
          পেজটি পুরোপুরি লোড হয়নি। আবার লোড করুন, অথবা WhatsApp-এ জানান।
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          style={{ ...button, marginTop: 24, border: 0, background: "#ffffff", color: "#0a0e27", cursor: "pointer" }}
        >
          Reload page
        </button>
        <a
          href={`https://wa.me/${AIPS_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{ ...button, marginTop: 12, background: "#25d366", color: "#06210f" }}
        >
          Ask on WhatsApp
        </a>
      </main>
    );
  }
}
