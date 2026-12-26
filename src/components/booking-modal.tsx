"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { dialCodes } from "@/lib/dial-codes";
import { calendlyEmbedUrl, calendlyFallbackUrl, type BookingGuest } from "@/lib/booking";
import { isCalendlyBooking, saveQuizLead, trackFunnel, type BookingButton } from "@/lib/funnel";

export const bookingQuestions = [
  {
    id: "posting",
    title: "Are you currently posting on LinkedIn?",
    options: [
      { id: "yes", label: "Yes" },
      { id: "no", label: "No" },
    ],
  },
  {
    id: "role",
    title: "What would you describe yourself as?",
    options: [
      { id: "founder", label: "Founder" },
      { id: "c_suite", label: "C-Suite" },
      { id: "operator", label: "Operator" },
      { id: "freelancer", label: "Freelancer" },
      { id: "employee", label: "Employee" },
    ],
  },
  {
    id: "revenue",
    title: "What’s your total monthly revenue?",
    options: [
      { id: "pre_revenue", label: "Pre revenue" },
      { id: "1k_5k", label: "$1,000 to $5,000" },
      { id: "5k_15k", label: "$5,000 to $15,000" },
      { id: "15k_30k", label: "$15,000 to $30,000" },
      { id: "30k_plus", label: "$30,000+" },
    ],
  },
  {
    id: "prior_services",
    title: "Have you ever bought agency or consulting services before?",
    options: [
      { id: "yes", label: "Yes" },
      { id: "no", label: "No" },
    ],
  },
] as const;

const purposes = [
  "Get to know you and your business",
  "Give you an overview of our LinkedIn content and personal branding approach",
  "Decide if—and how—we can help you, and provide as much value as possible, no matter what",
];

type Phase = "quiz" | "contact" | "time";
type CalStatus = "loading" | "ready" | "slow" | "error";

type Country = { code: string; dial: string; name: string };

function countryName(code: string, names: Intl.DisplayNames): string {
  if (code === "GB") return "England / United Kingdom";
  try {
    return names.of(code) || code;
  } catch {
    return code;
  }
}

function validateContact(name: string, email: string, phone: string): string | null {
  const cleanName = name.trim().replace(/\s+/g, " ");
  if (cleanName.length < 2 || cleanName.length > 70) {
    return "Please enter your full name (2–70 characters).";
  }
  const cleanEmail = email.trim();
  if (cleanEmail.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return "Please enter a valid email address.";
  }
  const raw = phone.trim();
  const digits = raw.replace(/\D/g, "");
  if (!/^[\d\s().+-]{7,32}$/.test(raw) || digits.length < 7 || digits.length > 15) {
    return "Please enter a valid phone number, including your country code.";
  }
  return null;
}

function internationalPhone(local: string, dial: string): string {
  const trimmed = local.trim().replace(/\s+/g, " ");
  if (trimmed.startsWith("+") || trimmed.startsWith("00")) return trimmed.replace(/^00/, "+");
  return `${dial} ${trimmed.replace(/^\+/, "")}`;
}

function loadCalendly(): Promise<NonNullable<Window["Calendly"]>> {
  if (window.Calendly?.initInlineWidget) return Promise.resolve(window.Calendly);
  return new Promise((resolve, reject) => {
    const fail = () => reject(new Error("calendar_unavailable"));
    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-cetup-calendly="1"]',
    );
    const finish = () => {
      if (window.Calendly?.initInlineWidget) resolve(window.Calendly);
      else fail();
    };
    if (existing) {
      existing.addEventListener("load", finish, { once: true });
      existing.addEventListener("error", fail, { once: true });
      return;
    }
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    script.dataset.cetupCalendly = "1";
    const timer = window.setTimeout(fail, 12000);
    script.onload = () => {
      window.clearTimeout(timer);
      finish();
    };
    script.onerror = () => {
      window.clearTimeout(timer);
      fail();
    };
    document.head.append(script);
  });
}

