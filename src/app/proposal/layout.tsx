import type { Metadata } from "next";
import "./proposal.css";

export const metadata: Metadata = {
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function ProposalLayout({ children }: { children: React.ReactNode }) {
  return children;
}
