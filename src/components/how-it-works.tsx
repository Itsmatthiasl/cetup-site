"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { principles, steps } from "@/config/site";
import { usePrefersReducedMotion } from "@/lib/motion";
import { Reveal } from "@/components/reveal";

const icons: Record<(typeof steps)[number]["icon"], React.ReactNode> = {
  chat: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 4h10v6H7l-3 3v-3H3z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  ),
  lines: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 3h10M3 7h10M3 11h6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  ),
  send: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2 8h8M7 4l4 4-4 4M13 3v10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  ),
  people: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="5" cy="6" r="2" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="11" cy="6" r="2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M2 13c.5-2 1.7-3 3-3s2.5 1 3 3M8 13c.5-2 1.7-3 3-3s2.5 1 3 3" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  ),
  check: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  cal: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="2.5" y="3.5" width="11" height="10" rx="2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M2.5 7h11M6 2v3M10 2v3" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  ),
};

export function HowItWorks() {
  const reduced = usePrefersReducedMotion();
  const flowRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Array<HTMLElement | null>>([]);
  const [path, setPath] = useState("");
  const [draw, setDraw] = useState(false);
  const [done, setDone] = useState(0);
  const [shown, setShown] = useState(false);

  const measure = useCallback(() => {
    const flow = flowRef.current;
    if (!flow) return;
    const frame = flow.getBoundingClientRect();
    const nodes = nodeRefs.current.filter((node): node is HTMLElement => Boolean(node));
    let next = "";
    for (let index = 0; index < nodes.length - 1; index += 1) {
      const a = nodes[index].getBoundingClientRect();
      const b = nodes[index + 1].getBoundingClientRect();
      if (Math.abs(a.top - b.top) < 10) {
        next += `M${a.right - frame.left} ${a.top - frame.top + a.height / 2} L${b.left - frame.left} ${b.top - frame.top + b.height / 2} `;
      } else {
        const x1 = a.left - frame.left + a.width / 2;
        const y1 = a.bottom - frame.top;
        const x2 = b.left - frame.left + b.width / 2;
        const y2 = b.top - frame.top;
        const mid = (y1 + y2) / 2;
        next += `M${x1} ${y1} L${x1} ${mid} L${x2} ${mid} L${x2} ${y2} `;
      }
    }
    setPath(next);
  }, []);

  useEffect(() => {
    const flow = flowRef.current;
    if (!flow) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setShown(true);
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(flow);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    measure();
    const observer = new ResizeObserver(measure);
    if (flowRef.current) observer.observe(flowRef.current);
    return () => observer.disconnect();
  }, [measure]);

  useEffect(() => {
    if (!shown || reduced) return;
    const line = window.setTimeout(() => setDraw(true), 300);
    const timers = steps.map((_, index) => window.setTimeout(() => setDone(index + 1), 600 + index * 650));
    return () => {
      window.clearTimeout(line);
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [shown, reduced]);

  return (
    <section className="dark" id="how" aria-labelledby="how-title">
      <div className="frame">
        <div className="sh">
          <Reveal>
            <span className="lab">How it works</span>
          </Reveal>
          <Reveal delay={80}>
            <h2 id="how-title">
              One conversation. <span className="g">We take it from there.</span>
            </h2>
          </Reveal>
        </div>
        <div className="flow" ref={flowRef}>
          <svg className="lines" aria-hidden="true">
            <path d={path} fill="none" stroke="#2c2c2e" strokeWidth="1" />
            <path
              d={path}
              fill="none"
              stroke="#b8ff5c"
              strokeWidth="1.2"
              strokeDasharray="4000"
              strokeDashoffset={draw ? 0 : 4000}
              style={{ transition: "stroke-dashoffset 4.2s cubic-bezier(.4,0,.2,1)" }}
            />
          </svg>
          <div className="nodes">
            {steps.map((step, index) => {
              const complete = index < done;
              return (
                <article
                  key={step.title}
                  className={`node${complete ? " done" : ""}${shown ? " v" : ""}`}
                  data-r=""
                  style={{ transitionDelay: `${index * 70}ms` }}
                  ref={(node) => {
                    nodeRefs.current[index] = node;
                  }}
                >
                  <div className="top">
                    <span className="ic">{icons[step.icon]}</span>
                    <span className="badge">{complete ? "Completed" : `Step ${index + 1}`}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                  <div className="who">
                    {step.meta}
                    <b>{step.value}</b>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
        <div className="strip">
          {principles.map((item, index) => (
            <Reveal key={item.title} delay={index * 70}>
              <b>{item.title}</b>
              <span>{item.body}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
