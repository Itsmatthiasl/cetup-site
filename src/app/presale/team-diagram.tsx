"use client";

import { useLayoutEffect, useRef, useState } from "react";

type Line = { d: string; x: number; y: number };

function Person({ label }: { label?: string }) {
  return (
    <div className="ps-hub">
      <svg width="40" height="40" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <circle cx="16" cy="11" r="5.2" stroke="currentColor" strokeWidth="1.7" />
        <path d="M6.5 26.5c1.2-5 4.2-7.4 9.5-7.4s8.3 2.4 9.5 7.4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
      {label ? <span>{label}</span> : null}
    </div>
  );
}

function NodeIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="2.2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 1.8v2.2M8 12v2.2M1.8 8h2.2M12 8h2.2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function TeamDiagram({
  title,
  branches,
  people,
}: {
  title: string;
  branches: readonly string[];
  people: number;
}) {
  const box = useRef<HTMLDivElement>(null);
  const hub = useRef<HTMLDivElement>(null);
  const nodes = useRef<(HTMLDivElement | null)[]>([]);
  const [lines, setLines] = useState<Line[]>([]);

  useLayoutEffect(() => {
    function measure() {
      const root = box.current;
      const center = hub.current;
      if (!root || !center) return;
      const rb = root.getBoundingClientRect();
      const hb = center.getBoundingClientRect();
      const hx = hb.left + hb.width / 2 - rb.left;
      const hy = hb.top + hb.height / 2 - rb.top;
      const next: Line[] = [];
      nodes.current.forEach((el) => {
        if (!el) return;
        const b = el.getBoundingClientRect();
        const onLeft = b.left + b.width / 2 < hx;
        const x = (onLeft ? b.right : b.left) - rb.left;
        const y = b.top + b.height / 2 - rb.top;
        const bend = hx + (onLeft ? -36 : 36);
        next.push({
          d: `M ${hx} ${hy} C ${bend} ${hy}, ${bend} ${y}, ${x} ${y}`,
          x,
          y,
        });
      });
      setLines(next);
    }
    measure();
    const observer = new ResizeObserver(measure);
    if (box.current) observer.observe(box.current);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [branches, people]);

  const mid = Math.ceil(branches.length / 2);
  const left = branches.slice(0, mid);
  const right = branches.slice(mid);

  return (
    <article className="ps-diagram">
      <h3 className="ps-diagram-title">{title}</h3>
      <div className="ps-tree" ref={box}>
        <svg className="ps-wires" aria-hidden="true">
          {lines.map((line, i) => (
            <g key={i}>
              <path d={line.d} fill="none" stroke="currentColor" strokeWidth="1.6" />
              <circle cx={line.x} cy={line.y} r="3.2" fill="currentColor" />
            </g>
          ))}
        </svg>
        {people > 1 ? (
          <div className="ps-join">
            <div className="ps-join-people" ref={hub}>
              <Person label="GTM lead" />
              <span className="ps-join-bar" />
              <Person label="Content" />
            </div>
            <div className="ps-join-items">
              {branches.map((item, i) => (
                <div className="ps-node" key={item} ref={(el) => { nodes.current[i] = el; }}>
                  <NodeIcon />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="ps-split">
            <div className="ps-col">
              {left.map((item, i) => (
                <div className="ps-node" key={item} ref={(el) => { nodes.current[i] = el; }}>
                  <NodeIcon />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="ps-hub-wrap">
              <div ref={hub}><Person /></div>
              <b>{title}</b>
            </div>
            <div className="ps-col">
              {right.map((item, i) => (
                <div className="ps-node" key={item} ref={(el) => { nodes.current[mid + i] = el; }}>
                  <NodeIcon />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <div className="ps-tree-m">
        <div className="ps-hub-wrap">
          {people > 1 ? (
            <div className="ps-join-people">
              <Person label="GTM lead" />
              <span className="ps-join-bar" />
              <Person label="Content" />
            </div>
          ) : (
            <Person />
          )}
          <b>{title}</b>
        </div>
        <div className="ps-trunk">
          {branches.map((item) => (
            <div className="ps-twig" key={item}>
              <span className="ps-arm" />
              <span className="ps-node">
                <NodeIcon />
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
