/**
 * Pre-sale page (/presale). Unlisted and noindex.
 * Sent to leads before their call. All copy lives here.
 *
 * Case studies are the ones from the original Cetup offer doc (Gamma).
 * Published figures only. No MRR claims. Do not add Daniel Farrell or
 * Antimatter figures without Daniel's approval.
 */

export const presaleMeta = {
  title: "How Cetup builds your LinkedIn pipeline",
  description: "What we do, what you get, and what we need from you, before our call.",
} as const;

export const presaleHero = {
  pill: "Read before our call",
  title: "How Cetup builds your",
  titleRest: "LinkedIn pipeline.",
  sub: "Cetup builds LinkedIn brand authority and pipeline for founders. We write and publish your content, find the right buyers, and run outreach that books qualified calls. Our in-house team does the work. You take the calls.",
  primary: "Book a call",
  micro: "For founders, GTM leads and fractional execs",
} as const;

export type CaseStudy = {
  name: string;
  company: string;
  about: string;
  result: string;
  photo: string;
  initials: string;
};

export const caseStudies: { kicker: string; title: string; titleRest: string; items: CaseStudy[] } = {
  kicker: "Case studies",
  title: "Results from our clients.",
  titleRest: "In their own businesses.",
  items: [
    {
      name: "Sol Hyde",
      company: "The Free Thinkers Club",
      about:
        "Sol is a business coach helping experts in the UK scale their businesses using organic content and sales frameworks. We set up his scaling infrastructure, including emails, tracking systems and sales processes.",
      result: "$27K in direct revenue generated through our automated sales processes.",
      photo: "/images/clients/senja/sol-hyde.webp",
      initials: "SH",
    },
    {
      name: "Jacob Klug",
      company: "Creme Digital",
      about:
        "Jacob is the founder of Creme Digital, an AI agency based out of Toronto that helps businesses launch their own SaaS products.",
      result: "$56K generated in 2 weeks for their cohort offer.",
      photo: "/images/clients/jacob-klug.webp",
      initials: "JK",
    },
    {
      name: "Farhoon Asim",
      company: "UK Jobs Institute",
      about: "We set Farhoon up with an A-player sales rep.",
      result: "Over $40K in sales in our first month working together.",
      photo: "/images/clients/farhoon-asim.webp",
      initials: "FA",
    },
    {
      name: "Josh Kuhnell",
      company: "Omni Haus",
      about: "Digital marketer and creator turned agency owner.",
      result: "From $0 to $11K in cash collected on a completely new offer.",
      photo: "/images/clients/senja/josh-kuhnell.webp",
      initials: "JK",
    },
    {
      name: "Benny Delemos",
      company: "Contentpreneurs, formerly Optins.com",
      about: "We recruited and placed a GTM lead in Benny's business.",
      result: "$80K in deal value booked in less than 2 days.",
      photo: "/images/clients/benny-delemos.webp",
      initials: "BD",
    },
    {
      name: "Jared Gisin",
      company: "Aurum Alpha",
      about:
        "Jared is a former CTO and AWS engineering manager who came to us to build his own consultancy.",
      result: "Over $32.5K in revenue closed from the offer we helped him create.",
      photo: "/images/clients/senja/jared-gisin.webp",
      initials: "JG",
    },
    {
      name: "Sebastian Tostmann",
      company: "Socialoop",
      about:
        "Sebastian runs an agency building websites, platforms and back-end AI systems for SMBs in the UK and enterprise clients.",
      result:
        "Scaled to £15,000 and a remote team of 8 with cold outbound and inbound referral systems, hitting up to 20 B2B sales calls booked per week.",
      photo: "",
      initials: "ST",
    },
    {
      name: "Victoria",
      company: "DetoxTori",
      about:
        "Tori is a health practitioner who sells a high-ticket detox service and helps other practitioners grow their personal brands and sales.",
      result:
        "From 0 to 3 sales calls a week to an average of 3 sales calls a day, with her operations built out and an A-player sales rep hired.",
      photo: "",
      initials: "VT",
    },
    {
      name: "Cameron",
      company: "Artist and creator, 200K+ followers",
      about: "Cam came to us to launch a mentoring offer helping artists launch and monetise a personal brand.",
      result: "First £6K sale within three days of joining.",
      photo: "/images/clients/senja/cameron-carnegie-brown.webp",
      initials: "C",
    },
  ],
};

export const presaleIntro = {
  kicker: "Who it's for",
  title: "Founders, GTM leads and fractional execs",
  titleRest: "at seed to Series A B2B companies.",
  body: "Usually still doing founder-led sales, and looking for booked calls rather than impressions. It's not for teams that want coaching to run it themselves.",
} as const;

export type Deliverable = { title: string; body: string };
export type PhaseVisual = "signals" | "content" | "outbound" | "report";

export type Phase = {
  id: string;
  step: string;
  title: string;
  short: string;
  visual: PhaseVisual;
  items: Deliverable[];
};

