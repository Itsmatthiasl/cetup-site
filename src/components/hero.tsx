import { hero } from "@/config/site";
import { BookLink } from "@/components/book-link";
import { Trust } from "@/components/trust";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <span className="tag">
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle cx="8" cy="8" r="6.2" stroke="currentColor" strokeWidth="1.3" />
          <path d="M2 8h12M8 2c1.6 1.7 2.4 3.7 2.4 6S9.6 12.3 8 14C6.4 12.3 5.6 10.3 5.6 8S6.4 3.7 8 2Z" stroke="currentColor" strokeWidth="1.3" />
        </svg>
        {hero.pill}
      </span>
      <h1 id="hero-title">
        <span className="line">{hero.titleLead}</span>
        <span className="line promise">{hero.titleRest}</span>
      </h1>
      <p className="sub">{hero.sub}</p>
      <div className="ctas">
        <BookLink from="hero" className="btn pri lg">
          {hero.primary} <span className="k">B</span>
        </BookLink>
      </div>
      <Trust />
      <div className="micro">{hero.micro}</div>
    </section>
  );
}
