"use client";

import { useEffect, useRef, useState } from "react";
import {
  exampleBoard,
  exampleCampaigns,
  exampleContent,
  exampleIncoming,
  exampleInbox,
  systemTabs,
  type ExamplePerson,
} from "@/config/site";
import { usePrefersReducedMotion, useRevealed } from "@/lib/motion";
import { Channel } from "@/components/marks";

const sparks = [
  "M0 20 L20 17 L40 18 L60 12 L80 13 L100 7 L120 4",
  "M0 18 L20 16 L40 17 L60 14 L80 10 L100 11 L120 8",
  "M0 22 L20 20 L40 16 L60 17 L80 11 L100 9 L120 5",
];

export function System() {
  const reduced = usePrefersReducedMotion();
  const { ref, shown } = useRevealed<HTMLDivElement>(0.25);
  const [tab, setTab] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inboxHold, setInboxHold] = useState(false);
  const [epoch, setEpoch] = useState(0);
  const hold = paused || inboxHold;

  const select = (index: number) => {
    setTab(index);
    setEpoch((value) => value + 1);
  };

  useEffect(() => {
    if (!shown || hold || reduced) return;
    const id = window.setTimeout(() => {
      setTab((current) => (current + 1) % systemTabs.length);
      setEpoch((value) => value + 1);
    }, 6000);
    return () => window.clearTimeout(id);
  }, [shown, hold, reduced, tab, epoch]);

  return (
    <section id="system" aria-labelledby="system-title">
      <div className="sh hr">
        <span className="lab">The system</span>
        <h2 id="system-title">
          One system, run by our team.{" "}
          <span className="g">Your stories go out, conversations start, and qualified calls land on your calendar.</span>
        </h2>
      </div>
      <div
        className={`sys${paused ? " paused" : ""}`}
        ref={ref}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
        }}
      >
        <div className="rail" role="tablist" aria-label="The system" onKeyDown={(event) => onTabKey(event, tab, select)}>
          {systemTabs.map((item, index) => (
            <button
              key={item.title}
              id={`tab-${index}`}
              className={`ti${tab === index ? " on" : ""}`}
              type="button"
              role="tab"
              aria-selected={tab === index}
              aria-controls={`panel-${index}`}
              tabIndex={tab === index ? 0 : -1}
              onClick={() => select(index)}
            >
              <b>{item.title}</b>
              <small>{item.body}</small>
              {tab === index && !reduced ? <span className="fill" key={epoch} /> : null}
            </button>
          ))}
        </div>
        <div className="stage">
          <Inbox active={shown && tab === 0} on={tab === 0} onEngage={() => setInboxHold(true)} />
          <Board active={shown && tab === 1} on={tab === 1} />
          <Campaigns on={tab === 2} />
          <Content on={tab === 3} />
        </div>
      </div>
    </section>
  );
}

function onTabKey(event: React.KeyboardEvent, tab: number, select: (index: number) => void) {
  const nextKey = event.key === "ArrowDown" || event.key === "ArrowRight";
  const prevKey = event.key === "ArrowUp" || event.key === "ArrowLeft";
  if (!nextKey && !prevKey) return;
  event.preventDefault();
  const next = (tab + (nextKey ? 1 : -1) + systemTabs.length) % systemTabs.length;
  select(next);
  document.getElementById(`tab-${next}`)?.focus();
}

function Panel({
  on,
  id,
  labelledBy,
  children,
}: {
  on: boolean;
  id: string;
  labelledBy: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`panel${on ? " on" : ""}`} id={id} role="tabpanel" aria-labelledby={labelledBy} inert={!on}>
      {children}
    </div>
  );
}

function Window({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="win">
      <div className="wbar">
        <i />
        <i />
        <i />
        <span className="t">{title}</span>
        <span className="ex">Example data</span>
      </div>
      {children}
    </div>
  );
}

const leadRoster: ExamplePerson[] = [...exampleInbox, ...exampleIncoming];

