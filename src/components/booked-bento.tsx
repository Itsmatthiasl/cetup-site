"use client";

import { useEffect, useState } from "react";
import { usePrefersReducedMotion, useRevealed } from "@/lib/motion";

const THREAD = [
  { kind: "us", text: "Hi, saw your post on outbound. Worth connecting?" },
  { kind: "them", text: "Sure, happy to connect." },
  { kind: "us", text: "We help founders turn LinkedIn into booked calls. Open to a quick chat?" },
  { kind: "them", text: "Yes, send over a time." },
  { kind: "evt", text: "Meeting booked · Tue 14:00" },
] as const;

const FEED = [
  { booked: true, title: "Meeting booked", who: "Head of Growth, Series A SaaS", when: "Tue 14:00" },
  { booked: false, title: "Reply received", who: "Founder, B2B fintech", when: "just now" },
  { booked: true, title: "Meeting booked", who: "VP Sales, growth agency", when: "Wed 10:30" },
  { booked: false, title: "Invite accepted", who: "CEO, DevTools startup", when: "Thu 16:00" },
  { booked: true, title: "Meeting booked", who: "COO, consulting firm", when: "Fri 11:15" },
  { booked: false, title: "Connection accepted", who: "Founder, RevOps platform", when: "just now" },
] as const;

const STEPS = [
  ["Connection request sent", "Head of Growth, Series A SaaS"],
  ["Request accepted", "Example timing"],
  ["Reply received", "“Open to a quick call”"],
  ["Meeting booked", "Tue 14:00 · invite sent"],
] as const;

