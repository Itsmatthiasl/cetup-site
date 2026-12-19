/**
 * Pre-sale page (/presale). Unlisted and noindex.
 * Sent to leads before their call. All copy lives here.
 *
 * Case-study figures follow Matt's 16 Dec 2026 copy.
 * He said "k" without a currency; the page uses $.
 * Daniel Farrell: "$45K generated in 30 days, then another $50K contract." approved 16 Dec 2026.
 * No MRR. No Antimatter.
 * $1M tracked client revenue is approved (16 Dec 2026).
 * Links are only ones confirmed opened or returned by the Senja API.
 * Search-only profiles and unconfirmed Instagram handles stay off.
 */

export const presaleMeta = {
  title: "Your LinkedIn pipeline, built and run for you",
  description: "What we do, what you get, and what we need from you, before our call.",
} as const;

export const presaleNav = [
  { href: "#results", label: "Results" },
  { href: "#how", label: "How we help" },
  { href: "#outreach", label: "Outreach" },
  { href: "#founder-content", label: "Content" },
  { href: "#team", label: "Your team" },
  { href: "#delivered", label: "How it is delivered" },
  { href: "#pricing", label: "Price" },
  { href: "#questions", label: "Questions" },
] as const;

export const presaleHero = {
  pill: "Read before our call",
  title: "Your LinkedIn pipeline,",
  titleRest: "built and run for you.",
  sub: "We write and publish your content, reach the buyers already showing intent, and book qualified calls on your calendar. Our in-house team does the work. You take the calls.",
  micro: "For founders, GTM leads and fractional execs. About a 4 minute read.",
  flow: ["Content", "Outreach", "Call booked"],
} as const;

export type CaseLink = { label: string; href: string };

export type CaseLogo = { src: string; alt: string; wide?: boolean };

export type CaseStudy = {
  name: string;
  company: string;
  about: string;
  result: string;
  photo: string;
  initials: string;
  logo?: CaseLogo;
  profile?: string;
  size?: "feat" | "med";
  links: CaseLink[];
};

