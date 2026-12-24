"use client";

import { usePrefersReducedMotion, useRevealed } from "@/lib/motion";
import type { LukeProposal } from "@/config/proposals/luke";

export function FunnelBoard({ funnel }: { funnel: LukeProposal["understood"]["funnel"] }) {
  const { ref, shown } = useRevealed<HTMLDivElement>(0.2);
  const reduced = usePrefersReducedMotion();
  const [cost, ...stages] = funnel.stages;
  const widths = ["100%", "33%", "10%"];

  return (
    <div ref={ref} className={"lk-funnel" + (shown || reduced ? " on" : "")}>
      <div className="lk-vis-head">
        <span className="mono">{funnel.kicker}</span>
        <h3>{funnel.title}</h3>
      </div>
      {cost ? (
        <div className="lk-funnel-cost">
          <b>{cost.value}</b>
          <span>{cost.label}</span>
          <small>{cost.note}</small>
        </div>
      ) : null}
      <ol>
        {stages.map((stage, index) => (
          <li key={stage.label}>
            <div className="lk-funnel-meta">
              <b>{stage.value}</b>
              <span>{stage.label}</span>
            </div>
            <div className="lk-funnel-track" aria-hidden="true">
              <i style={{ width: shown || reduced ? widths[index] : "8%", transitionDelay: `${index * 90}ms` }} />
            </div>
            <small>{stage.note}</small>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function SignalFlow({ signals }: { signals: LukeProposal["engine"]["signals"] }) {
  const { ref, shown } = useRevealed<HTMLDivElement>(0.2);
  const reduced = usePrefersReducedMotion();

  return (
    <div ref={ref} className={"lk-flow" + (shown || reduced ? " on" : "")}>
      <div className="lk-vis-head">
        <span className="mono">{signals.kicker}</span>
        <h3>{signals.title}</h3>
      </div>
      <ol>
        {signals.nodes.map((node, index) => (
          <li key={node.title} style={{ transitionDelay: `${index * 80}ms` }}>
            <span className="lk-flow-n">{String(index + 1).padStart(2, "0")}</span>
            <h3>{node.title}</h3>
            <p>{node.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function TraxyEngine({ traxy }: { traxy: LukeProposal["engine"]["traxy"] }) {
  return (
    <div className="lk-traxy">
      <div className="lk-vis-head">
        <span className="mono">{traxy.kicker}</span>
        <h3>{traxy.title}</h3>
      </div>
      <div className="lk-traxy-row">
        {traxy.nodes.map((node, index) => (
          <div key={node.title} className="lk-traxy-node">
            <span className="lk-lock" aria-hidden="true">
              {index === 0 ? <ProfileIcon /> : index === 1 ? <LockIcon /> : <TeamIcon />}
            </span>
            <h3>{node.title}</h3>
            <p>{node.body}</p>
            {index < traxy.nodes.length - 1 ? <span className="lk-traxy-arrow" aria-hidden="true" /> : null}
          </div>
        ))}
      </div>
      <p className="lk-traxy-note">{traxy.note}</p>
    </div>
  );
}

export function ScaleLanes({ lanes }: { lanes: LukeProposal["scale"]["lanes"] }) {
  const { ref, shown } = useRevealed<HTMLDivElement>(0.2);
  const reduced = usePrefersReducedMotion();
  const fills = ["12%", "33%", "100%"];

  return (
    <div ref={ref} className={"lk-lanes" + (shown || reduced ? " on" : "")}>
      {lanes.map((lane, index) => (
        <article key={lane.name} className={"lk-lane " + lane.tone}>
          <span className="mono">{lane.kicker}</span>
          <h3>{lane.name}</h3>
          <p className="lk-lane-metric">
            {lane.metric}
            <span>{lane.metricLabel}</span>
          </p>
          <div className="lk-lane-bar" aria-hidden="true">
            <i style={{ width: shown || reduced ? fills[index] : "8%", transitionDelay: `${index * 100}ms` }} />
          </div>
          <ul>
            {lane.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

export function GuaranteeMeter({ guarantee }: { guarantee: LukeProposal["price"]["guarantee"] }) {
  const { ref, shown } = useRevealed<HTMLDivElement>(0.25);
  const reduced = usePrefersReducedMotion();

  return (
    <div ref={ref} className={"lk-guarantee" + (shown || reduced ? " on" : "")}>
      <div className="lk-guarantee-mark">
        <b>{guarantee.weeks}</b>
        <span>{guarantee.unit}</span>
      </div>
      <div>
        <span className="mono">{guarantee.kicker}</span>
        <h3>{guarantee.title}</h3>
        <p>{guarantee.body}</p>
        <div className="lk-guarantee-compare">
          <span>{guarantee.from}</span>
          <i aria-hidden="true" />
          <span className="hot">{guarantee.to}</span>
        </div>
      </div>
    </div>
  );
}

export function TimelineTrack({ items }: { items: LukeProposal["timeline"]["items"] }) {
  const { ref, shown } = useRevealed<HTMLOListElement>(0.2);
  const reduced = usePrefersReducedMotion();

  return (
    <ol ref={ref} className={"lk-time" + (shown || reduced ? " on" : "")}>
      {items.map((item, index) => (
        <li key={item.when} style={{ transitionDelay: `${index * 90}ms` }}>
          <span className="lk-time-dot" aria-hidden="true" />
          <span className="mono">{item.when}</span>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </li>
      ))}
    </ol>
  );
}

function ProfileIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <circle cx="9" cy="6.4" r="2.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4.2 14.2c.7-2.4 2.3-3.6 4.8-3.6s4.1 1.2 4.8 3.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <rect x="3.5" y="8" width="11" height="7.5" rx="1.6" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6 8V6.2a3 3 0 0 1 6 0V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function TeamIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <circle cx="6.4" cy="6.6" r="2.1" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="11.8" cy="6.6" r="2.1" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2.8 14c.5-1.9 1.7-2.9 3.6-2.9 1.2 0 2.1.4 2.8 1.2M9.2 12.3c.7-.8 1.6-1.2 2.8-1.2 1.9 0 3.1 1 3.6 2.9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