const BARS = ["22%", "30%", "26%", "40%", "38%", "52%", "48%", "62%", "70%", "66%", "80%", "100%"];
const EVENTS = [
  { col: 2, row: 3 },
  { col: 3, row: 5 },
  { col: 4, row: 2 },
  { col: 4, row: 6 },
  { col: 5, row: 4 },
  { col: 6, row: 6 },
  { col: 3, row: 7 },
  { col: 6, row: 3 },
];

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function Check() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8.5l3.2 3.2L13 5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function BookedBento() {
  const reduced = usePrefersReducedMotion();
  const { ref, shown } = useRevealed<HTMLElement>(0.15);
  const [thread, setThread] = useState<Array<(typeof THREAD)[number]>>([]);
  const [typing, setTyping] = useState(false);
  const [notes, setNotes] = useState<Array<(typeof FEED)[number] & { id: number }>>([]);
  const [calls, setCalls] = useState(reduced ? 24 : 0);
  const [barsOn, setBarsOn] = useState(false);
  const [eventsOn, setEventsOn] = useState(0);
  const [stepsOn, setStepsOn] = useState(0);

  useEffect(() => {
    if (!shown) return;
    if (reduced) {
      const frame = requestAnimationFrame(() => {
        setThread([...THREAD]);
        setCalls(24);
        setBarsOn(true);
        setEventsOn(EVENTS.length);
        setStepsOn(STEPS.length);
        setNotes(FEED.slice(0, 4).map((item, id) => ({ ...item, id })));
      });
      return () => cancelAnimationFrame(frame);
    }

    let stop = false;
    const runThread = async () => {
      while (!stop) {
        setThread([]);
        setTyping(false);
        for (const message of THREAD) {
          if (stop) return;
          if (message.kind === "them") {
            setTyping(true);
            await sleep(950);
            if (stop) return;
            setTyping(false);
          } else {
            await sleep(600);
          }
          if (stop) return;
          setThread((current) => [...current, message]);
          await sleep(message.kind === "evt" ? 4200 : 1300);
        }
      }
    };
    void runThread();

    let noteId = 0;
    const pushNote = () => {
      const item = FEED[noteId % FEED.length];
      const id = noteId;
      noteId += 1;
      setNotes((current) => [{ ...item, id }, ...current].slice(0, 4));
    };
    pushNote();
    const soon = window.setTimeout(pushNote, 450);
    const soon2 = window.setTimeout(pushNote, 900);
    const feedTimer = window.setInterval(pushNote, 2600);

    const count = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / 1800);
        const eased = 1 - (1 - progress) ** 3;
        setCalls(Math.round(24 * eased));
        if (progress < 1 && !stop) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    count();
    const countTimer = window.setInterval(count, 10000);
    const bars = window.setTimeout(() => setBarsOn(true), 200);

    const playEvents = () => {
      setEventsOn(0);
      EVENTS.forEach((_, index) => {
        window.setTimeout(() => setEventsOn(index + 1), 500 + index * 480);
      });
    };
    playEvents();
    const eventTimer = window.setInterval(playEvents, 500 + EVENTS.length * 480 + 3600);

    const playSteps = () => {
      setStepsOn(0);
      STEPS.forEach((_, index) => {
        window.setTimeout(() => setStepsOn(index + 1), 800 + index * 1100);
      });
    };
    playSteps();
    const stepTimer = window.setInterval(playSteps, 800 + STEPS.length * 1100 + 3400);

    return () => {
      stop = true;
      window.clearTimeout(soon);
      window.clearTimeout(soon2);
      window.clearTimeout(bars);
      window.clearInterval(feedTimer);
      window.clearInterval(countTimer);
      window.clearInterval(eventTimer);
      window.clearInterval(stepTimer);
    };
  }, [shown, reduced]);

  return (
    <section className="sp-sec" ref={ref} aria-labelledby="meetings-title">
      <div className="sp-sh">
        <span className="lab">Booked-call proof</span>
        <h2 id="meetings-title">
          Meetings, <span className="g">landing on your calendar.</span>
        </h2>
        <span className="mono sp-note">Example data — sequences and notifications are illustrative</span>
      </div>
      <div className="sp-in">
        <div className="sp-bento">
          <article className="sp-bc sp-s5">
            <span className="sp-ex">Example</span>
            <h3>The conversation</h3>
            <p className="d">From first message to a time on the calendar.</p>
            <div className="sp-who">
              <span className="sp-bav" />
              <div>
                <b>Head of Growth</b>
                <small>Series A SaaS</small>
              </div>
            </div>
            <div className="sp-thr" aria-hidden="true">
              {thread.map((message) =>
                message.kind === "evt" ? (
                  <div key={message.text} className="sp-evt">
                    {message.text}
                  </div>
                ) : (
                  <div key={message.text} className={`sp-bub ${message.kind}`}>
                    {message.text}
                  </div>
                ),
              )}
              {typing ? (
                <div className="sp-typing">
                  <i />
                  <i />
                  <i />
                </div>
              ) : null}
            </div>
          </article>

          <article className="sp-bc sp-s4">
            <span className="sp-ex">Example</span>
            <h3>Meeting booked, as it happens</h3>
            <p className="d">Notifications land in real time.</p>
            <div className="sp-feed" aria-hidden="true">
              {notes.map((note) => (
                <div key={note.id} className="sp-ni">
                  <span className="sp-bav" />
                  <div>
                    <span className={`sp-tg${note.booked ? "" : " n"}`}>{note.title}</span>
                    <small>{note.who}</small>
                  </div>
                  <time>{note.when}</time>
                </div>
              ))}
            </div>
          </article>

          <article className="sp-bc sp-s3">
            <span className="sp-ex">Example</span>
            <h3>Calls booked</h3>
            <p className="d">Month to date.</p>
            <div className="sp-big">
              <span>{calls}</span>
              <small>calls</small>
            </div>
            <div className={`sp-bars${barsOn || reduced ? " on" : ""}`} aria-hidden="true">
              {BARS.map((height, index) => (
                <i key={height + index} style={{ ["--h" as string]: height, ["--i" as string]: index }} />
              ))}
            </div>
          </article>

          <article className="sp-bc sp-s7">
            <span className="sp-ex">Example</span>
            <h3>Calendar invites landing</h3>
            <p className="d">Invites drop onto the calendar as calls are booked.</p>
            <div className="sp-cal" aria-hidden="true">
              <span />
              {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, index) => (
                <span key={day} className="dh" style={{ gridColumn: index + 2 }}>
                  {day}
                </span>
              ))}
              {["9:00", "10:00", "11:00", "12:00", "13:00", "14:00"].map((hour, row) => (
                <span key={hour} style={{ display: "contents" }}>
                  <span className="hr" style={{ gridRow: row + 2, gridColumn: 1 }}>
                    {hour}
                  </span>
                  {[2, 3, 4, 5, 6].map((col) => (
                    <span key={col} className="cell" style={{ gridRow: row + 2, gridColumn: col }} />
                  ))}
                </span>
              ))}
              {EVENTS.map((event, index) => (
                <div
                  key={`${event.col}-${event.row}`}
                  className={`ev${index < eventsOn ? " on" : ""}`}
                  style={{ gridColumn: event.col, gridRow: event.row }}
                >
                  Intro call
                  <span />
                </div>
              ))}
            </div>
          </article>

          <article className="sp-bc sp-s5">
            <span className="sp-ex">Example</span>
            <h3>One sequence, start to booked call</h3>
            <p className="d">Every thread follows the same path.</p>
            <div className="sp-seq">
              {STEPS.map(([title, detail], index) => (
                <div key={title} className={`sp-sq${index < stepsOn ? " done" : ""}`}>
                  <span className="dot">
                    <Check />
                  </span>
                  <span>
                    <b>{title}</b>
                    <small>{detail}</small>
                  </span>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
