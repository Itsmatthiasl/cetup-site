"use client";

import { useEffect } from "react";
import { placeholders } from "@/config/site";
import { bookingIsExternal } from "@/lib/booking";
import { BookLink } from "@/components/book-link";
import { Wordmark } from "@/components/wordmark";

function BookHotkey() {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "b" || event.metaKey || event.ctrlKey || event.altKey || event.repeat) return;
      const target = event.target;
      if (target instanceof HTMLElement && target.closest("input, textarea, select, [contenteditable='true']")) return;
      if (bookingIsExternal()) {
        window.open(placeholders.bookingUrl, "_blank", "noopener,noreferrer");
        return;
      }
      event.preventDefault();
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.getElementById("book")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return null;
}

export function SiteHeader() {
  return (
    <>
      <header className="nav">
        <div className="frame in bar">
          <a className="wm" href="#top" aria-label="Cetup home">
            <Wordmark />
          </a>
          <BookLink className="btn pri">Book a call</BookLink>
        </div>
      </header>
      <BookHotkey />
    </>
  );
}
