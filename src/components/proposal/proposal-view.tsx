import Image from "next/image";
import type { Proposal, ProposalExcerpt, ProposalPost, ProposalSection } from "@/config/proposals/types";

export function ProposalView({ proposal }: { proposal: Proposal }) {
  return (
    <main className="pr">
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

        {proposal.video ? (
          <section className="pr-video-sec" aria-label={proposal.video.title}>
            <div className="pr-loom">
              <iframe
                src={"https://www.loom.com/embed/" + proposal.video.loomId}
                allowFullScreen
                allow="fullscreen; autoplay"
                loading="lazy"
                title={proposal.video.title}
              />
            </div>
            {proposal.video.caption ? <p className="pr-video-note">{proposal.video.caption}</p> : null}
            <a
              className="pr-loom-link"
              href={"https://www.loom.com/share/" + proposal.video.loomId}
              target="_blank"
              rel="noreferrer noopener"
            >
              Watch on Loom
            </a>
          </section>
        ) : null}

        <Section {...proposal.understood}>
          <div className="pr-points">
            {proposal.understood.points.map((point, index) => (
              <article key={point.title} className="pr-point">
                <span className="pr-idx">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{point.title}</h3>
                  {point.body ? <p>{point.body}</p> : null}
                  {point.ideas ? (
                    <ul className="pr-ideas">
                      {point.ideas.map((idea) => (
                        <li key={idea.lead ?? idea.text}>
                          {idea.lead ? <b>{idea.lead}</b> : null}
                          <span className={idea.lead ? undefined : "solo"}>{idea.text}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
          <p className="pr-closer">{proposal.understood.closer}</p>
        </Section>

        <Section {...proposal.why}>
          <div className="pr-why">
            {proposal.why.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Section>

        <Section {...proposal.start}>
          <div className="pr-steps">
            {proposal.start.steps.map((step) => (
              <article key={step.kicker} className={"pr-step" + (step.highlighted ? " gift" : "")}>
                <span className="mono">{step.kicker}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section {...proposal.copywriting}>
          {proposal.copywriting.listNote ? <p className="pr-list-note">{proposal.copywriting.listNote}</p> : null}
          <div className="pr-rates">
            <table>
              <caption className="pr-sr">Copywriting prices</caption>
              <thead>
                <tr>
                  <th scope="col">{proposal.copywriting.volumeLabel}</th>
                  <th scope="col">{proposal.copywriting.priceLabel}</th>
                </tr>
              </thead>
              <tbody>
                {proposal.copywriting.rows.map((row) => (
                  <tr key={row.postsPerWeek} className={row.featured ? "hot" : undefined}>
                    <th scope="row">
                      <span className="pr-vol">{row.postsPerWeek}</span>
                    </th>
                    <td>
                      {row.listPrice ? (
                        <s className="pr-was">
                          <span className="pr-sr">List </span>
                          {row.listPrice}
                        </s>
                      ) : null}
                      <span className="pr-amt">{row.monthly}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3 className="pr-subh">{proposal.copywriting.includesLabel}</h3>
          <ul className="pr-includes">
            {proposal.copywriting.includes.map((item) => (
              <li key={item}>
                <Tick />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="pr-notes">
            <p>
              <b>{proposal.copywriting.yourPartLabel}</b>
              <span>{proposal.copywriting.yourPart}</span>
            </p>
            <p className="pr-rec">{proposal.copywriting.close}</p>
          </div>
        </Section>

        <Section {...proposal.pipeline}>
          <div className="pr-offers">
            {proposal.pipeline.offers.map((offer) => (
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
          <p className="pr-pipe-note">{proposal.pipeline.note}</p>
        </Section>

        <Section {...proposal.proof}>
          <div className="pr-stats pr-bleed">
            {proposal.proof.stats.map((stat) => (
              <div key={stat.value}>
                <b>{stat.value}</b>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
          <div className="pr-cases pr-bleed">
            {proposal.proof.cases.map((item) => (
              <article key={item.name} className="pr-case">
                <div className="pr-case-head">
                  {item.photo ? (
                    <Image src={item.photo} alt="" width={88} height={88} className="pr-av" loading="eager" />
                  ) : (
                    <span className="pr-av pr-av-i" aria-hidden="true">
                      {item.initials}
                    </span>
                  )}
                  <div>
                    <b>{item.name}</b>
                    <small>{item.company}</small>
                  </div>
                </div>
                <p className="pr-result">{item.result}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section {...proposal.writing}>
          <p className="pr-lead">{proposal.writing.intro}</p>
          <div className="pr-bento">
            {proposal.writing.posts.map((post) => (
              <PostCard key={post.id} post={post} originalLabel={proposal.writing.originalLabel} />
            ))}
          </div>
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

export function Section({ id, index, title, children }: ProposalSection & { children: React.ReactNode }) {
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

export function PostCard({ post, originalLabel }: { post: ProposalPost; originalLabel: string }) {
  return (
    <a
      className="pr-post"
      data-span={post.span}
      data-size={post.size}
      href={post.url}
      target="_blank"
      rel="noreferrer noopener"
    >
      <header className="pr-by">
        {post.photo ? (
          <Image src={post.photo} alt="" width={72} height={72} className="pr-av" loading="eager" />
        ) : (
          <span className="pr-av pr-av-i" aria-hidden="true">
            {post.initials}
          </span>
        )}
        <span>
          <b>{post.author}</b>
          <small>
            {post.platform} · {post.date}
          </small>
        </span>
      </header>
      <Excerpt excerpt={post.excerpt} />
      {post.image ? (
        <Image
          src={post.image.src}
          alt={post.image.alt}
          width={post.image.width}
          height={post.image.height}
          className={"pr-shot" + (post.image.height > post.image.width ? " tall" : "")}
          loading="lazy"
        />
      ) : null}
      <footer className="pr-foot">
        <span className="pr-metrics">
          {post.metrics.map((metric) => (
            <span key={metric.label}>
              <b>{metric.value}</b> {metric.label}
            </span>
          ))}
        </span>
        <span className="pr-go">{originalLabel}</span>
      </footer>
    </a>
  );
}

function Excerpt({ excerpt }: { excerpt: ProposalExcerpt }) {
  if (excerpt.kind === "contrast") {
    return (
      <div className="pr-body">
        <div className="pr-lines">
          {excerpt.intro.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <div className="pr-cols">
          {excerpt.columns.map((column) => (
            <div key={column.title} className={"pr-col" + (column.tone === "accent" ? " now" : "")}>
              <h3>{column.title}</h3>
              <ul>
                {column.lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {excerpt.outro ? (
          <div className="pr-lines pr-outro">
            {excerpt.outro.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div className="pr-body pr-lines">
      {excerpt.lines.map((line, index) =>
        line ? (
          <p key={index} className={line === "..." ? "pr-ellip" : undefined}>
            {line}
          </p>
        ) : (
          <span key={index} className="pr-gap" aria-hidden="true" />
        ),
      )}
    </div>
  );
}

export function Tick() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3.2 8.3l3 3 6.6-6.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
