import { results } from "@/config/site";
import { CompanyMark } from "@/components/marks";

export function LogoRow() {
  return (
    <div className="logos hr" aria-label="Clients">
      {results.map((result) => {
        const mark = <CompanyMark mark={result.mark} />;
        return result.href ? (
          <a key={result.id} href={result.href} target="_blank" rel="noopener noreferrer">
            {mark}
          </a>
        ) : (
          <div key={result.id}>{mark}</div>
        );
      })}
    </div>
  );
}