export const caseStudies: { kicker: string; title: string; titleRest: string; intro: string; close: string; items: CaseStudy[] } = {
  kicker: "Case studies",
  title: "Results from our clients.",
  titleRest: "In their own businesses.",
  intro: "Click through. Each card links to a video, a screenshot, or the client's own page where we have one.",
  close: "Results vary. These are published client results.",
  items: [
    {
      name: "Sol Hyde",
      company: "Founder, The Free Thinkers Club",
      about:
        "Sol is one of the leading business coaches in the UK and runs an educational business consulting hub for UK-based entrepreneurs. We automated his entire pipeline process using our in-house business management skills, working with his internal SDR team to book and close $32.5K worth of contracts.",
      result: "$32.5K in contracts booked and closed.",
      photo: "/images/clients/senja/sol-hyde.webp",
      initials: "SH",
      logo: { src: "/logos/free-thinkers-club.jpg", alt: "The Free Thinkers Club", wide: true },
      links: [
        { label: "Watch", href: "https://senja.io/p/instagram-q44/t/db38cd1a-56a4-4bdd-a2f7-0dea4db14008" },
        { label: "Case study", href: "https://www.youtube.com/watch?v=SM99roEBK2Q&t=62s" },
        { label: "Profile", href: "https://www.instagram.com/sol.hyde/" },
      ],
    },
    {
      name: "Jacob Klug",
      company: "Founder, Creme Digital (exited)",
      about:
        "Jacob founded Creme Digital, now exited, an AI agency based out of Toronto that helped businesses launch their own SaaS products. At the time he was launching a done-with-you cohort offer helping non-tech founders launch their first market-ready SaaS. We took care of the entire product build, the funnel and the LinkedIn go-to-market, and we closed $56K, 70% of which came from our LinkedIn work.",
      result: "$56K in a 2-week sales window.",
      photo: "/images/clients/jacob-klug.webp",
      initials: "JK",
      size: "feat",
      profile: "https://www.linkedin.com/in/jacob-klug-37b254156",
      links: [
        { label: "Case study", href: "https://www.youtube.com/watch?v=ytaUBnrqwOY" },
        { label: "Profile", href: "https://www.linkedin.com/in/jacob-klug-37b254156" },
      ],
    },
    {
      name: "Farhoon Asim",
      company: "Founder, UK Jobs Institute",
      about:
        "We set Farhoon up with an A-player sales rep. At the time he was running a low-ticket ed-tech community, and we helped him almost triple his pipeline by integrating an A-player sales rep that we recruited, hired and trained.",
      result: "Over $40K in sales in our first month working together.",
      photo: "/images/clients/farhoon-asim.webp",
      initials: "FA",
      profile: "https://www.linkedin.com/in/farhoon-asim",
      links: [
        { label: "Watch", href: "https://senja.io/p/instagram-q44/t/6c1457cc-73d0-4880-888d-0717f6982166" },
        { label: "Profile", href: "https://www.linkedin.com/in/farhoon-asim" },
      ],
    },
    {
      name: "Benny Delemos",
      company: "Former Chief Operating Officer, Contentpreneurs (formerly Optins.com)",
      about:
        "We recruited and placed a go-to-market lead in Benny's business. A quick turnaround to build out the SDR team at his business consulting agency, which produced this result.",
      result: "$80K in deal value booked in less than 2 days.",
      photo: "/images/clients/benny-delemos.webp",
      initials: "BD",
      size: "feat",
      logo: { src: "/logos/optins.png", alt: "Optins" },
      links: [
        { label: "Watch", href: "https://senja.io/p/instagram-q44/t/1831aebb-9937-4b1a-ac2c-a025f6bad305" },
        { label: "Post", href: "https://www.instagram.com/cetup.consulting/p/DKDDKMltRCz/" },
      ],
    },
    {
      name: "Jared Gisin",
      company: "Founder and CEO, Aurum Alpha",
      about:
        "Jared is a former CTO and AWS engineering manager who came to us from a consultancy. We helped him build his LinkedIn from scratch and build out his business development systems, and we helped him close a $27.5K deal. He is now building a repeatable pipeline on LinkedIn.",
      result: "$27.5K deal closed.",
      photo: "/images/clients/senja/jared-gisin.webp",
      initials: "JG",
      size: "feat",
      logo: { src: "/logos/aurum-alpha.png", alt: "Aurum Alpha" },
      profile: "https://www.linkedin.com/in/jaredgisin",
      links: [
        { label: "Screenshot", href: "https://senja.io/p/instagram-q44/t/fd07306c-2077-4c6b-847b-d4c26ad94085" },
        { label: "Profile", href: "https://www.linkedin.com/in/jaredgisin" },
      ],
    },
    {
      name: "Sebastian Tostmann",
      company: "Founder, Socialloop",
      about:
        "We built Sebastian a remote team of 8 and ran his entire business development process, including cold email and cold LinkedIn, booking around 20 B2B sales calls per week. He is now building frontier AI.",
      result: "Around 20 B2B sales calls booked per week.",
      photo: "/images/clients/sebastian-tostmann.webp",
      initials: "ST",
      profile: "https://www.linkedin.com/in/sebastiantostmann/",
      links: [
        { label: "Watch", href: "https://senja.io/p/instagram-q44/t/075de0cd-c053-44d7-8bfe-1ec2615365a2" },
        { label: "Watch his case study", href: "https://www.youtube.com/watch?v=kcVE0Du-m00&t=47s" },
        { label: "Profile", href: "https://www.linkedin.com/in/sebastiantostmann/" },
      ],
    },
    {
      name: "Victoria",
      company: "Founder, DetoxTori",
      about:
        "Tori is a health practitioner who sells a high-ticket detox service and helps other practitioners grow their personal brands and sales. We built her entire backend sales system: a CRM, an SDR flow and sales strategies. We handled all of the custom onboarding management and booked over 7 demos daily.",
      result: "Over 7 demos booked daily.",
      photo: "/images/clients/victoria-detoxtori.webp",
      initials: "VT",
      profile: "https://www.instagram.com/detoxtori/",
      links: [
        { label: "Post", href: "https://www.instagram.com/cetup.consulting/p/DKDCh5TNvXP/" },
        { label: "Profile", href: "https://www.instagram.com/detoxtori/" },
      ],
    },
    {
      name: "Daniel Farrell",
      company: "Founder, Te Dua",
      about:
        "Daniel runs Te Dua, a media production agency in San Francisco. We positioned him as a strong authority through his content and ran his entire business development team with a go-to-market lead who handled everything. He closed $45K within 30 days and another $50K contract shortly after, all from our work on LinkedIn.",
      result: "$45K generated in 30 days, then another $50K contract.",
      photo: "/images/clients/daniel-farrell-profile.webp",
      initials: "DF",
      profile: "https://www.linkedin.com/in/danielxfarrell",
      links: [{ label: "Profile", href: "https://www.linkedin.com/in/danielxfarrell" }],
    },
  ],
};

