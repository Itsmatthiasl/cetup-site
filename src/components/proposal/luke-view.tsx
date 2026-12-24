import Image from "next/image";
import type { LukeProposal } from "@/config/proposals/luke";
import { Reveal } from "@/components/reveal";
import {
  FunnelBoard,
  GuaranteeMeter,
  ScaleLanes,
  SignalFlow,
  TimelineTrack,
  TraxyEngine,
} from "@/components/proposal/luke-visuals";

export function LukeProposalView({ proposal }: { proposal: LukeProposal }) {
  return (
    <main className="pr pr-luke">
      <div className="frame">
        <section className="hero pr-hero" aria-labelledby="pr-title">
          <span className="tag">{proposal.hero.kicker}</span>
          <h1 id="pr-title">{proposal.hero.title}</h1>
          <p className="sub">{proposal.hero.sub}</p>
          <nav className="pr-jumps" aria-label="On this page">
            {proposal.hero.jumps.map((jump) => (
              <a key={jump.href} href={jump.href}>
                {jump.label}
              </a>
            ))}
          </nav>
        </section>

        <Section {...proposal.understood}>
          <div className="pr-points">
            {proposal.understood.points.map((point, index) => (
              <article key={point.title} className="pr-point">
                <span className="pr-idx">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{point.title}</h3>
                  <p>{point.body}</p>
                </div>
              </article>
            ))}
          </div>
          <Reveal>
            <FunnelBoard funnel={proposal.understood.funnel} />
          </Reveal>
          <Reveal delay={80}>
            <div className="lk-icp">
              <span className="mono">{proposal.understood.icp.kicker}</span>
              <h3>{proposal.understood.icp.title}</h3>
              <dl>
                {proposal.understood.icp.items.map((item) => (
                  <div key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
          <p className="pr-closer">{proposal.understood.closer}</p>
        </Section>

        <Section {...proposal.why}>
          <div className="pr-why">
            {proposal.why.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Section>

        <Section {...proposal.engine}>
          <p className="pr-lead">{proposal.engine.intro}</p>
          <div className="pr-steps">
            {proposal.engine.steps.map((step) => (
              <article key={step.kicker} className={"pr-step" + (step.highlighted ? " gift" : "")}>
                <span className="mono">{step.kicker}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>
          <Reveal>
            <SignalFlow signals={proposal.engine.signals} />
          </Reveal>
          <Reveal delay={80}>
            <TraxyEngine traxy={proposal.engine.traxy} />
          </Reveal>
        </Section>

        <Section {...proposal.scale}>
          <p className="pr-lead">{proposal.scale.intro}</p>
          <Reveal>
            <ScaleLanes lanes={proposal.scale.lanes} />
          </Reveal>
          <p className="pr-pipe-note">{proposal.scale.note}</p>
        </Section>

        <Section {...proposal.price}>
          <div className="lk-price">
            <article className="lk-retainer">
              <span className="mono">{proposal.price.retainer.kicker}</span>
              <p className="pr-price">
                {proposal.price.retainer.amount}
                <span>{proposal.price.retainer.cadence}</span>
              </p>
              <p>{proposal.price.retainer.body}</p>
              <ul>
                {proposal.price.retainer.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
            <article className="lk-offset">
              <span className="mono">{proposal.price.offset.kicker}</span>
              <h3>{proposal.price.offset.title}</h3>
              <p>{proposal.price.offset.body}</p>
              <ul>
                {proposal.price.offset.rows.map((row) => (
                  <li key={row.label}>
                    <span>{row.label}</span>
                    <b>{row.value}</b>
                  </li>
                ))}
              </ul>
            </article>
          </div>
          <Reveal>
            <GuaranteeMeter guarantee={proposal.price.guarantee} />
          </Reveal>
          <h3 className="pr-subh">{proposal.price.includesLabel}</h3>
          <ul className="pr-includes">
            {proposal.price.includes.map((item) => (
              <li key={item}>
                <Tick />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section {...proposal.proof}>
          <p className="pr-lead">{proposal.proof.note}</p>
          <div className="pr-cases pr-bleed">
            {proposal.proof.cases.map((item) => (
              <article key={item.name} className="pr-case">
                <div className="pr-case-head">
                  <Image src={item.photo} alt="" width={88} height={88} className="pr-av" loading="eager" />
                  <div>
                    <b>{item.name}</b>
                    <small>{item.company}</small>
                  </div>
                </div>
                <p className="pr-result">{item.result}</p>
              </article>
            ))}
          </div>
          <a className="lk-reel" href={proposal.proof.reelHref} target="_blank" rel="noreferrer noopener">
            {proposal.proof.reelLabel}
          </a>
        </Section>

        <Section {...proposal.timeline}>
          <p className="pr-lead">{proposal.timeline.intro}</p>
          <Reveal>
            <TimelineTrack items={proposal.timeline.items} />
          </Reveal>
        </Section>

        <Section {...proposal.next}>
          <div className="pr-next">
            <ol className="pr-ol">
              {proposal.next.steps.map((step, index) => (
                <li key={step}>
                  <span className="pr-dot">{index + 1}</span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
            <aside className="pr-meet">
              <p>{proposal.next.when}</p>
            </aside>
            <div className="pr-close">
              <p className="pr-bull">{proposal.next.close}</p>
              <p className="pr-sign">
                <b>{proposal.next.signoff}</b>
                <span>{proposal.next.signature}</span>
              </p>
            </div>
          </div>
        </Section>
      </div>
    </main>
  );
}

function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="pr-sec" id={id} aria-labelledby={id + "-title"}>
      <div className="pr-head">
        <span className="mono">{index}</span>
        <h2 id={id + "-title"}>{title}</h2>
      </div>
      {children}
    </section>
  );
}

function Tick() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3.2 8.3l3 3 6.6-6.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
