import type { Metadata } from "next";
import { AgassiProposalView } from "@/components/proposal/agassi-view";
import { agassiProposal } from "@/config/proposals/agassi";
import "./agassi.css";

/**
 * Unlisted proposal for Agassi Nishanth, Zealdash. noindex, not in the sitemap.
 */

export const metadata: Metadata = {
  title: agassiProposal.meta.title,
  description: agassiProposal.meta.description,
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  alternates: { canonical: agassiProposal.meta.path },
  openGraph: {
    title: agassiProposal.meta.title,
    description: agassiProposal.meta.description,
    url: agassiProposal.meta.path,
  },
  twitter: {
    title: agassiProposal.meta.title,
    description: agassiProposal.meta.description,
  },
};

export default function AgassiProposalPage() {
  return <AgassiProposalView proposal={agassiProposal} />;
}
