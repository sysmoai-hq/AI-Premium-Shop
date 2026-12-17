/**
 * Builds the AI assistant into the site. The button still appears only while
 * the server answers "ready" (see ConciergeGate), so the Worker variable
 * CONCIERGE_AI_ENABLED switches it off without a deploy. A live
 * POST /api/concierge returned real answers on 2026-12-18 before this was set.
 */
export const CONCIERGE_AI_ENABLED: boolean = true;

/** sessionStorage key for the last "can the assistant answer?" check (ConciergeGate). */
export const CONCIERGE_READY_KEY = "aips.concierge.ready";
