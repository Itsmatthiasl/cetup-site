import { partners } from "@/config/partners";
import { Wordmark } from "@/components/wordmark";

export function PartnersHeader() {
  return (
    <header className="nav">
      <div className="frame in bar">
        <a className="wm" href="#top" aria-label="Cetup">
          <Wordmark />
        </a>
        <a className="btn pri" href={partners.bookingUrl} target="_blank" rel="noopener noreferrer">
          {partners.headerCta}
        </a>
      </div>
    </header>
  );
}