export const presaleIntro = {
  kicker: "Who it's for",
  title: "Agency owners, Series A B2B startups",
  titleRest: "and B2B tech companies with an active audience on LinkedIn.",
  body: "Founders and CEOs who still sell, want booked calls rather than impressions, and want it run for them rather than coached.",
  fit: [
    "You are the founder, CEO or owner",
    "Your team is 10+ people",
    "You are based in the US, UK or Canada",
    "Your buyers are active on LinkedIn",
  ],
  notFit: [
    "Solo freelancers and teams under 10",
    "Idea-stage or pre-launch companies",
    "Lead gen, outbound or ghostwriting agencies",
    "Teams that want coaching to run it themselves",
  ],
} as const;

export type Deliverable = { title: string; body: string };

export const setupPhase = {
  id: "setup",
  step: "Phase 1",
  title: "Setup",
  short: "Plan, tooling, lead lists, positioning",
  rows: ["Roadmap", "Tool stack", "Lead lists", "Voice and positioning", "Account safety"],
  items: [
    {
      title: "Roadmap and plan",
      body: "We map your current situation, ICP and booked-call goal, and set out what gets built and in what order.",
    },
    {
      title: "Tool stack",
      body: "We choose, set up and ==pay for the tools== your campaigns run on. You make no software decisions.",
    },
    {
      title: "Lead sourcing from intent",
      body: "We build lists from people who engaged with competitor posts, people looking for what you sell, and signals such as funding, launches and hiring.",
    },
    {
      title: "Positioning and voice",
      body: "We interview you, set your positioning, and rebuild your profile so the writing sounds like you.",
    },
    {
      title: "Account safety",
      body: "We run outreach inside LinkedIn's limits and agree tooling and access with you at setup.",
    },
  ] satisfies Deliverable[],
};

export const contentPhase = {
  id: "content",
  step: "Phase 3",
  title: "Founder-led content",
  titleRest: "Content that makes the outreach land.",
  short: "5 posts a week in your voice",
  lead: "Every post is unique to you and written to build your authority, so prospects are bullish when the DM arrives.",
  gap: {
    kicker: "The GAP framework",
    body: "Every client's content runs on it. Three kinds of post, mixed through the week.",
    kinds: [
      { key: "G", name: "Growth", body: "Lead magnet posts that put you in front of new buyers." },
      { key: "A", name: "Authority", body: "Posts that prove your expertise: results, case studies, how you work." },
      { key: "P", name: "Personal", body: "Storytelling posts that make you relatable." },
    ],
    close: "GAP is the framework behind how we've helped clients land $50K, $60K, even $90K contracts from LinkedIn outbound alone.",
  },
  posts: [
    { tag: "G", title: "Lead magnet post" },
    { tag: "A", title: "Client result" },
    { tag: "P", title: "Why I started" },
    { tag: "G", title: "Lead magnet post" },
    { tag: "A", title: "How you work" },
  ],
  items: [
    {
      title: "Written and published for you",
      body: "We write and publish ==5 posts a week in your voice==, from one 45-minute interview every two weeks.",
    },
    {
      title: "You review the first weeks",
      body: "You review the first one to two weeks and tell us what does not sound like you. After that, ==we publish for you==.",
    },
    {
      title: "Authority, lead magnets, and stories",
      body: "Authority posts, lead magnet posts, and personal storytelling posts. Not a feed of sales posts.",
    },
    {
      title: "From engagement to conversations",
      body: "Our team tracks who engages with your posts and uses that as a signal for outreach.",
    },
  ] satisfies Deliverable[],
};

export const toolStack = ["Traxy", "Kondo", "LinkNinja", "Blitz", "Treg", "Apify"] as const;

