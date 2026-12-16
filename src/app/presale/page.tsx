import type { Metadata } from "next";
import Image from "next/image";
import { BookLink } from "@/components/book-link";
import {
  presaleMeta,
  presaleHero,
  caseStudies,
  presaleIntro,
  howWeHelp,
  yourPart,
  proof,
  presalePricing,
  nextSteps,
  type PhaseVisual,
} from "@/config/presale";
import "./presale.css";

export const metadata: Metadata = {
  title: presaleMeta.title,
  description: presaleMeta.description,
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  alternates: { canonical: "/presale" },
};

export default function PresalePage() {
  return (
    <main className="ps">
      <div className="frame">
        <section className="hero ps-hero" aria-labelledby="ps-title">
          <span className="tag">{presaleHero.pill}</span>
          <h1 id="ps-title">
            <span className="line">{presaleHero.title}</span>
            <span className="line promise">{presaleHero.titleRest}</span>
          </h1>
          <p className="sub">{presaleHero.sub}</p>
          <div className="ctas">
            <BookLink className="btn pri lg">
              {presaleHero.primary} <span className="k">B</span>
            </BookLink>
          </div>
          <div className="micro">{presaleHero.micro}</div>
        </section>

        <section className="ps-sec" aria-labelledby="ps-cases">
          <div className="sh">
            <span className="lab">{caseStudies.kicker}</span>
            <h2 id="ps-cases">
              {caseStudies.title} <span className="g">{caseStudies.titleRest}</span>
            </h2>
          </div>
          <div className="ps-cases">
            {caseStudies.items.map((c) => (
              <article key={c.name} className="ps-case">
                <div className="ps-case-head">
                  {c.photo ? (
                    <Image src={c.photo} alt={c.name} width={44} height={44} className="ps-av" />
                  ) : (
                    <span className="ps-av ps-av-i" aria-hidden="true">
                      {c.initials}
                    </span>
                  )}
                  <div>
                    <b>{c.name}</b>
                    <small>{c.company}</small>
                  </div>
                </div>
                <p className="ps-result">{c.result}</p>
                <p className="ps-about">{c.about}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="ps-sec ps-intro" aria-labelledby="ps-who">
          <div className="sh">
            <span className="lab">{presaleIntro.kicker}</span>
            <h2 id="ps-who">
              {presaleIntro.title} <span className="g">{presaleIntro.titleRest}</span>
            </h2>
            <p className="ps-lead">{presaleIntro.body}</p>
          </div>
        </section>

        <section className="ps-sec" aria-labelledby="ps-how">
          <div className="sh">
            <span className="lab">{howWeHelp.kicker}</span>
            <h2 id="ps-how">
              {howWeHelp.title} <span className="g">{howWeHelp.titleRest}</span>
            </h2>
          </div>
          <ol className="ps-timeline" aria-label="Phases">
            {howWeHelp.phases.map((p, i) => (
              <li key={p.id}>
                <a href={"#" + p.id}>
                  <span className="ps-dot">{i + 1}</span>
                  <span className="mono">{p.step}</span>
                  <b>{p.title}</b>
                  <small>{p.short}</small>
                </a>
              </li>
            ))}
          </ol>
          {howWeHelp.phases.map((p, i) => (
            <div key={p.id} id={p.id} className={"ps-phase" + (i % 2 ? " flip" : "")}>
              <div className="ps-phase-copy">
                <span className="mono">{p.step}</span>
                <h3>{p.title}</h3>
                <div className="ps-items">
                  {p.items.map((d) => (
                    <div key={d.title} className="ps-item">
                      <h4>{d.title}</h4>
                      <p>{d.body}</p>
                    </div>
                  ))}
                </div>
              </div>
              <figure className="ps-visual" aria-hidden="true">
                <Visual kind={p.visual} />
              </figure>
            </div>
          ))}
        </section>

        <section className="ps-sec" aria-labelledby="ps-you">
          <div className="sh">
            <span className="lab">{yourPart.kicker}</span>
            <h2 id="ps-you">
              {yourPart.title} <span className="g">{yourPart.titleRest}</span>
            </h2>
          </div>
          <div className="ps-stats ps-three">
            {yourPart.items.map((s) => (
              <div key={s.label}>
                <b>{s.value}</b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="ps-sec" aria-labelledby="ps-proof">
          <div className="sh">
            <span className="lab">{proof.kicker}</span>
            <h2 id="ps-proof">{proof.title}</h2>
          </div>
          <div className="ps-stats">
            {proof.stats.map((s) => (
              <div key={s.label}>
                <b>{s.value}</b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="ps-sec" aria-labelledby="ps-pricing">
          <div className="sh">
            <span className="lab">{presalePricing.kicker}</span>
            <h2 id="ps-pricing">
              {presalePricing.title} <span className="g">{presalePricing.titleRest}</span>
            </h2>
          </div>
          <div className="ps-prices">
            {presalePricing.plans.map((plan) => (
              <div key={plan.id} className={"ps-price" + (plan.featured ? " pop" : "")}>
                <h3>{plan.name}</h3>
                <p className="amt">
                  {plan.price || "Custom"}
                  <span>{plan.price ? plan.cadence : "Scoped with the team"}</span>
                </p>
                <p className="lead">{plan.lead}</p>
              </div>
            ))}
          </div>
          <p className="ps-note">{presalePricing.note}</p>
        </section>

        <section className="ps-sec ps-next" aria-labelledby="ps-nextt">
          <div className="sh">
            <span className="lab">{nextSteps.kicker}</span>
            <h2 id="ps-nextt">{nextSteps.title}</h2>
            <ol className="ps-steps">
              {nextSteps.items.map((s, i) => (
                <li key={i}>
                  <span className="ps-dot">{i + 1}</span>
                  <p>{s}</p>
                </li>
              ))}
            </ol>
            <BookLink className="btn pri lg">
              {nextSteps.cta} <span className="k">B</span>
            </BookLink>
          </div>
        </section>
      </div>
    </main>
  );
}

function Visual({ kind }: { kind: PhaseVisual }) {
  if (kind === "signals") return <SignalsVisual />;
  if (kind === "content") return <ContentVisual />;
  if (kind === "outbound") return <OutboundVisual />;
  return <ReportVisual />;
}

function Arrow() {
  return (
    <svg className="ps-arrow" width="16" height="28" viewBox="0 0 16 28" fill="none">
      <path d="M8 1v24M2 19l6 7 6-7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SignalsVisual() {
  return (
    <div className="pv">
      <div className="pv-cap mono">Lead sourcing</div>
      <div className="pv-chips">
        <span>Engaged with relevant posts</span>
        <span>Viewed your profile</span>
        <span>Funding, launches, hiring</span>
      </div>
      <svg className="pv-merge" viewBox="0 0 300 40" preserveAspectRatio="none" fill="none">
        <path d="M50 0 C50 24 150 16 150 40 M150 0 V40 M250 0 C250 24 150 16 150 40" stroke="currentColor" strokeWidth="1.4" />
      </svg>
      <div className="pv-node">Matched to your ICP</div>
      <Arrow />
      <div className="pv-list">
        <div className="pv-list-h mono">Lead list</div>
        {[0.9, 0.75, 0.84, 0.66].map((w, i) => (
          <div key={i} className="pv-row">
            <span className="pv-av" />
            <span className="pv-bar" style={{ width: w * 100 + "%" }} />
          </div>
        ))}
      </div>
    </div>
  );
}

function ContentVisual() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  return (
    <div className="pv">
      <div className="pv-cap mono">Content to conversation</div>
      <div className="pv-node">Interview, 45 min every two weeks</div>
      <Arrow />
      <div className="pv-week">
        {days.map((d) => (
          <div key={d}>
            <span className="mono">{d}</span>
            <i />
            <i />
            <i className="s" />
          </div>
        ))}
      </div>
      <div className="pv-sub mono">5 posts a week, in your voice</div>
      <Arrow />
      <div className="pv-node">Engagement on your posts</div>
      <Arrow />
      <div className="pv-node lime">Outreach by your GTM lead</div>
    </div>
  );
}

function OutboundVisual() {
  const steps = [
    ["Connection request", 100],
    ["Opener", 86],
    ["Reply", 66],
    ["Qualified", 48],
    ["Booked call", 32],
  ] as const;
  return (
    <div className="pv">
      <div className="pv-cap mono">Outbound and booking</div>
      <div className="pv-funnel">
        {steps.map(([label, w], i) => (
          <div key={label} className={"pv-step" + (i === steps.length - 1 ? " lime" : "")} style={{ width: w + "%" }}>
            {label}
          </div>
        ))}
      </div>
      <div className="pv-sub mono">Run by your GTM lead</div>
    </div>
  );
}

function ReportVisual() {
  const rows = [
    ["Conversations", 0.82],
    ["Replies", 0.56],
    ["Calls booked", 0.3],
  ] as const;
  return (
    <div className="pv">
      <div className="pv-cap mono">Weekly report</div>
      <div className="pv-report">
        <div className="pv-report-h">
          <b>This week</b>
          <span className="mono">Example layout</span>
        </div>
        {rows.map(([label, w], i) => (
          <div key={label} className="pv-rrow">
            <span>{label}</span>
            <span className="pv-track">
              <span className={"pv-fill" + (i === 2 ? " lime" : "")} style={{ width: w * 100 + "%" }} />
            </span>
          </div>
        ))}
        <div className="pv-spark">
          {[3, 5, 4, 6, 5, 7, 8].map((h, i) => (
            <i key={i} style={{ height: h * 7 + "px" }} />
          ))}
        </div>
      </div>
    </div>
  );
}
