/**
 * Shared shape for unlisted lead proposals.
 *
 * A new lead is a config file (see luis.ts) plus a route under
 * src/app/proposal/<slug>/page.tsx. The page renders <ProposalView />.
 * Do not put copy in the view.
 */

export type ProposalJump = { href: string; label: string };

export type ProposalIdea = { lead?: string; text: string };

export type ProposalPoint = {
  title: string;
  body?: string;
  ideas?: ProposalIdea[];
};

export type ProposalStep = {
  kicker: string;
  title: string;
  body: string;
  highlighted?: boolean;
};

export type ProposalPriceRow = {
  postsPerWeek: number;
  monthly: string;
  /** Struck list price, when this row is priced below list. */
  listPrice?: string;
  featured?: boolean;
};

export type ProposalOffer = {
  name: string;
  price: string;
  cadence: string;
  body: string;
};

export type ProposalStat = { value: string; label: string };

export type ProposalCase = {
  name: string;
  company: string;
  result: string;
  photo: string;
  initials: string;
};

export type ProposalMetric = { value: string; label: string };

export type ProposalExcerpt =
  | { kind: "lines"; lines: string[] }
  | {
      kind: "contrast";
      intro: string[];
      columns: { title: string; lines: string[]; tone?: "muted" | "accent" }[];
      outro?: string[];
    };

export type ProposalPostSize = "xl" | "lg" | "md" | "sm";

export type ProposalPostImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type ProposalPost = {
  id: string;
  author: string;
  photo: string;
  initials: string;
  platform: string;
  date: string;
  url: string;
  /** Column span on the 6-column desktop bento. */
  span: 2 | 3 | 4;
  size: ProposalPostSize;
  excerpt: ProposalExcerpt;
  image?: ProposalPostImage;
  metrics: ProposalMetric[];
};

export type ProposalSection = { id: string; index: string; title: string };

/** When omitted, the proposal renders no video slot. */
export type ProposalVideo = {
  loomId: string;
  title: string;
  caption?: string;
};

export type Proposal = {
  meta: { title: string; description: string; path: string };
  hero: {
    kicker: string;
    title: string;
    sub: string;
    jumps: ProposalJump[];
  };
  video?: ProposalVideo;
  understood: ProposalSection & {
    points: ProposalPoint[];
    closer: string;
  };
  why: ProposalSection & { paragraphs: string[] };
  start: ProposalSection & { steps: ProposalStep[] };
  copywriting: ProposalSection & {
    volumeLabel: string;
    priceLabel: string;
    listNote?: string;
    rows: ProposalPriceRow[];
    includesLabel: string;
    includes: string[];
    yourPartLabel: string;
    yourPart: string;
    close: string;
  };
  pipeline: ProposalSection & {
    offers: ProposalOffer[];
    note: string;
  };
  proof: ProposalSection & {
    stats: ProposalStat[];
    cases: ProposalCase[];
  };
  writing: ProposalSection & {
    intro: string;
    originalLabel: string;
    posts: ProposalPost[];
  };
  next: ProposalSection & {
    steps: string[];
    when: string;
    close: string;
    signoff: string;
    signature: string;
  };
};
