import Image from "next/image";
import { PostCard, Section, Tick } from "@/components/proposal/proposal-view";
import type { AgassiProposal } from "@/config/proposals/agassi";

export function AgassiProposalView({ proposal }: { proposal: AgassiProposal }) {
  const { hero, understood, plan, intent, scale, timeline, price, proof, next } = proposal;
  const maxDemos = Math.max(...scale.lanes.map((lane) => lane.demoCount));

  return (
    <main className="pr pr-agassi">
      <div className="frame">
        <section className="hero pr-hero" aria-labelledby="pr-title">
          <span className="tag">{hero.kicker}</span>
          <h1 id="pr-title">{hero.title}</h1>
          <p className="sub">{hero.sub}</p>
          <nav className="pr-jumps" aria-label="On this page">
            {hero.jumps.map((jump) => (
              <a key={jump.href} href={jump.href}>
                {jump.label}
              </a>
            ))}
          </nav>
        </section>

        <Section {...understood}>
          <div className="pr-points">
            {understood.points.map((point, index) => (
              <article key={point.title} className="pr-point">
                <span className="pr-idx">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{point.title}</h3>
                  <p>{point.body}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="pr-closer">{understood.closer}</p>
        </Section>

        <Section {...plan}>
          <p className="pr-lead">{plan.intro}</p>
          <dl className="ag-facts">
            {plan.facts.map((fact) => (
              <div key={fact.value}>
                <dt>{fact.value}</dt>
                <dd>{fact.label}</dd>
              </div>
            ))}
          </dl>
          <div className="pr-steps">
            {plan.steps.map((step) => (
              <article key={step.kicker} className={"pr-step" + (step.highlighted ? " gift" : "")}>
                <span className="mono">{step.kicker}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section {...intent}>
          <p className="pr-lead">{intent.intro}</p>
          <div className="ag-intent">
            <div className="ag-spot">
              <h3>{intent.stages.spot}</h3>
              <div className="ag-post">
                <span className="mono">{intent.exampleLabel}</span>
                <b>{intent.post.author}</b>
                <p>{intent.post.text}</p>
              </div>
            </div>
            <div className="ag-check">
              <h3>{intent.stages.check}</h3>
              <ul>
                {intent.people.map((person) => (
                  <li key={person.role} className={person.fits ? "fits" : undefined}>
                    <SenderIcon />
                    <div>
                      <b>{person.role}</b>
                      <q>{person.comment}</q>
                      <span className="ag-verdict">
                        {person.fits ? <Tick /> : null}
                        {person.verdict}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="ag-message">
              <h3>{intent.stages.message}</h3>
              <div className="ag-bubble">
                <span className="mono">{intent.message.to}</span>
                <p>{intent.message.text}</p>
              </div>
              <small>{intent.message.note}</small>
            </div>
          </div>
          <p className="pr-closer">{intent.closer}</p>
          <h3 className="pr-subh">{intent.signalsTitle}</h3>
          <ul className="ag-chips">
            {intent.signals.map((signal) => (
              <li key={signal}>{signal}</li>
            ))}
          </ul>
        </Section>

        <Section {...scale}>
          <p className="pr-lead">{scale.intro}</p>
          <ol className="ag-lanes">
            {scale.lanes.map((lane) => (
              <li key={lane.senders}>
                <div className="ag-senders">
                  <span aria-hidden="true">
                    {Array.from({ length: lane.senders }, (_, index) => (
                      <SenderIcon key={index} />
                    ))}
                  </span>
                  <b>{lane.name}</b>
                </div>
                <div className="ag-lane">
                  <div className="ag-bar" aria-hidden="true">
                    <i style={{ width: `${(lane.demoCount / maxDemos) * 100}%` }} />
                  </div>
                  <p>
                    <b>{lane.demos}</b> {scale.demosLabel}
                  </p>
                  <small>{lane.detail}</small>
                </div>
              </li>
            ))}
          </ol>
          <p className="ag-ps">
            <b>{scale.psLabel}</b> {scale.ps}
          </p>
          <p className="pr-closer">{scale.note}</p>
          <p className="pr-pipe-note">{scale.maths}</p>
        </Section>

        <Section {...timeline}>
          <p className="pr-lead">{timeline.intro}</p>
          <div className="ag-time">
            <figure className="ag-chart">
              <figcaption className="mono">{timeline.chartLabel}</figcaption>
              <svg viewBox="0 0 400 100" preserveAspectRatio="none" role="img" aria-label={timeline.chartAlt}>
                <path className="area" d="M0 95 C60 93 150 86 200 70 C240 58 260 10 300 8 L400 8 L400 100 L0 100 Z" />
                <path className="line" d="M0 95 C60 93 150 86 200 70 C240 58 260 10 300 8 L400 8" />
              </svg>
            </figure>
            <ol className="ag-track">
              {timeline.phases.map((phase) => (
                <li key={phase.when}>
                  <span className="ag-dot" aria-hidden="true" />
                  <span className="mono">{phase.when}</span>
                  <h3>{phase.title}</h3>
                  <ul>
                    {phase.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
            <div className="ag-result">
              <span className="mono">{timeline.resultLabel}</span>
              <p>{timeline.result}</p>
            </div>
          </div>
        </Section>

        <Section {...price}>
          <div className="ag-setup">
            <div>
              <span className="mono">{price.setup.kicker}</span>
              <h3>{price.setup.title}</h3>
              <p>{price.setup.body}</p>
            </div>
            <p className="pr-price">
              {price.setup.price}
              <span>{price.setup.cadence}</span>
            </p>
            <ul className="ag-systems">
              {price.systems.map((system) => (
                <li key={system.name}>
                  <Tick />
                  <div>
                    <h4>{system.name}</h4>
                    <p>{system.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <p className="pr-pipe-note">{price.roi}</p>
          <h3 className="pr-subh ag-choice">{price.choiceLabel}</h3>
          <div className="pr-offers">
            {price.offers.map((offer) => (
              <article key={offer.name} className="pr-offer">
                <h3>{offer.name}</h3>
                <p className="pr-price">
                  {offer.price}
                  <span>{offer.cadence}</span>
                </p>
                <p>{offer.body}</p>
              </article>
            ))}
          </div>
          <div className="ag-walk">
            <span className="mono">{price.walkthrough.kicker}</span>
            <h3>{price.walkthrough.title}</h3>
            <p>{price.walkthrough.body}</p>
          </div>
          <div className="ag-guarantee">
            <h3>{price.guaranteeLabel}</h3>
            <p>{price.guarantee}</p>
            <small>{price.guaranteeNote}</small>
          </div>
        </Section>

        <Section {...proof}>
          <div className="pr-cases pr-bleed">
            {proof.cases.map((item) => (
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
          <div className="pr-bento">
            {proof.posts.map((post) => (
              <PostCard key={post.id} post={post} originalLabel={proof.originalLabel} />
            ))}
          </div>
        </Section>

        <Section {...next}>
          <div className="pr-next">
            <ol className="pr-ol">
              {next.steps.map((step, index) => (
                <li key={step}>
                  <span className="pr-dot">{index + 1}</span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
            <aside className="pr-meet">
              <p>{next.when}</p>
            </aside>
            <div className="pr-close">
              <p className="pr-bull">{next.close}</p>
              <p className="pr-sign">
                <b>{next.signoff}</b>
                <span>{next.signature}</span>
              </p>
            </div>
          </div>
        </Section>
      </div>
    </main>
  );
}

function SenderIcon() {
  return (
    <svg className="ag-person" width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <circle cx="18" cy="18" r="17" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="18" cy="14" r="5" fill="currentColor" />
      <path d="M8.5 27c1.6-4.6 5.2-6.5 9.5-6.5s7.9 1.9 9.5 6.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
