"use client";

import { usePathname } from "next/navigation";
import { Wordmark } from "@/components/wordmark";

export function SiteFooter() {
  const pathname = usePathname();
  if (pathname === "/partners") return null;

  return (
    <footer>
      <div className="frame foot">
        <a className="wm" href="#top" aria-label="Cetup home">
          <Wordmark />
        </a>
        <span>© {new Date().getFullYear()} Cetup</span>
      </div>
      <div className="frame foot-note">
        Content and go-to-market. Handled in-house. Product screens use example data. Client results are supplied by Cetup. Individual results vary.
      </div>
    </footer>
  );
}
