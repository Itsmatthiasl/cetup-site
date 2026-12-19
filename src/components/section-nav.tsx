"use client";

import { useEffect, useRef, useState } from "react";

const links = [
  { href: "#results", id: "results", label: "Results" },
  { href: "#system", id: "system", label: "How we get paid" },
  { href: "#how", id: "how", label: "How it works" },
  { href: "#pricing", id: "pricing", label: "Pricing" },
  { href: "#faq", id: "faq", label: "FAQ" },
  { href: "#founder", id: "founder", label: "Founder" },
] as const;

export function SectionNav() {
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState("");
  const [pill, setPill] = useState({ left: 0, width: 0 });

  useEffect(() => {
    const nodes = links
      .map((link) => document.getElementById(link.id))
      .filter((node): node is HTMLElement => Boolean(node));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const next = visible[0]?.target.id;
        if (next) setActive(`#${next}`);
      },
      { rootMargin: "-120px 0px -55% 0px", threshold: [0, 0.15, 0.4] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const track = trackRef.current;
      const link = track?.querySelector<HTMLAnchorElement>(`a[href="${active}"]`);
      if (!track || !link) return;
      setPill({ left: link.offsetLeft, width: link.offsetWidth });
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const left = link.offsetLeft - (track.clientWidth - link.offsetWidth) / 2;
      track.scrollTo({ left: Math.max(0, left), behavior: reduce ? "auto" : "smooth" });
    });
    return () => cancelAnimationFrame(frame);
  }, [active]);

  useEffect(() => {
    let frame = 0;
    const paint = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const jump = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const target = document.querySelector(href);
    if (!(target instanceof HTMLElement)) return;
    event.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", href);
  };

  return (
    <nav className="secnav" aria-label="On this page">
      <div className="frame in">
      <div className="secnav-scroll" ref={trackRef}>
        <span
          className="secnav-pill"
          style={{ transform: `translateX(${pill.left}px)`, width: pill.width }}
          hidden={pill.width === 0}
        />
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={active === link.href ? "on" : undefined}
            aria-current={active === link.href ? "true" : undefined}
            onClick={(event) => jump(event, link.href)}
          >
            {link.label}
          </a>
        ))}
      </div>
      </div>
      <div className="secnav-progress" aria-hidden="true">
        <span ref={barRef} />
      </div>
    </nav>
  );
}
