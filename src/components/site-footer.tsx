import { nav } from "@/config/site";
import { Wordmark } from "@/components/wordmark";

export function SiteFooter() {
  return (
    <footer>
      <div className="frame foot">
        <a className="wm" href="#top" aria-label="Cetup home">
          <Wordmark />
        </a>
        <nav aria-label="Footer">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <span>© {new Date().getFullYear()} Cetup</span>
      </div>
      <div className="frame foot-note">
        Content and go-to-market. Handled in-house. Product screens use example data. Client results are supplied by Cetup. Individual results vary.
      </div>
    </footer>
  );
}
