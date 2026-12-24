import type { Metadata } from "next";
import { LukeProposalView } from "@/components/proposal/luke-view";
import { lukeProposal } from "@/config/proposals/luke";
import "./luke.css";

/**
 * Unlisted proposal for Luke Sinnen, BrightNorth Advisors.
 * noindex, not in the sitemap.
 */

export const metadata: Metadata = {
  title: lukeProposal.meta.title,
  description: lukeProposal.meta.description,
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  alternates: { canonical: lukeProposal.meta.path },
  openGraph: {
    title: lukeProposal.meta.title,
    description: lukeProposal.meta.description,
    url: lukeProposal.meta.path,
  },
  twitter: {
    title: lukeProposal.meta.title,
    description: lukeProposal.meta.description,
  },
};

export default function LukeProposalPage() {
  return <LukeProposalView proposal={lukeProposal} />;
}
