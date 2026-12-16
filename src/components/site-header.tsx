"use client";

import { useEffect } from "react";
import { BookLink } from "@/components/book-link";
import { useBooking } from "@/components/booking-modal";
import { SectionNav } from "@/components/section-nav";
import { Wordmark } from "@/components/wordmark";

function BookHotkey() {
  const open = useBooking();
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "b" || event.metaKey || event.ctrlKey || event.altKey || event.repeat) return;
      if (document.querySelector("[data-booking-open]")) return;
      const target = event.target;
      if (target instanceof HTMLElement && target.closest("input, textarea, select, [contenteditable='true']")) return;
      event.preventDefault();
      open();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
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
        <SectionNav />
      </header>
      <BookHotkey />
    </>
  );
}