export const outreach = {
  id: "outreach",
  step: "Phase 2",
  title: "Outreach and booked calls",
  titleRest: "A GTM lead, hired and run by us.",
  short: "Your only direct report is your account manager",
  noHire: {
    title: "We carry the whole stack and the expense.",
    body: "You don't hire a BD rep or manage one, and you don't buy the stack. We take care of everything for you, and run the first month completely free on performance, so you see what it looks like before you pay.",
    yours: ["BDR", "GTM expert", "Tool admin", "DM reviewer", "Reporting"],
    burden: ["Hiring", "Ramp", "1:1s", "DM review", "Tracking", "Tooling"],
    carried: ["GTM lead", "DM review", "Tracking", "Tool stack", "Reporting"],
    compare: {
      title: "Hire the BDR or GTM expert yourself, or have us run it.",
      traditional: [
        { icon: "cash", text: "$80K a year median SDR on-target earnings, about $6.7K a month" },
        { icon: "clock", text: "3 months average ramp before they are productive" },
        { icon: "churn", text: "40% median annual SDR attrition" },
        { icon: "person", text: "$146K a year median SDR manager on-target earnings, if you don't manage them yourself" },
        { icon: "tools", text: "Plus tools, lead data, and your hours on hiring, 1:1s and DM review" },
      ],
      source: "Source: The Bridge Group, SDR Models, Motions and Metrics 2025, 351 B2B companies.",
      sourceHref: "https://www.bridgegroupinc.com/research/2025-sdr-models-metrics-report-the-bridge-group",
      withUs: [
        "$2,995, only in months we book 15 qualified calls",
        "GTM lead hired, ramped and managed by us",
        "Tool stack set up and paid for by us",
        "Content team included",
        "100+ reps hired, churn cut from about 80% to under 30%",
      ],
    },
  },
  stack: {
    title: "Built around what you need.",
    body: "We place and manage your GTM lead, and we build the tool stack around what you need. ==We cover the tool costs.==",
    nodes: [
      { title: "Account manager", detail: "Your only contact" },
      { title: "GTM lead", detail: "Placed, ramped and managed by us" },
      { title: "Tool stack", detail: "Built around your needs" },
      { title: "Content team", detail: "Writes and publishes" },
    ],
    underLead: ["Hiring", "Ramp", "DM review"],
    skip: ["Hiring", "Ramp-up", "Management", "DM review", "Tracking", "Tooling"],
    note: "The hiring, the management, the ramp and the tools are our job. You see the pipeline, not the admin.",
  },
  intent: {
    title: "We do not run traditional outbound.",
    body: "No bought lists. No blasting a job title. Intent lists are ==scraped in real time==, filtered against your ICP criteria, and sent a connection request. Then the outbound campaign begins.",
    steps: ["Scraped in real time", "Filtered against your ICP", "Connection request", "Campaign begins"],
    more: {
      title: "We don't stop at outreach.",
      body: "We also run campaigns to every lead already in your connections, so you get the full sales potential of your existing audience.",
    },
    stats: [
      { value: "46%", label: "connection rate" },
      { value: "40%", label: "reply rate" },
      { value: "3 to 4 messages", label: "to a booked call" },
      { value: "90 days", label: "long-term nurture: follow-ups on a 1-1-3-7 day rhythm, then a reminder every 3 months" },
    ],
    chips: ["Intent campaigns", "Existing-connection campaigns", "Case study campaigns", "Long-term nurture"],
    statNote: "From our intent-based campaigns.",
    close: "We do the setup, the campaigns and the management, so the person working the DMs is strong.",
    items: [
      {
        title: "Replies and booking",
        body: "Your GTM lead manages replies, follows up, qualifies interest and ==books calls on your calendar==.",
      },
      {
        title: "Human-led conversations",
        body: "Automation supports the volume. A person from our in-house team runs every conversation.",
      },
      {
        title: "Your time back",
        body: "Your GTM lead handles connection requests, openers and follow-ups. ==You take the calls.==",
      },
    ] satisfies Deliverable[],
  },
};

export const runningPhase = {
  id: "running",
  step: "Phase 4",
  title: "Running and improving",
  titleRest: "See what went out and what it booked, every day.",
  short: "Daily reporting, tracking, ownership",
  rows: [
    { label: "Sent", width: 0.86 },
    { label: "Connections", width: 0.7 },
    { label: "Replies", width: 0.48 },
    { label: "Conversations", width: 0.36 },
    { label: "Calls booked", width: 0.22 },
  ],
  items: [
    {
      title: "Daily reporting",
      body: "An end-of-day update: what went out, replies, conversations and calls booked.",
    },
    {
      title: "Tracking",
      body: "We build the tracking so we stay on your KPIs. You see the same numbers we do.",
    },
    {
      title: "Quality and continuity",
      body: "We review conversations and keep the work moving. We've hired 100+ reps and cut rep churn from about 80% to under 30%.",
    },
    {
      title: "Ownership",
      body: "The content and go-to-market infrastructure are ==built for you and owned by you==.",
    },
  ] satisfies Deliverable[],
};

