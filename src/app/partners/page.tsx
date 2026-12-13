import type { Metadata } from "next";
import Image from "next/image";
import { partners } from "@/config/partners";
import { placeholders } from "@/config/site";
import { CheckIcon } from "@/components/marks";

export const metadata: Metadata = {
  title: partners.meta.title,
  description: partners.meta.description,
  alternates: { canonical: "/partners" },
  openGraph: {
    title: partners.meta.title,
    description: partners.meta.description,
    url: "/partners",
  },
  twitter: {
    title: partners.meta.title,
    description: partners.meta.description,
  },
};

export default function PartnersPage() {
  const photo = placeholders.founderPhoto.trim();
  const remote = photo.startsWith("http");

  return (
    <main className="kit">
      <div className="frame">
        <section className="kit-hero" aria-labelledby="kit-name">
          <span className="lab">{partners.hero.kicker}</span>
          <h1 id="kit-name">{partners.hero.name}</h1>
          <p className="kit-lead">{partners.hero.positioning}</p>
          <div className="kit-actions">
            <BookSlot className="btn pri lg">{partners.hero.primaryCta}</BookSlot>
            <a className="btn sec lg" href={`mailto:${partners.email}`}>
              {partners.email}
            </a>
          </div>
          <a className="kit-pdf no-print" href={partners.pdfHref} download>
            {partners.hero.download}
          </a>
        </section>

        <section className="kit-block" aria-labelledby="kit-who">
          <div className={photo ? "kit-who" : undefined}>
            {photo ? (
              <figure className="kit-figure">
                {remote ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className="kit-photo" src={photo} alt={partners.hero.name} width={724} height={1086} />
                ) : (
                  <Image className="kit-photo" src={photo} alt={partners.hero.name} width={724} height={1086} />
                )}
              </figure>
            ) : null}
            <div>
              <h2 id="kit-who">{partners.who.title}</h2>
              <p className="kit-body">{partners.who.body}</p>
            </div>
          </div>
        </section>

        <section className="kit-block" aria-labelledby="kit-audience">
          <h2 id="kit-audience">{partners.audience.title}</h2>
          <p className="kit-audience">{partners.audience.body}</p>
          <p className="kit-support">{partners.audience.support}</p>
          <div className="kit-li">
            <div className="kit-li-hd">
              <h3>{partners.audience.linkedin.label}</h3>
              <p className="kit-range">{partners.audience.linkedin.source}</p>
            </div>
            <div className="kit-groups">
              {partners.audience.linkedin.groups.map((group) => (
                <div className={group.highlight ? "kit-group wide" : "kit-group"} key={group.title}>
                  <h4>{group.title}</h4>
                  {group.highlight ? <p className="kit-highlight">{group.highlight}</p> : null}
                  <div className="kit-bars">
                    {group.rows.map((row) => (
                      <div className="kit-bar" key={row.label}>
                        <span>{row.label}</span>
                        <b>{row.percent}%</b>
                        <div className="kit-track" aria-hidden="true">
                          <i style={{ width: `${row.percent}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="kit-block" aria-labelledby="kit-reach">
          <h2 id="kit-reach">{partners.reach.title}</h2>
          <div className="kit-platforms">
            {partners.reach.platforms.map((platform) => (
              <article className="kit-platform" key={platform.name}>
                <div className="kit-platform-hd">
                  <h3>{platform.name}</h3>
                  <p className="kit-range">{platform.range}</p>
                </div>
                <div className="kit-eng">
                  <b>{platform.engagement.rate}</b>
                  <div>
                    <span>{platform.engagement.label}</span>
                    <p>{platform.engagement.context}</p>
                  </div>
                </div>
                <div className="kit-metrics">
                  {platform.stats.map((stat) => (
                    <div className="kit-metric" key={stat.label}>
                      <b>{stat.value}</b>
                      <span>
                        {stat.label}
                        {stat.window ? <em>{stat.window}</em> : null}
                      </span>
                    </div>
                  ))}
                </div>
                {platform.note ? <p className="kit-aside">{platform.note}</p> : null}
              </article>
            ))}
          </div>
        </section>

        <section className="kit-block" aria-labelledby="kit-proof">
          <h2 id="kit-proof">{partners.proof.title}</h2>
          <div className="kit-results">
            {partners.proof.results.map((result) => (
              <article className="kit-result" key={result.value + result.detail}>
                <b>{result.value}</b>
                {result.who ? <span className="who">{result.who}</span> : null}
                <p>{result.detail}</p>
              </article>
            ))}
          </div>
          <div className="kit-posts">
            <h3 id="kit-posts">{partners.proof.postsTitle}</h3>
            <div className="kit-proof">
              {partners.proof.posts.map((post) => (
                <a className="kit-card" key={post.href} href={post.href} target="_blank" rel="noopener noreferrer">
                  <div className="kit-card-top">
                    <span className="mono">{post.platform}</span>
                    <time>{post.date}</time>
                  </div>
                  <h3>{post.title}</h3>
                  <div className="kit-post-stats">
                    {post.stats.map((stat) => (
                      <div key={stat.label}>
                        <b>{stat.value}</b>
                        <span>{stat.label}</span>
                      </div>
                    ))}
                  </div>
                  <span className="kit-go">
                    View post
                    <Arrow />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="kit-block" aria-labelledby="kit-formats">
          <h2 id="kit-formats">{partners.formats.title}</h2>
          <div className="kit-rates">
            {partners.formats.offers.map((offer) => (
              <article className="kit-rate" key={offer.name}>
                <h3>{offer.name}</h3>
                <p className="kit-price">
                  {offer.price}
                  {offer.cadence ? <span>{offer.cadence}</span> : null}
                </p>
                {offer.detail ? <p className="kit-detail">{offer.detail}</p> : null}
              </article>
            ))}
          </div>
          <p className="kit-terms">{partners.formats.terms}</p>
          <div className="kit-includes">
            <h3>{partners.formats.includesTitle}</h3>
            <ul>
              {partners.formats.includes.map((item) => (
                <li key={item}>
                  <CheckIcon />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="kit-block kit-fit" aria-labelledby="kit-fit">
          <h2 id="kit-fit">{partners.fit.title}</h2>
          <p>{partners.fit.body}</p>
        </section>

        <div className="kit-close">
          <section className="kit-block" aria-labelledby="kit-cta">
            <div className="kit-cta-panel">
              <h2 id="kit-cta">{partners.cta.title}</h2>
              <p className="mono">{partners.cta.detail}</p>
              <div className="kit-actions">
                <BookSlot className="btn pri lg">{partners.cta.button}</BookSlot>
                <a className="btn sec lg" href={`mailto:${partners.email}`}>
                  {partners.email}
                </a>
              </div>
            </div>
          </section>
          <footer className="kit-foot">
            <p>{partners.footnote}</p>
          </footer>
        </div>
      </div>
    </main>
  );
}

function BookSlot({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <a className={className} href={partners.bookingUrl} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 12L12 4M12 4H6M12 4v6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