function Inbox({ active, on, onEngage }: { active: boolean; on: boolean; onEngage: () => void }) {
  const reduced = usePrefersReducedMotion();
  const [items, setItems] = useState<ExamplePerson[]>(leadRoster);
  const [selectedId, setSelectedId] = useState(leadRoster[0].id);
  const [locked, setLocked] = useState(false);
  const [count, setCount] = useState(24);
  const cursor = useRef(0);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active || reduced || locked) return;
    const id = window.setInterval(() => {
      const next = exampleIncoming[cursor.current % exampleIncoming.length];
      cursor.current += 1;
      setItems((prev) => {
        const rest = prev.filter((person) => person.id !== next.id);
        return [{ ...next, time: "now" }, ...rest];
      });
      setCount((value) => value + 1);
    }, 3200);
    return () => window.clearInterval(id);
  }, [active, reduced, locked]);

  const selected = items.find((person) => person.id === selectedId) ?? leadRoster[0];
  const position = leadRoster.findIndex((person) => person.id === selected.id);

  const pick = (id: string) => {
    setLocked(true);
    setSelectedId(id);
    onEngage();
  };

  const step = (delta: number) => {
    const index = Math.max(0, position);
    const next = leadRoster[(index + delta + leadRoster.length) % leadRoster.length];
    pick(next.id);
  };

  useEffect(() => {
    const list = listRef.current;
    const row = list?.querySelector<HTMLElement>(".it.sel");
    if (!list || !row) return;
    const top = row.offsetTop;
    const bottom = top + row.offsetHeight;
    if (top < list.scrollTop) list.scrollTop = top;
    else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight;
  }, [selectedId]);

  return (
    <Panel on={on} id="panel-0" labelledBy="tab-0">
      <Window title="Cetup Workspace · Inbox">
        <div className="wb">
          <div className="side">
            <div className="on">
              Inbox <em>{count}</em>
            </div>
            <div>
              Qualified <em>7</em>
            </div>
            <div>
              Calls booked <em>5</em>
            </div>
            <div>
              Follow-ups <em>11</em>
            </div>
            <div className="sep">Channels</div>
            <div>LinkedIn</div>
            <div>X</div>
          </div>
          <div className="list" ref={listRef}>
            {items.map((person) => (
              <button
                key={person.id}
                type="button"
                className={`it${person.id === selected.id ? " sel" : ""}${person.time === "now" ? " new" : ""}`}
                onClick={() => pick(person.id)}
              >
                <span className="av" style={{ background: person.color }}>
                  {person.initials}
                </span>
                <div className="m">
                  <div className="row">
                    <b>
                      {person.name}
                      {person.qualified ? <span className="pillq">Qualified</span> : null}
                    </b>
                    <time>{person.time}</time>
                  </div>
                  <p>{person.preview}</p>
                  <Channel kind={person.channel} label={person.org} />
                </div>
              </button>
            ))}
          </div>
          <div className="thread">
            <div className="hd">
              <span className="av" style={{ background: selected.color }}>
                {selected.initials}
              </span>
              <div className="who">
                <b>{selected.name}</b>
                <br />
                <span>{selected.meta}</span>
              </div>
              <div className="lead-nav">
                <button type="button" aria-label="Previous lead" onClick={() => step(-1)}>
                  <Arrow dir="prev" />
                </button>
                <span>
                  {position + 1} / {leadRoster.length}
                </span>
                <button type="button" aria-label="Next lead" onClick={() => step(1)}>
                  <Arrow dir="next" />
                </button>
              </div>
            </div>
            {selected.messages.map((message, index) => (
              <div key={`${selected.id}-${index}`} className={`bub ${message.from}`}>
                {message.text}
              </div>
            ))}
            <div className="evt">
              <i />
              {selected.event}
            </div>
            <div className="typing" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>
      </Window>
    </Panel>
  );
}