export function BookingModal({ open, button, onClose }: { open: boolean; button: BookingButton; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const embedRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("quiz");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [quizError, setQuizError] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("US");
  const [query, setQuery] = useState("");
  const [contactError, setContactError] = useState("");
  const [guest, setGuest] = useState<BookingGuest | null>(null);
  const [calStatus, setCalStatus] = useState<CalStatus>("loading");
  const [showReload, setShowReload] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const leadId = useRef<string | null>(null);
  const booked = useRef(false);
  const answered = useRef(new Set<string>());
  const step = useRef<string>(bookingQuestions[0].id);

  useEffect(() => {
    step.current = phase === "quiz" ? bookingQuestions[index].id : phase;
  }, [phase, index]);

  // Closing the quiz and leaving the page both count as stopping, once, unless they booked.
  useEffect(() => {
    if (!open) return;
    trackFunnel("quiz_start", null, button);
    let sent = false;
    const stopped = () => {
      if (sent || booked.current) return;
      sent = true;
      trackFunnel("quiz_closed", leadId.current, step.current);
    };
    window.addEventListener("pagehide", stopped);
    return () => {
      window.removeEventListener("pagehide", stopped);
      stopped();
    };
  }, [open, button]);

  useEffect(() => {
    if (!open || phase !== "time") return;
    const onMessage = (event: MessageEvent) => {
      if (booked.current || !isCalendlyBooking(event)) return;
      booked.current = true;
      if (leadId.current) trackFunnel("booking_completed", leadId.current);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [open, phase]);

  const names = useMemo(() => new Intl.DisplayNames(["en"], { type: "region" }), []);
  const countries = useMemo<Country[]>(() => {
    const priority = ["AU", "GB", "US"];
    const list = dialCodes.map((row) => ({
      code: row.code,
      dial: row.dial,
      name: countryName(row.code, names),
    }));
    list.sort((a, b) => {
      const ai = priority.indexOf(a.code);
      const bi = priority.indexOf(b.code);
      if (ai >= 0 || bi >= 0) return (ai < 0 ? 3 : ai) - (bi < 0 ? 3 : bi);
      return a.name.localeCompare(b.name);
    });
    return list;
  }, [names]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return countries;
    return countries.filter((row) =>
      `${row.name} ${row.code} ${row.dial}`.toLowerCase().includes(needle),
    );
  }, [countries, query]);

  const selected = countries.find((row) => row.code === country) ?? countries.find((row) => row.code === "US");

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => {
      const node =
        phase === "contact"
          ? document.getElementById("bk-name")
          : phase === "time"
            ? document.getElementById("bk-time-title")
            : document.getElementById("bk-quiz-title");
      node?.focus();
    });
    return () => cancelAnimationFrame(frame);
  }, [open, phase, index]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        const picker = document.getElementById("bk-country") as HTMLDetailsElement | null;
        if (picker?.open) {
          event.preventDefault();
          event.stopPropagation();
          picker.open = false;
          return;
        }
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const nodes = [...dialogRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, summary, [tabindex]:not([tabindex="-1"])',
      )].filter((node) => !node.hasAttribute("disabled") && node.tabIndex !== -1 && node.offsetParent !== null);
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || phase !== "time" || !guest) return;
    const parent = embedRef.current;
    if (!parent) return;
    let cancel = false;
    parent.replaceChildren();
    const url = calendlyEmbedUrl(guest);
    if (!url) {
      const frame = requestAnimationFrame(() => {
        if (!cancel) {
          setCalStatus("error");
          setShowReload(true);
        }
      });
      return () => {
        cancel = true;
        cancelAnimationFrame(frame);
      };
    }
    const slowTimer = window.setTimeout(() => {
      if (!cancel) {
        setCalStatus((current) => (current === "loading" ? "slow" : current));
        setShowReload(true);
      }
    }, 15000);
    loadCalendly()
      .then((api) => {
        if (cancel) return;
        api.initInlineWidget({ url, parentElement: parent, resize: false });
        const iframe = parent.querySelector("iframe");
        if (!iframe) throw new Error("unavailable");
        iframe.title = "Book your CETUP strategy call";
        iframe.referrerPolicy = "strict-origin-when-cross-origin";
        iframe.onload = () => {
          if (cancel) return;
          window.clearTimeout(slowTimer);
          setCalStatus("ready");
          setShowReload(true);
        };
      })
      .catch(() => {
        if (cancel) return;
        window.clearTimeout(slowTimer);
        setCalStatus("error");
        setShowReload(true);
      });
    return () => {
      cancel = true;
      window.clearTimeout(slowTimer);
      parent.replaceChildren();
    };
  }, [open, phase, guest, attempt]);

  if (!open) return null;

  const question = bookingQuestions[index];
  const fallback = guest ? calendlyFallbackUrl(guest) : calendlyFallbackUrl({ name: "", email: "", phone: "" });

  const choose = (optionId: string) => {
    setAnswers((current) => ({ ...current, [question.id]: optionId }));
    setQuizError(false);
    if (!answered.current.has(question.id)) {
      answered.current.add(question.id);
      trackFunnel("quiz_answered", null, question.id);
    }
    if (index < bookingQuestions.length - 1) setIndex(index + 1);
    else {
      trackFunnel("quiz_qualified");
      setPhase("contact");
    }
  };

  const onQuizKey = (event: React.KeyboardEvent) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key.length !== 1) return;
    const target = event.target;
    if (target instanceof HTMLElement && target.closest("input, textarea, select")) return;
    const letter = event.key.toLowerCase().charCodeAt(0) - 97;
    if (letter < 0 || letter >= question.options.length) return;
    event.preventDefault();
    choose(question.options[letter].id);
  };

  const submitContact = (event: React.FormEvent) => {
    event.preventDefault();
    const message = validateContact(name, email, phone);
    if (message || !selected) {
      setContactError(message || "Please enter a valid phone number, including your country code.");
      return;
    }
    setContactError("");
    const nextGuest = {
      name: name.trim().replace(/\s+/g, " "),
      email: email.trim().toLowerCase(),
      phone: internationalPhone(phone, selected.dial),
    };
    setGuest(nextGuest);
    if (!leadId.current) {
      saveQuizLead({ ...nextGuest, phoneCountry: selected.code, answers }).then((id) => {
        leadId.current = id;
      });
    }
    setCalStatus("loading");
    setShowReload(false);
    setPhase("time");
  };

  const statusText =
    calStatus === "ready"
      ? "Select an available date and time below."
      : calStatus === "slow"
        ? "The calendar is taking a little longer. Try reloading it."
        : calStatus === "error"
          ? "The calendar couldn’t load. Please try again."
          : "Loading available times…";

  return (
    <div className="bk-overlay" data-booking-open="" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <div
        className="bk-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby={phase === "quiz" ? "bk-quiz-title" : phase === "contact" ? "bk-contact-title" : "bk-time-title"}
        ref={dialogRef}
        onKeyDown={phase === "quiz" ? onQuizKey : undefined}
      >
        <aside className="bk-intro">
          <div className="bk-badge"><i />Book a demo</div>
          <h2>What time suits you?</h2>
          <p>Schedule an intro call with the CETUP team. Let’s get to know your business, where you want to go, and how we can help you get there.</p>
          <p className="bk-purpose">The purpose of this meeting is to:</p>
          <ul>
            {purposes.map((item) => (
              <li key={item}><span>✓</span>{item}</li>
            ))}
          </ul>
          <div className="bk-note">
            <span>↗</span>
            <p>A few quick questions first.<br /><strong>Then pick a time that works for you.</strong></p>
          </div>
        </aside>
        <div className="bk-card">
          <button type="button" className="bk-x" onClick={onClose} aria-label="Close">
            ×
          </button>
          {phase === "quiz" ? (
            <form
              onSubmit={(event) => {
                event.preventDefault();
                const chosen = answers[question.id];
                if (!chosen) {
                  setQuizError(true);
                  return;
                }
                choose(chosen);
              }}
            >
              <div className="bk-head">
                <span className="bk-eye">LET’S START WITH YOU</span>
                <span className="bk-count">{index + 1} / {bookingQuestions.length}</span>
              </div>
              <div className="bk-bar" aria-hidden="true">
                <span style={{ width: `${((index + 1) / bookingQuestions.length) * 100}%` }} />
              </div>
              <fieldset>
                <legend id="bk-quiz-title" tabIndex={-1}>{question.title}</legend>
                <div className="bk-options">
                  {question.options.map((option, optionIndex) => (
                    <label key={option.id} className={answers[question.id] === option.id ? "on" : undefined}>
                      <input
                        type="radio"
                        name="answer"
                        value={option.id}
                        checked={answers[question.id] === option.id}
                        onChange={() => choose(option.id)}
                      />
                      <span className="key">{String.fromCharCode(65 + optionIndex)}</span>
                      {option.label}
                    </label>
                  ))}
                </div>
              </fieldset>
              <p className="bk-error" role="alert" hidden={!quizError}>Choose an answer to continue.</p>
              <div className="bk-nav">
                {index > 0 ? (
                  <button type="button" className="bk-back" onClick={() => { setQuizError(false); setIndex(index - 1); }}>
                    ← Back
                  </button>
                ) : <span />}
                <span className="bk-hint">Choose an answer to continue →</span>
              </div>
              <p className="bk-foot">Four quick questions. A more useful conversation.</p>
            </form>
          ) : null}

          {phase === "contact" ? (
            <form onSubmit={submitContact} noValidate autoComplete="on">
              <span className="bk-eye">ONE LAST THING</span>
              <h2 id="bk-contact-title" tabIndex={-1}>Where can we reach you?</h2>
              <p className="bk-lead">Leave your details, then choose a time for your call.</p>
              <label htmlFor="bk-name">Full name</label>
              <input
                id="bk-name"
                name="name"
                autoComplete="name"
                required
                minLength={2}
                maxLength={70}
                placeholder="Your name"
                value={name}
                onChange={(event) => { setName(event.target.value); setContactError(""); }}
              />
              <label htmlFor="bk-email">Email address</label>
              <input
                id="bk-email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                required
                maxLength={254}
                placeholder="you@company.com"
                value={email}
                onChange={(event) => { setEmail(event.target.value); setContactError(""); }}
              />
              <label htmlFor="bk-phone">Phone number</label>
              <div className="bk-phone">
                <details id="bk-country">
                  <summary aria-label="Choose phone country code">{selected ? `${selected.code} ${selected.dial}` : "US +1"}</summary>
                  <div className="bk-pop">
                    <label htmlFor="bk-country-search">Search country or code</label>
                    <input
                      id="bk-country-search"
                      type="search"
                      autoComplete="off"
                      placeholder="Country or +code"
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                    />
                    <select
                      id="bk-phone-country"
                      name="phone_country"
                      autoComplete="country"
                      aria-label="Phone country code"
                      size={6}
                      required
                      value={filtered.some((row) => row.code === country) ? country : ""}
                      onChange={(event) => {
                        if (!event.target.value) return;
                        setCountry(event.target.value);
                        setQuery("");
                        const picker = document.getElementById("bk-country") as HTMLDetailsElement | null;
                        if (picker) picker.open = false;
                        document.getElementById("bk-phone")?.focus();
                      }}
                    >
                      <option value="" hidden>Select a country</option>
                      {filtered.map((row) => (
                        <option key={row.code} value={row.code}>{row.name} ({row.dial})</option>
                      ))}
                    </select>
                    <p hidden={filtered.length > 0}>No matching countries.</p>
                  </div>
                </details>
                <input
                  id="bk-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  required
                  maxLength={32}
                  placeholder="Your phone number"
                  value={phone}
                  onChange={(event) => { setPhone(event.target.value); setContactError(""); }}
                />
              </div>
              <p className="bk-error" role="alert" tabIndex={-1} hidden={!contactError}>{contactError}</p>
              <button className="btn pri lg bk-submit" type="submit">Choose a time →</button>
              <button
                className="bk-back"
                type="button"
                onClick={() => { setContactError(""); setIndex(bookingQuestions.length - 1); setPhase("quiz"); }}
              >
                ← Back to questions
              </button>
              <p className="bk-consent">By submitting, you agree that CETUP may contact you about your enquiry. Your answers help us prepare for your call.</p>
            </form>
          ) : null}

          {phase === "time" ? (
            <section aria-labelledby="bk-time-title">
              <span className="bk-eye">LET’S FIND A TIME</span>
              <h2 id="bk-time-title" tabIndex={-1}>Choose your time.</h2>
              <p className="bk-lead">Book your call below.</p>
              <p className="bk-status" role="status">{statusText}</p>
              {showReload ? (
                <button type="button" className="bk-back" onClick={() => { setCalStatus("loading"); setShowReload(false); setAttempt((value) => value + 1); }}>
                  Reload calendar
                </button>
              ) : null}
              {calStatus === "error" ? (
                <a className="bk-fallback" href={fallback} target="_blank" rel="noopener noreferrer">
                  Open the calendar in a new tab
                </a>
              ) : null}
              <div className="bk-embed" ref={embedRef} />
            </section>
          ) : null}
        </div>
      </div>
    </div>
  );
}

const BookingContext = createContext<(button: BookingButton) => void>(() => {});

export function useBooking(): (button: BookingButton) => void {
  return useContext(BookingContext);
}

export function BookingRoot({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [session, setSession] = useState(0);
  const [button, setButton] = useState<BookingButton>("header");
  const trigger = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (window.location.pathname === "/") trackFunnel("landing_view");
  }, []);

  const openBooking = (from: BookingButton) => {
    trigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setSession((value) => value + 1);
    setButton(from);
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };

  return (
    <BookingContext.Provider value={openBooking}>
      {children}
      <BookingModal key={session} open={open} button={button} onClose={close} />
    </BookingContext.Provider>
  );
}

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (options: { url: string; parentElement: HTMLElement; resize?: boolean }) => void;
    };
  }
}
