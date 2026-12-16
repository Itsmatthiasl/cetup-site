import type { Metadata } from "next";
import Image from "next/image";
import {
  presaleMeta,
  presaleNav,
  presaleHero,
  caseStudies,
  presaleIntro,
  howWeHelp,
  setupPhase,
  contentPhase,
  toolStack,
  outreach,
  runningPhase,
  yourTeam,
  yourPart,
  delivered,
  proof,
  presalePricing,
  questions,
  nextSteps,
} from "@/config/presale";
import { TeamDiagram } from "./team-diagram";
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
          <div className="micro">{presaleHero.micro}</div>
          <FlowStrip />
        </section>

        <nav className="ps-nav" aria-label="On this page">
          {presaleNav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <section className="ps-sec" id="results" aria-labelledby="ps-cases">
          <div className="sh">
            <span className="lab">{caseStudies.kicker}</span>
            <h2 id="ps-cases">
              {caseStudies.title} <span className="g">{caseStudies.titleRest}</span>
            </h2>
            <p className="ps-lead">{caseStudies.intro}</p>
          </div>
          <div className="ps-bento">
            {caseStudies.items.map((c) => {
              const tile = tileKey(c.name);
              const video = c.links.find((link) => link.href.includes("youtube.com"))
                ?? c.links.find((link) => /^watch/i.test(link.label));
              const otherLinks = c.links.filter((link) => link !== video);
              const thumb = thumbs[tile];
              return (
                <article key={c.name} className={"ps-tile tile-" + tile} data-tile={tile}>
                  <div className="ps-case-head">
                    {c.photo ? <Image src={c.photo} alt="" width={40} height={40} className="ps-av" /> : null}
                    <div>
                      {c.profile ? (
                        <a className="ps-name" href={c.profile} target="_blank" rel="noopener noreferrer">
                          <b>{c.name}</b>
                        </a>
                      ) : (
                        <b>{c.name}</b>
                      )}
                      <small className="ps-co">
                        {c.logo ? (
                          <Image src={c.logo.src} alt={c.logo.alt} width={c.logo.wide ? 88 : 22} height={22} className={c.logo.wide ? "wide" : "sq"} />
                        ) : null}
                        {c.company}
                      </small>
                    </div>
                  </div>
                  <p className="ps-result">{c.result}</p>
                  <p className="ps-about">{c.about}</p>
                  {video && thumb ? (
                    <a className={"ps-play" + (tile === "josh" ? " compact" : "")} href={video.href} target="_blank" rel="noopener noreferrer">
                      <Image className={tile === "josh" ? "ps-play-thumb" : "ps-play-img"} src={thumb} alt="" width={640} height={360} />
                      <span className="ps-play-btn" aria-hidden="true">
                        <svg width="18" height="18" viewBox="0 0 18 18"><path d="M7 5.2v7.6l6.2-3.8L7 5.2Z" fill="currentColor" /></svg>
                      </span>
                      <span className="ps-play-label">Watch</span>
                    </a>
                  ) : null}
                  {c.shot ? (
                    <a className="ps-shot-link" href={c.shot.src} target="_blank" rel="noopener noreferrer">
                      <Image src={c.shot.src} alt={c.shot.alt} width={c.shot.width} height={c.shot.height} className="ps-shot" />
                    </a>
                  ) : null}
                  {otherLinks.length > 0 ? (
                    <div className="ps-links">
                      {otherLinks.map((link) => (
                        <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
                      ))}
                    </div>
                  ) : null}
                  {c.note ? (
                    <p className="ps-tile-note">
                      <span className="mono">How we did it</span>
                      {c.note}
                    </p>
                  ) : null}
                </article>
              );
            })}
          </div>
          <p className="ps-note">{caseStudies.close}</p>
        </section>

        <section className="ps-sec ps-intro" id="who" aria-labelledby="ps-who">
          <div className="sh">
            <span className="lab">{presaleIntro.kicker}</span>
            <h2 id="ps-who">
              {presaleIntro.title} <span className="g">{presaleIntro.titleRest}</span>
            </h2>
            <p className="ps-lead">{presaleIntro.body}</p>
          </div>
        </section>

        <section className="ps-sec" id="how" aria-labelledby="ps-how">
          <div className="sh">
            <span className="lab">{howWeHelp.kicker}</span>
            <h2 id="ps-how">
              {howWeHelp.title} <span className="g">{howWeHelp.titleRest}</span>
            </h2>
          </div>
          <ol className="ps-timeline" aria-label="Phases">
            <li>
              <a href="#setup">
                <span className="ps-dot">1</span>
                <span className="mono">{setupPhase.step}</span>
                <b>{setupPhase.title}</b>
                <small>{setupPhase.short}</small>
              </a>
            </li>
            <li>
              <a href="#founder-content">
                <span className="ps-dot">2</span>
                <span className="mono">{contentPhase.step}</span>
                <b>{contentPhase.title}</b>
                <small>{contentPhase.short}</small>
              </a>
            </li>
            <li>
              <a href="#outreach">
                <span className="ps-dot">3</span>
                <span className="mono">{outreach.step}</span>
                <b>{outreach.title}</b>
                <small>{outreach.short}</small>
              </a>
            </li>
            <li>
              <a href="#running">
                <span className="ps-dot">4</span>
                <span className="mono">{runningPhase.step}</span>
                <b>{runningPhase.title}</b>
                <small>{runningPhase.short}</small>
              </a>
            </li>
          </ol>

          <div id="setup" className="ps-phase">
            <div className="ps-phase-copy">
              <span className="mono">{setupPhase.step}</span>
              <h3>{setupPhase.title}</h3>
              <div className="ps-items">
                {setupPhase.items.map((d) => (
                  <div key={d.title} className="ps-item">
                    <h4>{d.title}</h4>
                    <p><Marked text={d.body} /></p>
                  </div>
                ))}
              </div>
            </div>
            <figure className="ps-visual" aria-hidden="true">
              <SetupVisual />
            </figure>
          </div>

          <div id="founder-content" className="ps-phase flip">
            <div className="ps-phase-copy">
              <span className="mono">{contentPhase.step}</span>
              <h3>{contentPhase.titleRest}</h3>
              <p className="ps-lead ps-lead-tight">{contentPhase.lead}</p>
              <div className="ps-gap">
                <span className="mono">{contentPhase.gap.kicker}</span>
                <p>{contentPhase.gap.body}</p>
                {contentPhase.gap.kinds.map((kind) => (
                  <div key={kind.key} className={"ps-gap-row " + kind.key.toLowerCase()}>
                    <b>{kind.key}</b>
                    <div>
                      <strong>{kind.name}</strong>
                      <span>{kind.body}</span>
                    </div>
                  </div>
                ))}
                <p className="ps-gap-close"><Marked text={contentPhase.gap.close} /></p>
              </div>
              <div className="ps-items">
                {contentPhase.items.map((d) => (
                  <div key={d.title} className="ps-item">
                    <h4>{d.title}</h4>
                    <p><Marked text={d.body} /></p>
                  </div>
                ))}
              </div>
            </div>
            <figure className="ps-visual" aria-hidden="true">
              <GapVisual />
            </figure>
          </div>

          <div id="outreach" className="ps-outreach">
            <div className="sh ps-sh-tight">
              <span className="mono">{outreach.step}</span>
              <h3>
                {outreach.titleRest} <span className="g">{outreach.short}.</span>
              </h3>
            </div>

            <div className="ps-phase">
              <div className="ps-phase-copy">
                <h3>{outreach.noHire.title}</h3>
                <p className="ps-lead ps-lead-tight">{outreach.noHire.body}</p>
              </div>
              <figure className="ps-visual" aria-hidden="true">
                <NoHireVisual />
              </figure>
            </div>
            <CompareCard />

            <div className="ps-phase flip">
              <div className="ps-phase-copy">
                <h3>{outreach.stack.title}</h3>
                <p className="ps-lead ps-lead-tight"><Marked text={outreach.stack.body} /></p>
                <p className="ps-lead ps-lead-tight">{outreach.stack.note}</p>
              </div>
              <figure className="ps-visual" aria-hidden="true">
                <StackVisual />
              </figure>
            </div>

            <div className="ps-phase">
              <div className="ps-phase-copy">
                <h3>{outreach.intent.title}</h3>
                <p className="ps-lead ps-lead-tight"><Marked text={outreach.intent.body} /></p>
                <h4 className="ps-more">{outreach.intent.more.title}</h4>
                <p className="ps-lead ps-lead-tight">{outreach.intent.more.body}</p>
                <div className="ps-istat">
                  {outreach.intent.stats.map((s) => (
                    <div key={s.value}>
                      <b>{s.value}</b>
                      <span>{s.label}</span>
                    </div>
                  ))}
                </div>
                <p className="ps-stat-note">{outreach.intent.statNote}</p>
                <div className="ps-links">
                  {outreach.intent.chips.map((chip) => (
                    <span key={chip} className="ps-chip">{chip}</span>
                  ))}
                </div>
                <p className="ps-lead ps-lead-tight">{outreach.intent.close}</p>
                <div className="ps-items">
                  {outreach.intent.items.map((d) => (
                    <div key={d.title} className="ps-item">
                      <h4>{d.title}</h4>
                      <p><Marked text={d.body} /></p>
                    </div>
                  ))}
                </div>
              </div>
              <figure className="ps-visual" aria-hidden="true">
                <IntentVisual />
              </figure>
            </div>
          </div>

          <div id="running" className="ps-phase flip">
            <div className="ps-phase-copy">
              <span className="mono">{runningPhase.step}</span>
              <h3>{runningPhase.titleRest}</h3>
              <div className="ps-items">
                {runningPhase.items.map((d) => (
                  <div key={d.title} className="ps-item">
                    <h4>{d.title}</h4>
                    <p><Marked text={d.body} /></p>
                  </div>
                ))}
              </div>
            </div>
            <figure className="ps-visual" aria-hidden="true">
              <ReportVisual />
            </figure>
          </div>
        </section>

        <section className="ps-sec" id="team" aria-labelledby="ps-team">
          <div className="sh">
            <span className="lab">{yourTeam.kicker}</span>
            <h2 id="ps-team">
              {yourTeam.title} <span className="g">{yourTeam.titleRest}</span>
            </h2>
          </div>
          <div className="ps-team">
            <TeamDiagram title={yourTeam.gtm.title} branches={yourTeam.gtm.branches} people={1} />
            <TeamDiagram title={yourTeam.content.title} branches={yourTeam.content.branches} people={1} />
            <TeamDiagram title={yourTeam.together.title} branches={yourTeam.together.branches} people={2} />
          </div>
          <p className="ps-note">{yourTeam.close}</p>
        </section>

        <section className="ps-sec" id="you" aria-labelledby="ps-you">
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

        <section className="ps-sec" id="delivered" aria-labelledby="ps-delivered">
          <div className="ps-phase">
            <div className="ps-phase-copy">
              <span className="lab">{delivered.kicker}</span>
              <h2 id="ps-delivered">
                {delivered.title} <span className="g">{delivered.titleRest}</span>
              </h2>
              <div className="ps-items">
                {delivered.items.map((d) => (
                  <div key={d.title} className="ps-item">
                    <h4>{d.title}</h4>
                    <p><Marked text={d.body} /></p>
                  </div>
                ))}
              </div>
            </div>
            <figure className="ps-visual" aria-hidden="true">
              <DeliveryVisual />
            </figure>
          </div>
        </section>

        <section className="ps-sec" id="proof" aria-labelledby="ps-proof">
          <div className="sh">
            <span className="lab">{proof.kicker}</span>
            <h2 id="ps-proof">{proof.title}</h2>
          </div>
          <div className="ps-stats ps-three">
            {proof.stats.map((s) => (
              <div key={s.label}>
                <b>{s.value}</b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="ps-sec" id="pricing" aria-labelledby="ps-pricing">
          <div className="sh">
            <span className="lab">{presalePricing.kicker}</span>
            <h2 id="ps-pricing">
              {presalePricing.title} <span className="g">{presalePricing.titleRest}</span>
            </h2>
          </div>
          <div className="ps-prices">
            {presalePricing.plans.map((plan) => (
              <div key={plan.id} className={"ps-price" + (plan.featured ? " pop" : "")}>
                {plan.pill ? <span className="ps-pill">{plan.pill}</span> : null}
                <h3>{plan.name}</h3>
                <p className={"amt" + (plan.cadence ? "" : " words")}>
                  {plan.price}
                  {plan.cadence ? <span>{plan.cadence}</span> : null}
                </p>
                {plan.plus ? <p className="lead">{plan.plus}</p> : null}
                <ul className="ps-checks">
                  {plan.includes.map((item) => (
                    <li key={item}>
                      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M3 8.2 6.2 11.5 13 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
                {plan.anchor ? <p className="ps-anchor">{plan.anchor}</p> : null}
              </div>
            ))}
          </div>
          <p className="ps-note">{presalePricing.note}</p>
        </section>

        <section className="ps-sec" id="questions" aria-labelledby="ps-questions">
          <div className="sh">
            <span className="lab">{questions.kicker}</span>
            <h2 id="ps-questions">{questions.title}</h2>
          </div>
          <div className="ps-faq">
            {questions.items.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="ps-sec ps-next" id="next" aria-labelledby="ps-nextt">
          <div className="sh">
            <span className="lab">{nextSteps.kicker}</span>
            <h2 id="ps-nextt">{nextSteps.title}</h2>
            <ol className="ps-steps">
              {nextSteps.items.map((s, i) => (
                <li key={s}>
                  <span className="ps-dot">{i + 1}</span>
                  <p>{s}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>
    </main>
  );
}

function Marked({ text }: { text: string }) {
  const bits = text.split(/(==.+?==)/g);
  return (
    <>
      {bits.map((bit, i) => {
        if (bit.startsWith("==") && bit.endsWith("==")) {
          return (
            <span className="ps-mark" key={i}>
              {bit.slice(2, -2)}
              <svg className="ps-squiggle" viewBox="0 0 120 12" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 8 C 16 2, 30 11, 46 6 S 74 2, 92 7 S 110 10, 118 5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
              </svg>
            </span>
          );
        }
        return <span key={i}>{bit}</span>;
      })}
    </>
  );
}

function MiniIcon({ name }: { name: string }) {
  const common = { width: 16, height: 16, viewBox: "0 0 16 16", fill: "none", "aria-hidden": true as const };
  if (name === "cash") {
    return <svg {...common}><rect x="1.5" y="3.5" width="13" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.4" /><path d="M8 6.2v3.6M6.4 7.2c.3-.6.9-.9 1.6-.9 1 0 1.6.5 1.6 1.2S9 8.8 8 8.8 6.4 9.3 6.4 10s.7 1.2 1.6 1.2c.7 0 1.3-.3 1.6-.8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg>;
  }
  if (name === "clock") {
    return <svg {...common}><circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.4" /><path d="M8 5.2V8l2 1.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>;
  }
  if (name === "churn") {
    return <svg {...common}><path d="M3 11.5 8 5l5 6.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /><path d="M5 11.5h6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>;
  }
  if (name === "tools" || name === "check") {
    return <svg {...common}><path d="M3 8.2 6.2 11.5 13 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  }
  return <svg {...common}><circle cx="8" cy="5.5" r="2.2" stroke="currentColor" strokeWidth="1.4" /><path d="M3.2 13.2c.6-2.3 2.2-3.4 4.8-3.4s4.2 1.1 4.8 3.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>;
}

const thumbs: Record<string, string> = {
  sol: "/images/clients/thumbs/sol.jpg",
  farhoon: "/images/clients/thumbs/farhoon.jpg",
  benny: "/images/clients/thumbs/benny.jpg",
  josh: "/images/clients/thumbs/josh.jpg",
  seb: "/images/clients/thumbs/sebastian.jpg",
};

function tileKey(name: string) {
  if (name.startsWith("Jared")) return "jared";
  if (name.startsWith("Josh")) return "josh";
  if (name.startsWith("Jacob")) return "jacob";
  if (name.startsWith("Benny")) return "benny";
  if (name.startsWith("Sol")) return "sol";
  if (name.startsWith("Farhoon")) return "farhoon";
  if (name.startsWith("Sebastian")) return "seb";
  if (name.startsWith("Victoria")) return "vic";
  return "dan";
}

const toolLogos: Record<(typeof toolStack)[number], { src: string; className: string }> = {
  Traxy: { src: "/logos/traxy.svg", className: "edge" },
  Kondo: { src: "/logos/kondo.svg", className: "edge contain" },
  LinkNinja: { src: "/logos/linkninja.svg", className: "" },
  Blitz: { src: "/logos/blitz.png", className: "" },
  Treg: { src: "/logos/treg.svg", className: "" },
  Apify: { src: "/logos/apify.svg", className: "tile contain" },
};

function ToolPills() {
  return (
    <ul className="ps-tools">
      {toolStack.map((name) => (
        <li key={name}>
          <Image src={toolLogos[name].src} alt="" width={22} height={22} className={toolLogos[name].className} />
          <span>{name}</span>
        </li>
      ))}
    </ul>
  );
}

const channelMarks = [
  { name: "Slack", color: "#4A154B", src: "/logos/slack.svg" },
  { name: "WhatsApp", color: "#25D366", src: "/logos/whatsapp.svg" },
  { name: "LinkedIn", color: "#0A66C2", src: "/logos/linkedin.svg" },
] as const;

function ChannelMarks() {
  return (
    <div className="ps-channels">
      {channelMarks.map((mark) => (
        <span key={mark.name} className="ps-channel">
          <span className="ps-si-tile">
            <span
              className="ps-si"
              style={{
                backgroundColor: mark.color,
                WebkitMaskImage: `url(${mark.src})`,
                maskImage: `url(${mark.src})`,
              }}
            />
          </span>
          {mark.name}
        </span>
      ))}
    </div>
  );
}

function FlowStrip() {
  return (
    <div className="ps-flow">
      {presaleHero.flow.map((label, i) => (
        <span key={label} className={i === presaleHero.flow.length - 1 ? "lime" : ""}>
          {i > 0 ? <i className="ps-flow-line" /> : null}
          {label}
        </span>
      ))}
    </div>
  );
}

function SetupVisual() {
  return (
    <div className="pv">
      <div className="pv-cap mono">Built around your needs</div>
      <ol className="pv-rows">
        {setupPhase.rows.map((row, i) => (
          <li key={row} style={{ animationDelay: i * 0.35 + "s" }}>
            <span className="pv-tick" />
            {row}
          </li>
        ))}
      </ol>
      <div className="pv-stack">
        <div className="pv-stack-h mono">Paid for by us</div>
        <ToolPills />
      </div>
    </div>
  );
}

function GapVisual() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  return (
    <div className="pv">
      <div className="pv-cap mono">GAP calendar</div>
      <div className="pv-week">
        {contentPhase.posts.map((post, i) => (
          <div key={days[i] + post.title} className={"tag-" + post.tag.toLowerCase()} style={{ animationDelay: i * 0.25 + "s" }}>
            <span className="mono">{days[i]}</span>
            <b>{post.tag}</b>
            <small>{post.title}</small>
          </div>
        ))}
      </div>
      <div className="pv-engagers">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="pv-node">People who engaged</div>
      <div className="pv-sub mono">Next: outreach list</div>
    </div>
  );
}

function NoHireVisual() {
  return (
    <div className="pv pv-duo">
      <div className="pv-panel dim">
        <div className="pv-cap mono">Hire it yourself</div>
        <div className="pv-node"><MiniIcon name="person" /> You</div>
        <div className="pv-fan">
          {outreach.noHire.yours.map((name) => (
            <span key={name}><MiniIcon name="person" /> {name}</span>
          ))}
        </div>
        <p className="pv-sub">{outreach.noHire.burden.join(" · ")}</p>
      </div>
      <div className="pv-panel on">
        <div className="pv-cap mono">With Cetup</div>
        <div className="pv-node"><MiniIcon name="person" /> You</div>
        <span className="pv-stem" />
        <div className="pv-node lime">Your account manager</div>
        <div className="pv-umbrella">
          <b>Run by Cetup</b>
          {outreach.noHire.carried.map((name) => (
            <span key={name}><MiniIcon name="tools" /> {name}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function CompareCard() {
  const card = outreach.noHire.compare;
  return (
    <div className="ps-compare">
      <h3>{card.title}</h3>
      <div className="ps-compare-grid">
        <div>
          <span className="mono">Traditional route</span>
          <ul>
            {card.traditional.map((row) => (
              <li key={row.text}>
                <MiniIcon name={row.icon} />
                <span>{row.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="us">
          <span className="mono">With us</span>
          <ul>
            {card.withUs.map((row) => (
              <li key={row}>
                <MiniIcon name="check" />
                <span>{row}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="ps-source">
        <a href={card.sourceHref} target="_blank" rel="noopener noreferrer">{card.source}</a>
      </p>
    </div>
  );
}

function StackVisual() {
  return (
    <div className="pv">
      <div className="pv-cap mono">All carried by Cetup</div>
      <div className="pv-org">
        <div className="pv-node lime">Cetup</div>
        <span className="pv-stem" />
        <div className="pv-org-grid">
          {outreach.stack.nodes.map((node) => (
            <div key={node.title}>
              <b>{node.title}</b>
              <small>{node.detail}</small>
            </div>
          ))}
        </div>
        <ToolPills />
        <p className="pv-sub">We cover the tool costs</p>
      </div>
      <div className="pv-skip-wrap">
        <div className="pv-stack-h mono">What you skip</div>
        <ul className="pv-skip">
          {outreach.stack.skip.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function IntentVisual() {
  return (
    <div className="pv">
      <div className="pv-cap mono">Intent flow</div>
      <ol className="pv-flow">
        {outreach.intent.steps.map((step, i) => (
          <li key={step} className={i === outreach.intent.steps.length - 1 ? "lime" : ""}>
            <span className="ps-dot">{i + 1}</span>
            {step}
          </li>
        ))}
      </ol>
    </div>
  );
}

function ReportVisual() {
  return (
    <div className="pv">
      <div className="pv-cap mono">End-of-day report</div>
      <div className="pv-report">
        <div className="pv-report-h">
          <b>Today</b>
          <span className="mono">Example data</span>
        </div>
        {runningPhase.rows.map((row, i) => (
          <div key={row.label} className="pv-rrow">
            <span>{row.label}</span>
            <span className="pv-track">
              <span className={"pv-fill" + (i === runningPhase.rows.length - 1 ? " lime" : "")} style={{ width: row.width * 100 + "%" }} />
              <i className="pv-target" />
            </span>
            <em>On KPI</em>
          </div>
        ))}
      </div>
    </div>
  );
}

function DeliveryVisual() {
  return (
    <div className="pv">
      <div className="pv-cap mono">A day in your channel</div>
      <ChannelMarks />
      <div className="pv-chat">
        {delivered.chat.map((msg) => (
          <div key={msg.time} className={"pv-bubble " + msg.who}>
            <p>{msg.text}</p>
            <small>
              {msg.time} · {msg.tag}
            </small>
          </div>
        ))}
        <div className="pv-cardlet">
          <b>17:30 · End-of-day update</b>
          <span>Post moved. Two replies waiting. One call booked. Next: follow the warm thread.</span>
        </div>
        <div className="pv-cardlet">
          <b>17:35 · End-of-day report</b>
          <span>On KPI. Sent, replies, conversations, calls booked.</span>
        </div>
      </div>
      <div className="pv-launch">
        <b>Launch support</b>
        <span>A feature, a campaign, or a push at a YC batch. We run a custom campaign around it.</span>
        <i />
      </div>
    </div>
  );
}
