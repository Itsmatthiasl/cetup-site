"use client";

import { useRevealed } from "@/lib/motion";

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, shown } = useRevealed<HTMLDivElement>();
  return (
    <div
      ref={ref}
      data-r=""
      className={`${className}${shown ? " v" : ""}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
