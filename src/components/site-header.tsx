"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { BookLink } from "@/components/book-link";
import { useBooking } from "@/components/booking-modal";
import { SectionNav } from "@/components/section-nav";
import { Wordmark } from "@/components/wordmark";

function barePath(path: string) {
  return path.replace(/\/index\.html$/, "").replace(/\.html$/, "").replace(/\/$/, "") || "/";
}

function BookHotkey() {
  const open = useBooking();
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "b" || event.metaKey || event.ctrlKey || event.altKey || event.repeat) return;
      if (document.querySelector("[data-booking-open]")) return;
      const target = event.target;
      if (target instanceof HTMLElement && target.closest("input, textarea, select, [contenteditable='true']")) return;
      event.preventDefault();
      open("keyboard");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return null;
}

function ThemeToggle() {
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const light = document.documentElement.getAttribute("data-theme") === "light";
    button.current?.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
  }, []);
  return (
    <button
      ref={button}
      type="button"
      className="theme"
      aria-label="Switch to light mode"
      onClick={(event) => {
        const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
        document.documentElement.setAttribute("data-theme", next);
        try {
          localStorage.setItem("cetup-presale-theme", next);
        } catch {
          /* private mode */
        }
        event.currentTarget.setAttribute("aria-label", next === "light" ? "Switch to dark mode" : "Switch to light mode");
      }}
    >
      <svg className="sun" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <circle cx="9" cy="9" r="3.2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M9 1.6v1.7M9 14.7v1.7M1.6 9h1.7M14.7 9h1.7M3.5 3.5l1.2 1.2M13.3 13.3l1.2 1.2M14.5 3.5l-1.2 1.2M4.7 13.3l-1.2 1.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <svg className="moon" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path d="M14.6 11.4A6.1 6.1 0 0 1 6.6 3.4 6.1 6.1 0 1 0 14.6 11.4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

export function SiteHeader() {
  const path = barePath(usePathname() || "");
  const presale = path === "/presale";
  const home = path === "/";
  return (
    <>
      <header className="nav">
        <div className="frame in bar">
          <a className="wm" href="#top" aria-label="Cetup home">
            <Wordmark />
          </a>
          <div className="bar-actions">
            {home || presale ? <ThemeToggle /> : null}
            {presale ? null : <BookLink from="header" className="btn pri">Book a call</BookLink>}
          </div>
        </div>
        {home ? <SectionNav /> : null}
      </header>
      {presale ? null : <BookHotkey />}
    </>
  );
}
