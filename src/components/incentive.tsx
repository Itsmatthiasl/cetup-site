"use client";

import { useEffect, useState } from "react";
import { incentive } from "@/config/site";
import { BookLink } from "@/components/book-link";
import { usePrefersReducedMotion, useRevealed } from "@/lib/motion";
import "./incentive.css";

type Scenario = "hit" | "miss";

export function Incentive() {
  const reduced = usePrefersReducedMotion();
  const { ref, shown } = useRevealed<HTMLDivElement>(0.3);
  const [scenario, setScenario] = useState<Scenario>("hit");
  const [count, setCount] = useState(0);
  const target = scenario === "hit" ? incentive.goal : incentive.missAt;

  useEffect(() => {
    if (!shown) return;
    let n = reduced ? target - 1 : 0;
    const id = window.setInterval(() => {
      n += 1;
      setCount(n);
      if (n >= target) window.clearInterval(id);
    }, reduced ? 0 : 170);
    return () => window.clearInterval(id);
  }, [shown, reduced, target]);

  const choose = (next: Scenario) => {
    if (next === scenario) return;
    setCount(0);
    setScenario(next);
  };

  const done = count >= target;
  const paid = scenario === "hit" && done;

  return (
    <section id="system" aria-labelledby="system-title">
      <div className="sh hr">
        <span className="lab">{incentive.kicker}</span>
        <h2 id="system-title">
          {incentive.title} <span className="g">{incentive.titleRest}</span>
        </h2>
      </div>
      <div className="inc">
        <ol className="inc-steps">
          {incentive.steps.map((step) => (
            <li key={step.n}>
              <span className="mono">{step.n}</span>
              <div>
                <b>{step.title}</b>
                <p>{step.body}</p>
              </div>
            </li>
          ))}
          <li className="inc-flat">
            <span className="mono">+</span>
            <div>
              <b>Content is flat</b>
              <p>{incentive.content}</p>
            </div>
          </li>
        </ol>
        <div className="inc-stage" ref={ref}>
          <div className="win inc-win">
            <div className="wbar">
              <i />
              <i />
              <i />
              <span className="t">Cetup workspace · This month</span>
              <span className="ex">Example</span>
            </div>
            <div className="inc-body">
              <div className="inc-toggle" role="group" aria-label="Show a month where we">
                <button type="button" aria-pressed={scenario === "hit"} onClick={() => choose("hit")}>
                  We hit 15
                </button>
                <button type="button" aria-pressed={scenario === "miss"} onClick={() => choose("miss")}>
                  We miss
                </button>
              </div>
              <div className="inc-count" aria-live="polite">
                <b>{count}</b>
                <span>/ {incentive.goal} qualified calls booked</span>
              </div>
              <div className="inc-slots" aria-hidden="true">
                {Array.from({ length: incentive.goal }, (_, i) => (
                  <span key={i} className={i < count ? "on" : ""}>
                    {i < count ? (
                      <svg width="14" height="14" viewBox="0 0 16 16">
                        <path d="M3 8.2 6.2 11.5 13 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ) : (
                      i + 1
                    )}
                  </span>
                ))}
              </div>
              <div className={`inc-invoice${paid ? " paid" : ""}`}>
                <div>
                  <small>Outbound invoice this month</small>
                  <b>{paid ? "Invoice sent" : done ? "Nothing to pay" : "Nothing due yet"}</b>
                </div>
                <span className="inc-status">
                  {paid ? "15 of 15 booked · target hit" : done ? "Target missed · you pay nothing" : "Counting qualified calls"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="inc-cta">
        <BookLink className="btn pri lg">
          {incentive.cta} <span className="k">B</span>
        </BookLink>
        <p>{incentive.qualified}</p>
      </div>
    </section>
  );
}
