import type { Metadata } from "next";
import { ProposalView } from "@/components/proposal/proposal-view";
import { luisProposal } from "@/config/proposals/luis";

/**
 * Unlisted proposal for Luis Barcala. noindex, not in the sitemap.
 * A future lead copies src/config/proposals/luis.ts and this route.
 */

export const metadata: Metadata = {
  title: luisProposal.meta.title,
  description: luisProposal.meta.description,
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  alternates: { canonical: luisProposal.meta.path },
  openGraph: {
    title: luisProposal.meta.title,
    description: luisProposal.meta.description,
    url: luisProposal.meta.path,
  },
  twitter: {
    title: luisProposal.meta.title,
    description: luisProposal.meta.description,
  },
};

export default function LuisProposalPage() {
  return <ProposalView proposal={luisProposal} />;
}