export const howWeHelp: { kicker: string; title: string; titleRest: string; phases: Phase[] } = {
  kicker: "How we help",
  title: "Four phases.",
  titleRest: "Run by our in-house team.",
  phases: [
    {
      id: "setup",
      step: "Phase 1",
      title: "Setup",
      short: "Plan, tooling, lead lists, positioning",
      visual: "signals",
      items: [
        {
          title: "Roadmap and plan",
          body: "We map your current situation, ICP and booked-call goal, and set out what gets built and in what order.",
        },
        {
          title: "Tooling",
          body: "We install our in-house GTM stack for content scheduling, lead sourcing and inbox management, and cover the software costs.",
        },
        {
          title: "Lead sourcing",
          body: "We build lead lists in-house from buying signals: engagement on relevant posts, profile viewers, and signals such as funding, launches and hiring.",
        },
        {
          title: "Positioning and voice",
          body: "We interview you about your stories, opinions and wins, set your positioning, and rebuild your profile around them.",
        },
        {
          title: "Account safety",
          body: "We run outreach within LinkedIn's limits and agree tooling and access with you at setup.",
        },
      ],
    },
    {
      id: "content",
      step: "Phase 2",
      title: "Founder-led content",
      short: "5 posts a week in your voice",
      visual: "content",
      items: [
        {
          title: "Content written and published",
          body: "We write and publish 5 posts a week in your voice, from a 45-minute interview with you every two weeks.",
        },
        {
          title: "Review at the start",
          body: "You review the first one to two weeks of content and tell us what doesn't sound like you. After that, we publish for you.",
        },
        {
          title: "Authority, not sales posts",
          body: "We write from your real opinions, stories and lessons, so buyers see your authority before a conversation starts.",
        },
        {
          title: "From engagement to conversations",
          body: "Our team tracks who engages with your posts and uses that as a signal for outreach.",
        },
      ],
    },
    {
      id: "outbound",
      step: "Phase 3",
      title: "Outbound and booked calls",
      short: "A GTM lead from day one",
      visual: "outbound",
      items: [
        {
          title: "Outbound",
          body: "A GTM lead from our in-house team, assigned from day one, sends personal outreach to your lead lists. Every message is personalised.",
        },
        {
          title: "Your time back",
          body: "Your GTM lead handles connection requests, openers and follow-ups.",
        },
        {
          title: "Replies and booking",
          body: "We manage replies, follow up, qualify interest and book qualified calls on your calendar.",
        },
        {
          title: "Human-led conversations",
          body: "We use automation to support volume, and our in-house team manages the conversations.",
        },
      ],
    },
    {
      id: "running",
      step: "Phase 4",
      title: "Running and improving",
      short: "Weekly reporting, quality, ownership",
      visual: "report",
      items: [
        {
          title: "Reporting",
          body: "We report weekly on what went out and your pipeline numbers: conversations, replies and calls booked.",
        },
        {
          title: "Quality and continuity",
          body: "We review DM conversations regularly to keep quality up. We've hired 100+ reps and cut rep churn from about 80% to under 30%.",
        },
        {
          title: "Ownership",
          body: "The content and go-to-market infrastructure are built for you and owned by you.",
        },
      ],
    },
  ],
};

export const yourPart = {
  kicker: "What you need to do",
  title: "Three things.",
  titleRest: "We run the rest.",
  items: [
    { value: "45 min", label: "One interview every two weeks" },
    { value: "Weeks 1 to 2", label: "Review the first content" },
    { value: "Calls", label: "Take the booked sales calls" },
  ],
} as const;

export const proof = {
  kicker: "Proof",
  title: "The numbers so far.",
  stats: [
    { value: "$860K+", label: "in results across about 40 clients" },
    { value: "$1M", label: "in tracked revenue before Cetup" },
    { value: "1,000+", label: "meetings booked" },
    { value: "100+", label: "reps hired, churn cut from about 80% to under 30%" },
  ],
} as const;

export const presalePricing = {
  kicker: "Pricing",
  title: "Two ways to run it.",
  titleRest: "Add-ons when you need them.",
  plans: [
    {
      id: "content",
      name: "Content and Personal Branding",
      price: "$4K",
      cadence: "/month",
      featured: false,
      lead: "5 posts a week, written and published in your voice.",
    },
    {
      id: "outreach",
      name: "Content + Outreach",
      price: "$6K",
      cadence: "/month",
      featured: true,
      lead: "Everything in Content, plus outreach, reply handling and booked calls.",
    },
    {
      id: "addons",
      name: "Custom add-ons",
      price: "",
      cadence: "",
      featured: false,
      lead: "Sales rep hiring, X lead generation, custom GTM setup.",
    },
  ],
  note: "You own the content and the go-to-market infrastructure we build.",
} as const;

export const nextSteps = {
  kicker: "Next steps",
  title: "Before our call.",
  items: [
    "Read this, and bring your co-founder if they decide with you.",
    "Be ready to talk through your ICP, where pipeline comes from today, your monthly booked-call target, what you've tried, and your average deal size.",
    "On the call, we decide if it's a fit and agree a start date.",
  ],
  cta: "Book a call",
} as const;
