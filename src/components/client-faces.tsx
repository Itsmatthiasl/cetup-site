"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { clientFaces } from "@/config/site";
import { usePrefersReducedMotion, useRevealed } from "@/lib/motion";

export function ClientFaces() {
  const reduced = usePrefersReducedMotion();
  const { ref, shown } = useRevealed<HTMLElement>(0.2);

  return (
    <section className="sp-sec" ref={ref} aria-labelledby="faces-title">
      <div className="sp-sh">
        <span className="lab">Results</span>
        <h2 id="faces-title">The clients behind the numbers</h2>
      </div>
      <div className="sp-in">
        <div className="sp-faces">
          {clientFaces.map((person) => (
            <article key={person.name} className="sp-pc">
              <div className="sp-photo">
                <Image
                  src={person.photo}
                  alt={person.name}
                  fill
                  sizes="(max-width: 620px) 100vw, (max-width: 1000px) 50vw, 25vw"
                />
              </div>
              <div className="sp-cp">
                <b>{person.name}</b>
                <small>{person.company}</small>
                <div className="n">
                  <Ticker value={person.value} prefix={person.prefix} suffix={person.suffix} run={shown} reduced={reduced} />
                </div>
                <div className="l">{person.label || "\u00a0"}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Ticker({
  value,
  prefix,
  suffix,
  run,
  reduced,
}: {
  value: number;
  prefix: string;
  suffix: string;
  run: boolean;
  reduced: boolean;
}) {
  const [current, setCurrent] = useState(reduced ? value : 0);

  useEffect(() => {
    if (!run) return;
    if (reduced) {
      const frame = requestAnimationFrame(() => setCurrent(value));
      return () => cancelAnimationFrame(frame);
    }
    let frame = 0;
    const play = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / 1800);
        const eased = 1 - (1 - progress) ** 3;
        setCurrent(Math.round(value * eased));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    play();
    const timer = window.setInterval(play, 15000);
    return () => {
      cancelAnimationFrame(frame);
      window.clearInterval(timer);
    };
  }, [run, reduced, value]);

  return (
    <span>
      {prefix}
      {current}
      {suffix}
    </span>
  );
}
