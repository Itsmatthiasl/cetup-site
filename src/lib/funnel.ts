/**
 * Sends the Book a call quiz's steps and leads to Client HQ (Supabase), which
 * feeds the Cetup tracker. The publishable key is public by design: Client HQ's
 * row rules only let it add events and quiz leads, never read anything back.
 */
const CLIENT_HQ_URL = "https://hsoohgsnuoyiljdpnhup.supabase.co/rest/v1";
const CLIENT_HQ_KEY = "sb_publishable_o3kliwqyaJlhSZDt-P7OgQ_CpbP_Umg";
const SESSION_KEY = "cetup-funnel-session";
const SESSION_MS = 30 * 60 * 1000;

export type FunnelEvent =
  | "landing_view"
  | "quiz_start"
  | "quiz_qualified"
  | "contact_saved"
  | "booking_completed";

type Session = {
  id: string;
  started: number;
  utm_campaign: string | null;
  utm_source: string | null;
  utm_medium: string | null;
};

export type QuizLead = {
  name: string;
  email: string;
  phone: string;
  phoneCountry: string;
  answers: Record<string, string>;
};

const clean = (value: string | null) =>
  value ? value.replace(/[^a-zA-Z0-9_. -]/g, "").slice(0, 100) || null : null;

function enabled(): boolean {
  if (typeof window === "undefined") return false;
  const flag = new URLSearchParams(window.location.search).get("analytics");
  if (flag === "off") return false;
  const local = ["localhost", "127.0.0.1"].includes(window.location.hostname);
  return !local || flag === "on";
}

function session(): Session {
  const params = new URLSearchParams(window.location.search);
  const campaign = clean(params.get("utm_campaign"));
  let current: Session | null = null;
  try {
    current = JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null");
  } catch {}
  const expired = !current?.id || Date.now() - current.started > SESSION_MS;
  if (!current || expired || (campaign && campaign !== current.utm_campaign)) {
    current = {
      id: crypto.randomUUID(),
      started: Date.now(),
      utm_campaign: campaign,
      utm_source: clean(params.get("utm_source")),
      utm_medium: clean(params.get("utm_medium")),
    };
  }
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(current));
  } catch {}
  return current;
}

function post(table: string, body: object): Promise<Response> {
  return fetch(`${CLIENT_HQ_URL}/${table}`, {
    method: "POST",
    credentials: "omit",
    keepalive: true,
    headers: {
      "Content-Type": "application/json",
      apikey: CLIENT_HQ_KEY,
      Prefer: "return=minimal",
    },
    body: JSON.stringify(body),
  });
}

/** Records one funnel step. Never throws and never blocks the visitor. */
export function trackFunnel(event: FunnelEvent, leadId: string | null = null): void {
  if (!enabled()) return;
  const s = session();
  post("funnel_events", {
    session_id: s.id,
    event_name: event,
    lead_id: leadId,
    utm_campaign: s.utm_campaign,
    utm_source: s.utm_source,
    utm_medium: s.utm_medium,
  }).catch(() => {});
}

/** Saves the quiz lead and returns its id, or null if it could not be saved. */
export async function saveQuizLead(lead: QuizLead): Promise<string | null> {
  if (!enabled()) return null;
  const s = session();
  const id = crypto.randomUUID();
  try {
    const response = await post("leads", {
      id,
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
      phone_country: lead.phoneCountry,
      source: "Website",
      quiz_answers: lead.answers,
      funnel_session_id: s.id,
      utm_campaign: s.utm_campaign,
      utm_source: s.utm_source,
      utm_medium: s.utm_medium,
    });
    if (!response.ok) return null;
    trackFunnel("contact_saved", id);
    return id;
  } catch {
    return null;
  }
}

/** True for Calendly's confirmed-booking message from the embedded scheduler. */
export function isCalendlyBooking(event: MessageEvent): boolean {
  if (event.origin !== "https://calendly.com") return false;
  const data = event.data as { event?: unknown } | null;
  return typeof data === "object" && data !== null && data.event === "calendly.event_scheduled";
}
