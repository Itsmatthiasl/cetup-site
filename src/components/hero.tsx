import { hero } from "@/config/site";
import { BookLink } from "@/components/book-link";
import { Trust } from "@/components/trust";
import { Vsl } from "@/components/vsl";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <span className="tag">
        <b>{hero.pill}</b>
        {hero.pillText}
      </span>
      <h1 id="hero-title">
        {hero.titleLead}
        <br />
        {hero.titleRest}
      </h1>
      <p className="sub">{hero.sub}</p>
      <div className="ctas">
        <BookLink className="btn pri lg">
          {hero.primary} <span className="k">B</span>
        </BookLink>
        <a className="btn sec lg" href="#vsl">
          {hero.secondary}
        </a>
      </div>
      <Trust />
      <div className="micro">{hero.micro}</div>
      <Vsl />
    </section>
  );
}
