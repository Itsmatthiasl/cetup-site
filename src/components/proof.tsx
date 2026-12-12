"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { results } from "@/config/site";
import { useRevealed } from "@/lib/motion";
import { CompanyMark, PlayIcon } from "@/components/marks";

export function Proof() {
  return (
    <section id="proof" aria-labelledby="proof-title">
      <div className="sh">
        <span className="lab">Proof</span>
        <h2 id="proof-title">
          What it looks like <span className="g">for our clients.</span>
        </h2>
      </div>
      <div className="pg">
        {results.map((result, index) => (
          <ProofCard key={result.id} result={result} index={index} />
        ))}
      </div>
      <p className="disclaimer">Client results supplied by Cetup. Individual results vary.</p>
    </section>
  );
}

function ProofCard({ result, index }: { result: (typeof results)[number]; index: number }) {
  const { ref, shown } = useRevealed<HTMLElement>(0.2);
  return (
    <article ref={ref} data-r="" className={`pc${shown ? " v" : ""}`} style={{ transitionDelay: `${index * 80}ms` }}>
      <div className="lg">
        <CompanyMark mark={result.mark} />
      </div>
      <CountUp value={result.amount} run={shown} />
      <p className="d">{result.detail}</p>
      {result.video ? (
        <span className="vt">
          <i>
            <PlayIcon size={7} />
          </i>
          Video testimonial
        </span>
      ) : (
        <span className="vt spacer" aria-hidden="true">
          <i />
          Video testimonial
        </span>
      )}
      <div className="person">
        {result.photo ? (
          <Image src={result.photo} alt="" width={64} height={64} style={{ objectFit: "cover" }} />
        ) : null}
        <div>
          {result.name}
          <span>{result.role}</span>
        </div>
      </div>
    </article>
  );
}

function CountUp({ value, run }: { value: number; run: boolean }) {
  const [amount, setAmount] = useState(value);

  useEffect(() => {
    if (!run) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / 1300);
      const eased = 1 - (1 - progress) ** 4;
      setAmount(Math.round(value * eased));
      if (progress < 1) frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(() => {
      setAmount(0);
      frame = window.requestAnimationFrame(tick);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [run, value]);

  return <div className="big">${amount.toLocaleString("en-US")}</div>;
}