export const howWeHelp = {
  kicker: "How we help",
  title: "Four phases.",
  titleRest: "Run by our in-house team.",
} as const;

export const yourTeam = {
  id: "team",
  kicker: "Your team",
  title: "Two specialists.",
  titleRest: "Working as one.",
  close: "One team. Your content warms the buyers your GTM lead is already talking to.",
  gtm: {
    title: "Your go-to-market lead",
    branches: [
      "Sets up your entire outbound flow",
      "Creates all your campaigns",
      "Builds and cleans your lead lists",
      "Speed to lead: replies to leads as soon as they come in",
      "Books calls on your calendar",
      "Handles objections",
      "Tracks every number",
      "Manages all go-to-market for you",
    ],
  },
  content: {
    title: "Your content strategist",
    branches: [
      "Writes in your voice",
      "Applies your feedback",
      "Builds your personalised format bank",
      "Researches your market and competitors to see what your buyers are listening to",
      "Turns the biggest talking points in your niche into content",
      "Builds your second brain",
    ],
  },
  together: {
    title: "Together",
    branches: [
      "Sales data from your DMs and calls turns into content",
      "Objections are pre-handled before prospects get on a call",
      "Intent signals from your content feed the outreach",
    ],
  },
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

export const delivered = {
  id: "delivered",
  kicker: "How this is delivered",
  title: "How we work with you.",
  titleRest: "One channel. A report every day.",
  items: [
    {
      title: "Your own Slack",
      body: "A custom Slack workspace where everything lives: the team, the updates, the reports. WhatsApp Business if you prefer.",
    },
    {
      title: "Message any time",
      body: "Send a note whenever you want. During working hours we reply as fast as we can.",
    },
    {
      title: "End-of-day update",
      body: "Every day: what went out, what came back, and what is next.",
    },
    {
      title: "End-of-day report",
      body: "Messages, connections, replies, conversations and calls booked, against your targets.",
    },
    {
      title: "Tracking",
      body: "Built before we start, so we stay on KPI and you can check it any time.",
    },
    {
      title: "Your account manager",
      body: "A dedicated booking link. Book time with your account manager any time.",
    },
    {
      title: "Launch support",
      body: "A new feature, a new campaign, or a big push such as a YC batch. We run a custom go-to-market campaign around it.",
    },
  ] satisfies Deliverable[],
  chat: [
    { who: "you", time: "22:40", text: "Can we push the Friday post?", tag: "Open any time" },
    { who: "us", time: "09:12", text: "Done. New slot is Monday 9:00.", tag: "Replied in working hours" },
  ],
};

export const proof = {
  kicker: "Proof",
  title: "The numbers so far.",
  stats: [
    { value: "$1M", label: "tracked client revenue" },
    { value: "1,000+", label: "meetings booked for clients" },
    { value: "100+", label: "reps hired, churn cut from about 80% to under 30%" },
  ],
} as const;

export const presalePricing = {
  kicker: "Pricing",
  title: "Content is a flat fee.",
  titleRest: "Outbound is paid on performance.",
  plans: [
    {
      id: "content",
      name: "Content and Personal Branding",
      price: "$3,995",
      cadence: "/month",
      starts: "Flat recurring fee, every month",
      stamp: "",
      cta: "Start with content",
      featured: false,
      pill: "",
      plus: "",
      includes: [
        "Your own dedicated content strategist",
        "Positioning, voice and profile rebuild",
        "5 posts a week, written and published in your voice, on the GAP framework",
        "One 45-minute interview every two weeks",
        "Content repurposed for the rest of your team",
        "Market, competitor and niche talking-point research",
        "Your custom second brain",
        "Engagement tracking, so every post creates warm leads",
      ],
      anchor: "",
    },
    {
      id: "bd",
      name: "In-house Outreach and GTM",
      price: "$2,995",
      cadence: "/after 15 booked calls",
      starts: "Fewer than 15 in the month: you pay $0",
      stamp: "Performance only",
      cta: "Get my first 15 calls",
      featured: false,
      pill: "",
      plus: "Outbound only. Our in-house GTM team books the calls for you:",
      includes: [
        "Our in-house GTM experts book qualified calls for you",
        "All software costs covered by us",
        "Full tool stack set up and run by us",
        "Management, tracking and ramping handled by us",
        "Intent lead lists scraped in real time and filtered against your ICP",
        "Connection requests, openers and follow-ups",
        "Reply handling, objection handling and speed to lead",
        "Calls booked on your calendar",
        "Daily reporting and KPI tracking",
        "Account safety inside LinkedIn's limits",
      ],
      anchor: "Hiring this in-house: an SDR at $80K a year median OTE, plus a manager, tools and a 3-month ramp.",
    },
    {
      id: "outreach",
      name: "Full Stack: Content + BD",
      price: "$3,995",
      cadence: "/month",
      starts: "+ $2,995 after 15 booked calls",
      stamp: "Content + performance",
      cta: "Get the full stack",
      featured: true,
      pill: "Full system",
      plus: "Content and In-house Outreach and GTM together, plus:",
      includes: [
        "GTM stack, AI skills and in-house sales team set up for free",
        "Your go-to-market lead, hired, ramped and managed by us",
        "All software costs covered by us",
        "Content that warms the buyers outreach books",
        "Campaigns to your existing connections",
        "Case study campaigns and long-term nurture",
        "Sales data turned into content",
        "One team, one report, one point of contact",
      ],
      anchor: "",
    },
  ],
  note: "Need something custom? Sales rep hiring, X lead generation, custom GTM setup and launch campaigns are scoped with the team. You own the content and the go-to-market infrastructure we build.",
};

export const questions = {
  kicker: "Questions",
  title: "Questions founders ask.",
  items: [
    {
      q: "It's out of budget.",
      a: "Compare it to the alternative. A median SDR costs $80K a year in on-target earnings, before tools, a manager and a 3-month ramp. Outbound is $2,995, and only in months we book you 15 qualified calls. Miss that and you pay nothing. It includes the GTM lead, the tool stack and the management. Content is a flat $3,995 a month. Weigh it against what one closed deal is worth to you.",
    },
    {
      q: "We'll hire an SDR in-house first.",
      a: "You can. Then you recruit, wait about 3 months for ramp, buy the tools, write the playbook and manage the rep, and the median team loses 40% of its SDRs a year. We've hired 100+ reps and cut churn from about 80% to under 30%. Start with a motion that works, and hire against it later if you want.",
    },
    {
      q: "We want to test our own flow first.",
      a: "Every month spent testing alone is pipeline you don't get back. Setup runs without you: roadmap, tool stack, lead lists and positioning. Booked calls start landing as soon as the system is live.",
    },
    {
      q: "I don't have time.",
      a: "45 minutes every two weeks, a review of the first one to two weeks of content, then the booked calls. An in-house hire costs you hours of interviews, onboarding and 1:1s every week. Here your only direct report is your account manager.",
    },
    {
      q: "Will it sound like me?",
      a: "We interview you, build your personalised format bank and write from your stories. You review the first one to two weeks, then we publish in the voice you approved. A ghostwriter gives you posts. We give you posts plus the strategy and pipeline behind them.",
    },
    {
      q: "I don't want to look salesy.",
      a: "Authority first, not pitch posts. We write from your stories and opinions, and the selling happens in the DMs, run by your GTM lead.",
    },
    {
      q: "I tried agencies and AI before.",
      a: "Most agencies buy a list and send a template. We start from live intent signals, a person from our team runs every conversation, and you see the numbers every day: 46% connection and 40% reply rates on our intent-based campaigns.",
    },
    {
      q: "I need proof before I start.",
      a: "The client results above each have their own links. Across clients: $1M in tracked revenue and 1,000+ meetings booked.",
    },
    {
      q: "LinkedIn will restrict the account.",
      a: "We run outreach inside LinkedIn's limits and agree tooling and access with you at setup.",
    },
    {
      q: "LinkedIn doesn't work for my space.",
      a: "On the call we check who engages with your competitors and who is looking for what you sell. If the signal is not there, we say so.",
    },
    {
      q: "I need to pitch my co-founder.",
      a: "This page is the deliverables, the proof and the price. Forward it, and bring them to the call.",
    },
    {
      q: "I don't know what I need.",
      a: "We build a roadmap from where you are to your booked-call goal, and tell you what comes first.",
    },
  ],
} as const;

export const nextSteps = {
  kicker: "Next steps",
  title: "Before our call.",
  items: [
    "Read this, and bring your co-founder if they decide with you.",
    "Be ready to talk through your ICP, where pipeline comes from today, your monthly booked-call target, what you've tried, and your average deal size.",
    "On the call, we decide if it's a fit and agree a start date.",
  ],
} as const;
