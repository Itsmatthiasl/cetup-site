/**
 * Luke Sinnen, BrightNorth Advisors. Unlisted proposal. All visible copy lives here.
 *
 * Source: discovery call, December 23, 2026.
 * Visible copy uses spaces in place of hyphens, en dashes, and em dashes.
 * No Cetup MRR. Proof is limited to Daniel Farrell and Jacob Klug, plus the
 * public testimonial reel. Profiles 2 and 3 have no dollar price on this page.
 */

export const lukeProposal = {
  meta: {
    title: "Proposal for Luke Sinnen, BrightNorth Advisors",
    description: "What I heard, how the LinkedIn engine would work, and what it costs.",
    path: "/proposal/luke",
  },
  hero: {
    kicker: "For Luke Sinnen, BrightNorth Advisors",
    title: "Hey Luke, thank you for the call.",
    sub: "I wanted to prep this custom proposal for you. What I heard, how the LinkedIn engine would work, and what it costs. Short read.",
    jumps: [
      { href: "#understood", label: "What I heard" },
      { href: "#engine", label: "The engine" },
      { href: "#price", label: "What it costs" },
    ],
  },
  understood: {
    id: "understood",
    index: "01",
    title: "What I understood",
    points: [
      {
        title: "BrightNorth is a year old, and the offer is high ticket.",
        body: "You launched BrightNorth Advisors a year ago. Management consulting and Oracle EPM software implementation for enterprise finance teams. Projects typically sit between $300,000 and $800,000, so one closed client pays for a long stretch of pipeline work.",
      },
      {
        title: "ZoomInfo plus cold email is not producing conversations.",
        body: "You pay $1,000 a month for ZoomInfo to spot accounts from search activity. Over the past month that produced about 150 prospects contacted, about 50 LinkedIn connections, and 1 cold email reply.",
      },
      {
        title: "Senior finance buyers answer on LinkedIn.",
        body: "CFOs, Heads of FP&A, and VPs of FP&A are active there. They delete cold email. They look at a profile, decide if the person is credible, and then a conversation can start.",
      },
    ],
    funnel: {
      kicker: "Past month",
      title: "Current ZoomInfo and cold email funnel",
      stages: [
        { value: "$1,000", label: "ZoomInfo, per month", note: "Search activity to spot accounts" },
        { value: "150", label: "Prospects contacted", note: "About 15 contacts a day from the tool" },
        { value: "50", label: "LinkedIn connections", note: "The channel that actually moved" },
        { value: "1", label: "Cold email reply", note: "One response from the whole month" },
      ],
    },
    icp: {
      kicker: "Who we would target",
      title: "The BrightNorth buyer",
      items: [
        { label: "Company size", value: "$400M+ revenue" },
        { label: "Roles", value: "CFO, Head of FP&A, VP of FP&A" },
        { label: "Offer", value: "Management consulting and Oracle EPM implementation" },
        { label: "Sales cycle", value: "6 to 12 months, shortening on cloud projects" },
        { label: "Q1 timing", value: "Year end close keeps finance leaders busy, so warm touchpoints matter" },
      ],
    },
    closer:
      "You said 15 qualified calls a month would be plenty, if they are the right people. Getting those conversations is the job.",
  },
  why: {
    id: "why",
    index: "02",
    title: "Why I like this",
    paragraphs: [
      "You already ran the test. Same list, two channels. LinkedIn produced connections. Cold email produced one reply. That is the opening.",
      "The buyers you want are CFOs and FP&A leaders at $400M+ companies. They live on LinkedIn more than they live in the inbox, and they respond to immediate value.",
    ],
  },
  engine: {
    id: "engine",
    index: "03",
    title: "The LinkedIn engine",
    intro:
      "Target outcome: 15 to 30 qualified calls a month with CFOs and FP&A leaders. We find people already showing intent, warm them with your authority, and run the conversations.",
    steps: [
      {
        kicker: "Step 1",
        title: "Social signal lead sourcing.",
        body: "We find CFOs and FP&A leaders engaging with finance and EPM posts, including high intent comment triggers such as Breakdown or 1 on 1.",
        highlighted: false,
      },
      {
        kicker: "Step 2",
        title: "Authority content in your voice.",
        body: "45 minutes a week of your input becomes posts CFOs recognize before they open a DM. Connection rates and reply rates both move when the profile already looks credible.",
        highlighted: false,
      },
      {
        kicker: "Step 3",
        title: "Managed DMs through Traxy.",
        body: "Our GTM lead runs outreach and follow ups in Traxy. You send an invite. We never need your LinkedIn password or a direct login.",
        highlighted: true,
      },
    ],
    signals: {
      kicker: "Intent workflow",
      title: "From a finance post to a booked call",
      nodes: [
        { title: "Relevant posts", body: "Finance, FP&A, and Oracle EPM conversations your buyers already join." },
        { title: "Social signals", body: "Comments, reactions, and resource requests from CFOs and FP&A leaders." },
        { title: "High intent", body: "A comment like Breakdown or 1 on 1 means they want the next step now." },
        { title: "Qualified DM", body: "We open with the signal, then move the right people toward a call." },
      ],
    },
    traxy: {
      kicker: "Secure DM engine",
      title: "Looks like you. Run by us. No password.",
      nodes: [
        { title: "Your LinkedIn", body: "The profile stays yours. Buyers see Luke, BrightNorth, and the authority posts." },
        { title: "Traxy invite", body: "You accept a workspace invite. That is the access. No LinkedIn password changes hands." },
        { title: "Cetup GTM lead", body: "We write, send, and follow up. You take the qualified calls." },
      ],
      note: "Same motion you already saw from our side of the DMs, aimed at your avatar and written in your voice.",
    },
  },
  scale: {
    id: "scale",
    index: "04",
    title: "Single sender, then 3x volume",
    intro:
      "LinkedIn caps a profile at about 25 connection requests a day. That is the start. Two more sender profiles from your team or network take daily volume to about 75.",
    lanes: [
      {
        name: "Current motion",
        kicker: "ZoomInfo and cold email",
        metric: "1",
        metricLabel: "email reply last month",
        points: ["$1,000 a month for ZoomInfo", "About 150 prospects contacted", "About 50 LinkedIn connections"],
        tone: "muted" as const,
      },
      {
        name: "Cetup single sender",
        kicker: "Luke's profile",
        metric: "25",
        metricLabel: "connection requests a day",
        points: ["Social signal sourcing", "Authority posts in your voice", "DMs managed in Traxy"],
        tone: "base" as const,
      },
      {
        name: "Multi sender, 3x scaling",
        kicker: "Luke plus 2 profiles",
        metric: "75",
        metricLabel: "connection requests a day",
        points: ["3 sender profiles in total", "3x daily volume", "Add on pricing finalized January 11"],
        tone: "hot" as const,
      },
    ],
    note: "Profiles 2 and 3 are the scaling tier. I am not putting a dollar figure on them here. We lock that on the January 11 call, once you know which network accounts can send.",
  },
  price: {
    id: "price",
    index: "05",
    title: "What it costs",
    retainer: {
      kicker: "Monthly retainer",
      amount: "$4,000",
      cadence: "a month, recurring",
      body: "The LinkedIn engine: social signal sourcing, authority content, Traxy DM management, and a GTM lead running the conversations. Outreach software sits inside this number.",
      points: [
        "Target: 15 to 30 qualified calls a month",
        "Software included, so ZoomInfo can go",
        "3 week money back guarantee",
      ],
    },
    offset: {
      kicker: "Software savings",
      title: "Cancel ZoomInfo. Recover $1,000 a month.",
      body: "We absorb the outreach stack. BrightNorth can drop the $1,000 ZoomInfo seat immediately, because the engine no longer depends on it.",
      rows: [
        { label: "Cetup retainer", value: "$4,000" },
        { label: "ZoomInfo recovered", value: "$1,000" },
        { label: "Net after the ZoomInfo cancel", value: "$3,000" },
      ],
    },
    guarantee: {
      kicker: "Risk",
      weeks: "3",
      unit: "weeks",
      title: "Money back guarantee",
      body: "Our standard window is 14 days. For BrightNorth this is 3 weeks, in writing. You will know in that window whether the conversations are the right ones.",
      from: "Standard: 14 days",
      to: "This proposal: 3 weeks",
    },
    includesLabel: "The retainer includes:",
    includes: [
      "Social signal sourcing for CFOs and FP&A leaders",
      "Authority posts from 45 minutes of your input each week",
      "DM outreach and follow ups managed in Traxy",
      "All outreach software paid by us",
      "A GTM lead running the conversations",
      "Setup aimed at 15 to 30 qualified calls a month",
    ],
  },
  proof: {
    id: "proof",
    index: "06",
    title: "Proof",
    note: "BrightNorth would be our first Oracle EPM consultancy. I said that on the call. What we do have is a repeatable track record booking C level and executive meetings for high ticket B2B service firms.",
    cases: [
      {
        name: "Daniel Farrell",
        company: "Te Dua",
        result: "$90K+ in signed B2B contracts from LinkedIn. The first $45K closed in 30 days.",
        photo: "/images/clients/daniel-farrell.webp",
        initials: "DF",
      },
      {
        name: "Jacob Klug",
        company: "Creme Digital",
        result: "$56K in cohort sales, with 70% attributed directly to LinkedIn.",
        photo: "/images/clients/jacob-klug.webp",
        initials: "JK",
      },
    ],
    reelLabel: "Watch the full client testimonial reel",
    reelHref: "https://gamma.app/docs/Video-and-text-testimonials-gnl8ymfhilhu5fc",
  },
  timeline: {
    id: "timeline",
    index: "07",
    title: "Q1 kickoff",
    intro: "Finance leaders are in year end close early in Q1. We still start the warm touchpoints then, so BrightNorth is already in the conversation when budgets open.",
    items: [
      { when: "December 23, 2026", title: "Discovery call", body: "Offer, ICP, current funnel, and the LinkedIn engine." },
      { when: "Now", title: "Your review", body: "Read this, then send final ICP criteria and an update on the 2 extra sender accounts." },
      { when: "January 11, 2027", title: "Follow up call", body: "Monday. Finalize scope, lock multi sender pricing, and kick off Q1." },
      { when: "Q1", title: "Warm pipeline", body: "Consistent touches while CFOs and FP&A leaders close the year." },
    ],
  },
  next: {
    id: "next",
    index: "08",
    title: "Next steps",
    steps: [
      "Review this proposal.",
      "Send final ICP criteria for the $400M+ CFO and FP&A list.",
      "Update me on the 2 additional LinkedIn sender accounts from your network.",
    ],
    when: "We are booked for Monday, January 11, 2027 to finalize scope and kick off Q1.",
    close: "I am bullish on this, Luke. Your buyers already showed you which channel they answer.",
    signoff: "Matt",
    signature: "Matthias Laroche, Cetup",
  },
} as const;

export type LukeProposal = typeof lukeProposal;