function Arrow({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path
        d={dir === "prev" ? "M8.5 2.5 L4.5 7 L8.5 11.5" : "M5.5 2.5 L9.5 7 L5.5 11.5"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Board({ active, on }: { active: boolean; on: boolean }) {
  const reduced = usePrefersReducedMotion();
  const boardRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const anchorRef = useRef<HTMLSpanElement>(null);
  const [phase, setPhase] = useState<"idle" | "fly" | "done">("idle");
  const [box, setBox] = useState<{ left: number; top: number; width: number; x: number; y: number } | null>(null);
  const [go, setGo] = useState(false);

  useEffect(() => {
    if (!active || reduced || phase !== "idle") return;
    if (window.matchMedia("(max-width: 960px)").matches) return;
    const id = window.setTimeout(() => {
      const board = boardRef.current;
      const card = cardRef.current;
      const anchor = anchorRef.current;
      if (!board || !card || !anchor) return;
      const boardBox = board.getBoundingClientRect();
      const cardBox = card.getBoundingClientRect();
      const anchorBox = anchor.getBoundingClientRect();
      setBox({
        left: cardBox.left - boardBox.left,
        top: cardBox.top - boardBox.top,
        width: cardBox.width,
        x: anchorBox.left - cardBox.left,
        y: anchorBox.top - cardBox.top,
      });
      setPhase("fly");
    }, 900);
    return () => window.clearTimeout(id);
  }, [active, reduced, phase]);

  useEffect(() => {
    if (phase !== "fly") return;
    const frame = window.requestAnimationFrame(() => setGo(true));
    const done = window.setTimeout(() => setPhase("done"), 1200);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(done);
    };
  }, [phase]);

  return (
    <Panel on={on} id="panel-1" labelledBy="tab-1">
      <Window title="Cetup workspace · Booked calls">
        <div className="kb" ref={boardRef}>
          {exampleBoard.columns.map((column) => {
            const moved = phase === "done";
            const cards =
              column.id === "qualified" && moved
                ? column.cards.filter((card) => !("moves" in card && card.moves))
                : column.id === "booked" && moved
                  ? [
                      { name: "Sofia Marin", org: "Northwind Labs", channel: "li" as const, meta: "Thu 14:00" },
                      ...column.cards,
                    ]
                  : column.cards;
            const count = column.id === "booked" && moved ? column.count + 1 : column.count;
            return (
              <div className="col" key={column.id}>
                <h3>
                  <i style={{ background: column.color }} />
                  {column.title} <em>{count}</em>
                </h3>
                {column.id === "booked" ? <span ref={anchorRef} /> : null}
                {cards.map((card) => {
                  const moving = "moves" in card && card.moves && phase === "fly";
                  return (
                    <div
                      key={card.name}
                      className="kc"
                      ref={"moves" in card && card.moves ? cardRef : undefined}
                      style={moving ? { visibility: "hidden" } : undefined}
                    >
                      <b>{card.name}</b>
                      <span className="org">{card.org}</span>
                      <div className="f">
                        <Channel kind={card.channel} />
                        <span>{card.meta}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}
          {phase === "fly" && box ? (
            <div
              className={`kc fly${go ? " go" : ""}`}
              style={{
                left: box.left,
                top: box.top,
                width: box.width,
                ["--dx" as string]: `${box.x}px`,
                ["--dy" as string]: `${box.y}px`,
              }}
            >
              <b>Sofia Marin</b>
              <span className="org">Northwind Labs</span>
              <div className="f">
                <Channel kind="li" />
                <span>Thu 14:00</span>
              </div>
            </div>
          ) : null}
        </div>
      </Window>
    </Panel>
  );
}

function Campaigns({ on }: { on: boolean }) {
  return (
    <Panel on={on} id="panel-2" labelledBy="tab-2">
      <Window title="Cetup workspace · Campaigns">
        <div className="mets">
          {exampleCampaigns.metrics.map((metric, index) => (
            <div key={metric.label}>
              <small>{metric.label}</small>
              <b>{metric.value}</b>
              <svg width="120" height="24" aria-hidden="true">
                <path
                  d={sparks[index]}
                  fill="none"
                  stroke={metric.tone === "lime" ? "#7cc23a" : "currentColor"}
                  strokeWidth={metric.tone === "lime" ? 1.8 : 1.5}
                />
              </svg>
            </div>
          ))}
        </div>
        <div className="tablewrap">
          <table>
            <thead>
              <tr>
                <th>Campaign</th>
                <th>Channel</th>
                <th>Status</th>
                <th className="n">Sent</th>
                <th>Accept rate</th>
                <th className="n">Replies</th>
                <th className="n">Calls</th>
              </tr>
            </thead>
            <tbody>
              {exampleCampaigns.rows.map((row) => (
                <tr key={row.name}>
                  <td>{row.name}</td>
                  <td>
                    <Channel kind={row.channel} label={row.channelLabel} />
                  </td>
                  <td>
                    <span className={`st ${row.status === "Live" ? "live" : "pause"}`}>{row.status}</span>
                  </td>
                  <td className="n">{row.sent}</td>
                  <td>
                    <span className="meter">
                      <i style={{ ["--w" as string]: `${row.rate}%` }} />
                    </span>
                    {row.rate}%
                  </td>
                  <td className="n">{row.replies}</td>
                  <td className="n">{row.calls}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Window>
    </Panel>
  );
}

function Content({ on }: { on: boolean }) {
  return (
    <Panel on={on} id="panel-3" labelledBy="tab-3">
      <Window title="Cetup workspace · Content">
        <div className="cal">
          {exampleContent.map((post) => (
            <div className="day" key={post.day}>
              <small>{post.day}</small>
              <div className="post">
                {post.text}
                <br />
                <span className={`s ${post.status === "Published" ? "pub" : post.status === "Approved" ? "app" : "dr"}`}>
                  {post.status}
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="chart">
          <div className="h">
            <span>Impressions, last 30 days</span>
            <span>Example</span>
          </div>
          <svg viewBox="0 0 600 140" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="impressionsFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#b8ff5c" stopOpacity="0.45" />
                <stop offset="1" stopColor="#b8ff5c" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 120 C60 110 90 112 130 96 S210 100 250 80 S330 70 370 62 S450 50 490 36 S560 30 600 18 L600 140 L0 140Z"
              fill="url(#impressionsFill)"
            />
            <path
              className="l"
              d="M0 120 C60 110 90 112 130 96 S210 100 250 80 S330 70 370 62 S450 50 490 36 S560 30 600 18"
              fill="none"
              stroke="#7cc23a"
              strokeWidth="2.5"
            />
          </svg>
        </div>
      </Window>
    </Panel>
  );
}
