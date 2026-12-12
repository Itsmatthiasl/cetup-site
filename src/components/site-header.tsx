"use client";

import { useEffect } from "react";
import { announcement, nav } from "@/config/site";
import { bookingHref, bookingIsExternal } from "@/lib/booking";
import { placeholders } from "@/config/site";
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
  const external = bookingIsExternal();
  return (
    <>
      <a
        className="ann"
        href={bookingHref()}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {announcement.lead} <b>{announcement.emphasis}</b>
        {"  →"}
      </a>
      <header className="nav">
        <div className="frame in bar">
          <a className="wm" href="#top" aria-label="Cetup home">
            <Wordmark />
          </a>
          <nav className="links" aria-label="Page">
            {nav.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="r">
            <button
              className="theme"
              type="button"
              aria-label="Switch color theme"
              onClick={() => {
                const root = document.documentElement;
                const next = root.dataset.theme === "light" ? "dark" : "light";
                root.dataset.theme = next;
                try {
                  localStorage.setItem("cetup-theme", next);
                } catch {
                  /* ignore private mode */
                }
              }}
            >
              <svg className="moon" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M13.5 9.5A5.5 5.5 0 0 1 6.5 2.5a5.5 5.5 0 1 0 7 7z" stroke="currentColor" strokeWidth="1.4" />
              </svg>
              <svg className="sun" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.4" />
                <path d="M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            </button>
            <BookLink className="btn pri">Book a call</BookLink>
          </div>
        </div>
      </header>
      <BookHotkey />
    </>
  );
}
