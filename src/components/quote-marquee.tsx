import Image from "next/image";
import { quotes } from "@/config/site";

function QuoteCard({ quote }: { quote: (typeof quotes)[number] }) {
  return (
    <article className="sp-qc">
      <header>
        {quote.photo ? (
          <span className="sp-qav">
            <Image src={quote.photo} alt="" width={112} height={112} />
          </span>
        ) : (
          <span className="sp-qav" aria-hidden="true">
            CN
          </span>
        )}
        <div>
          <b>{quote.name}</b>
          <span className="rl">{quote.role}</span>
        </div>
      </header>
      <p className="sp-qt">“{quote.quote}”</p>
      {quote.result ? (
        <div className="sp-qres">
          <span className="mono">Result</span>
          <span className="sp-chip">{quote.result}</span>
        </div>
      ) : null}
    </article>
  );
}

export function QuoteMarquee() {
  const loop = [...quotes, ...quotes];
  return (
    <section className="sp-sec" aria-labelledby="quotes-title">
      <div className="sp-sh">
        <span className="lab">In their words</span>
        <h2 id="quotes-title">Clients in their own words</h2>
      </div>
      <div className="sp-marq">
        <div className="sp-track">
          {loop.map((quote, index) => (
            <QuoteCard key={`${quote.name}-${index}`} quote={quote} />
          ))}
        </div>
      </div>
    </section>
  );
}
