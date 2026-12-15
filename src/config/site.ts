/**
 * Cetup landing page.
 *
 * PLACEHOLDERS — swap these three before launch. Nothing else needs an env var.
 *
 * vslUrl
 *   Unused for now. The video section is not rendered. Keep this field so it
 *   can return later. A YouTube, Vimeo, or direct .mp4 / .webm URL.
 *
 * founderPhoto
 *   Matthias's photo. A path in /public (for example "/images/matthias.jpg")
 *   or an absolute URL. Leave "" to show a marked photo slot.
 *   The file currently at /public/images/matthias.jpg is the public portrait
 *   from cetup.io. Replace the file, or point this field at a new one.
 *
 * bookingUrl
 *   Full Calendly or Cal.com URL, including https://.
 *   Leave "" to keep the on-page example scheduler (it does not book a real time).
 */
export const placeholders = {
  vslUrl: "" as string,
  founderPhoto: "/images/matthias.jpg" as string,
  bookingUrl: "https://calendly.com/matthias-consult/cetup-demo-meeting",
};

export const site = {
  name: "Cetup",
  url: "https://cetup.io",
  title: "Cetup · 9 more contracts in 90 days",
  description: "Cetup builds LinkedIn brand authority and pipeline for ambitious founders.",
  ogTitle: "9 more contracts in 90 days. Or you don’t pay.",
  locale: "en_US",
} as const;

/**
 * Faces under the hero. Real portraits only.
 * Do not use stock or generated faces.
 */
export const trust: {
  avatars: { name: string; initials: string; photo: string }[];
} = {
  avatars: [
    { name: "Daniel Farrell", initials: "DF", photo: "/images/daniel.jpg" },
    { name: "Jacob Klug", initials: "JK", photo: "/images/clients/jacob-klug.webp" },
    { name: "Farhoon Asim", initials: "FA", photo: "/images/clients/farhoon-asim.webp" },
    { name: "Benny Delemos", initials: "BD", photo: "/images/clients/benny-delemos.webp" },
  ],
};

/** Large result portraits in the social-proof block. Published figures only. */
export const clientFaces = [
  {
    name: "Jacob Klug",
    company: "Creme Digital",
    photo: "/images/clients/jacob-klug.webp",
    value: 56,
    prefix: "$",
    suffix: "K",
    label: "in 2 weeks",
  },
  {
    name: "Benny Delemos",
    company: "Formerly Optins.com",
    photo: "/images/clients/benny-delemos.webp",
    value: 80,
    prefix: "$",
    suffix: "K",
    label: "deal value in under 2 days",
  },
  {
    name: "Farhoon Asim",
    company: "Client",
    photo: "/images/clients/farhoon-asim.webp",
    value: 40,
    prefix: "$",
    suffix: "k",
    label: "recurring",
  },
  {
    name: "Daniel Farrell",
    company: "Client",
    photo: "/images/daniel.jpg",
    value: 42,
    prefix: "$",
    suffix: "k",
    label: "",
  },
] as const;

/**
 * Quote marquee. Verbatim Senja testimonials.
 * Leave result empty. Do not invent a figure.
 */
export const quotes = [
  {
    name: "Benny Delemos",
    role: "COO @contenpreneurs",
    photo: "/images/clients/senja/benny-delemos.webp",
    quote:
      "Within one day he had gotten the right setter for me. As soon as I got him onboarded into the business, we did $20,000 in that 24 hours that he had gotten onboarded.",
    result: "",
  },
  {
    name: "Farhoon Asim",
    role: "Founder @UK Jobs Institute",
    photo: "/images/clients/senja/farhoon-asim.webp",
    quote:
      "one of them has actually joined the team. He was great and he's turned out to be an absolute a player. He's been with us for six weeks, seven weeks, and he's probably himself collected close to around 30 to 40,000 in … monthly recurring revenue.",
    result: "",
  },
  {
    name: "Sol Hyde",
    role: "Founder, Free Thinkers Club",
    photo: "/images/clients/senja/sol-hyde.webp",
    quote: "The system we set up has made me directly 27k, like just straight off that system, which is incredible.",
    result: "",
  },
  {
    name: "Josh Kuhnell",
    role: "Founder of Omni Haus",
    photo: "/images/clients/senja/josh-kuhnell.webp",
    quote:
      "When I started with Matt I was doing like 0-5k/mo. Completely random and sporadic. Really just getting lucky on if I got a web project referral or not. It was not a business. Now I feel like I have a real offer I have conviction in, and that I can repeat this…",
    result: "",
  },
  {
    name: "Jared Gisin",
    role: "Founder of Aurum Alpha LLC",
    photo: "/images/clients/senja/jared-gisin.webp",
    quote:
      "you’re killing it for me today, man! I feel like I’m getting value far beyond what I’m paying you for... don’t stop! Now I need to catch up!",
    result: "",
  },
  {
    name: "Nur Adem",
    role: "Somatic Practitioner",
    photo: "/images/clients/senja/nur-adem.webp",
    quote:
      "I now have an appointment setter who's doing anywhere between 50 to 100 interactions every day in my inbox, which has helped me get a lot more booked calls…",
    result: "",
  },
  {
    name: "Diana Cherepkova",
    role: "Founder of Raise Faster Co AI",
    photo: "/images/clients/senja/diana-cherepkova.webp",
    quote: "So getting calls will not be a problem, now need to learn how to convert them",
    result: "",
  },
  {
    name: "Liam Patel",
    role: "UGC Creator",
    photo: "/images/clients/senja/liam-patel.webp",
    quote:
      "First retainer deal within ugc secured bro, and now I’ve got like 3 people I’ve scheduled calls with to help with their ugc journey as beta clients with a possible 2 more",
    result: "",
  },
] as const;

export const hero = {
  pill: "Trusted by 50+ teams across the world",
  titleLead: "9 more contracts in 90 days.",
  titleRest: "Or you don’t pay.",
  sub: "Cetup builds LinkedIn brand authority and pipeline for ambitious founders.",
  primary: "Book a call",
  micro: "Intro call · For founders, GTM leads and fractional execs",
} as const;

export const vsl = {
  bar: "The video · from Matthias",
  kicker: "Start here",
  title: "How one conversation becomes a full pipeline.",
  play: "Play the video",
  pendingKicker: "Placeholder",
  pendingTitle: "The final video plays here.",
  pendingBody: "Set vslUrl in src/config/site.ts to a YouTube, Vimeo, or .mp4 link.",
  close: "Close",
} as const;

export type ResultMark = "tedua" | "creme" | "uk" | "optins";

export const results = [
  {
    id: "daniel",
    mark: "tedua" as ResultMark,
    amount: 42000,
    detail: "in deals within 30 days, through pipeline management.",
    name: "Daniel Farrell",
    role: "CEO, Te Dua Media",
    photo: "/images/daniel.jpg",
    video: false,
    href: "https://teduamedia.com/",
  },
  {
    id: "jacob",
    mark: "creme" as ResultMark,
    amount: 56000,
    detail: "generated in a 3-week sales window.",
    name: "Jacob Klug",
    role: "Founder, Creme Digital",
    photo: "/images/jacob.jpg",
    video: false,
    href: "https://www.creme.digital/",
  },
  {
    id: "farhoon",
    mark: "uk" as ResultMark,
    amount: 40000,
    detail: "in recurring revenue, supported by sales reps we hired and manage.",
    name: "Farhoon Asim",
    role: "Founder, UK Job Institute",
    photo: "",
    video: true,
    href: "",
  },
  {
    id: "benny",
    mark: "optins" as ResultMark,
    amount: 80000,
    detail: "in 48 hours, after we hired a sales rep for the business.",
    name: "Benny Delemos",
    role: "formerly Optins.com",
    photo: "",
    video: true,
    href: "",
  },
] as const;

export const steps = [
  {
    title: "We interview you",
    body: "Your stories, opinions, wins and the way you actually talk.",
    meta: "Your involvement",
    value: "45 min / 2 weeks",
    icon: "chat",
  },
  {
    title: "Content in your voice",
    body: "Real moments, clear opinions and useful lessons, written and published for you.",
    meta: "Your involvement",
    value: "Review at the start",
    icon: "lines",
  },
  {
    title: "Go-to-market built",
    body: "Positioning, lead lists, outreach and follow-up sequences, tracking.",
    meta: "Your involvement",
    value: "We handle the build",
    icon: "send",
  },
  {
    title: "Conversations started",
    body: "Personal outreach to ideal buyers, led by a human who listens.",
    meta: "Run by",
    value: "Your GTM lead",
    icon: "people",
  },
  {
    title: "Replies qualified",
    body: "We manage replies, follow up and qualify interest.",
    meta: "Run by",
    value: "Our in-house team",
    icon: "check",
  },
  {
    title: "Calls on your calendar",
    body: "You show up to qualified sales calls. That's it.",
    meta: "Your involvement",
    value: "Take the calls",
    icon: "cal",
  },
] as const;

export const principles = [
  {
    title: "You own it",
    body: "All content and infrastructure is built for you and owned by you.",
  },
  {
    title: "Never generic",
    body: "Every message is personalised. No two messages are the same.",
  },
  {
    title: "In-house team",
    body: "A GTM lead is assigned to your business from day one.",
  },
  {
    title: "Qualified calls",
    body: "You show up. We publish, reach out, qualify and book.",
  },
] as const;

export const pricing = {
  kicker: "Pricing",
  title: "Two ways to run it.",
  titleRest: "Add-ons when you need them.",
  plans: [
    {
      id: "content",
      name: "Content & Personal Branding",
      price: "$4K",
      cadence: "/month",
      featured: false,
      badge: "",
      cta: "Book a call with the team",
      lead: "5 posts a week, written and published in your voice.",
      items: [
        "Positioning drawn from your stories",
        "Writing in your voice",
        "Scheduling and publishing",
        "Reporting on what went out",
      ],
    },
    {
      id: "outreach",
      name: "Content + Outreach",
      price: "$6K",
      cadence: "/month, recurring",
      featured: true,
      badge: "Most popular",
      cta: "Book a call with the team",
      lead: "Everything in Content, plus outreach that books the calls.",
      items: [
        "Everything in the $4K plan",
        "Personal outreach to ideal buyers",
        "Replies managed and qualified",
        "Booked calls on your calendar",
      ],
    },
    {
      id: "addons",
      name: "Custom add-ons",
      price: "",
      cadence: "",
      featured: false,
      badge: "",
      cta: "Speak with the team",
      lead: "Extra build, scoped with the team. No set retainer.",
      items: [
        "Done-for-you sales rep hiring",
        "X lead generation",
        "Custom GTM setup around your tooling",
        "And more",
      ],
    },
  ],
} as const;

export const founder = {
  name: "Matthias Laroche",
  kicker: "Behind Cetup",
  title: "Matthias.",
  titleRest: "Founder of Cetup.",
  paragraphs: [
    "I spent the last year trying every growth strategy I could: ads, content, cold outbound, cold email. The strongest results came from two things working together: content that tells your real story, and personal outreach led by a human who listens.",
    "Sales conversations feel easier because people already understand who you are and why they’re talking to you. That’s what we build and run at Cetup.",
  ],
  emphasis:
    "The strongest results came from two things working together:",
  stats: [
    { value: "45 min", label: "of your time, every two weeks" },
    { value: "In-house", label: "a GTM lead from day one" },
    { value: "Yours", label: "the content and the system" },
  ],
} as const;

export const faqs = [
  {
    q: "How much of my time does it take?",
    a: "You review direction at the beginning so the work sounds like you. After that it’s handed off: the in-house team runs content, outreach, and follow-up, and you take the booked sales calls.",
  },
  {
    q: "Will it sound like me?",
    a: "Yes. A chief content strategist is embedded in your business and builds it from your real stories, opinions and voice.",
  },
  {
    q: "Do you use automation or AI?",
    a: "Yes, to support volume. Every message is personalised to the person receiving it, and our in-house team manages the conversations.",
  },
  {
    q: "Who owns the content and the infrastructure?",
    a: "You do. The content is yours, and the go-to-market infrastructure is built for you and owned by you.",
  },
  {
    q: "How soon do I see conversations?",
    a: "As soon as the tooling is onboarded. A go-to-market lead from our team is assigned to your business straight away.",
  },
] as const;

export const finalCta = {
  kicker: "Book a call",
  title: "Your content and pipeline,",
  titleRest: "handled for you.",
  body: "For founders and CEOs with a team and no time to run it all.",
  callTitle: "Intro call with Matthias",
  callMeta: "Video call · your timezone",
  days: [
    { label: "Mon", date: "14" },
    { label: "Tue", date: "15", on: true },
    { label: "Wed", date: "16" },
    { label: "Thu", date: "17" },
    { label: "Fri", date: "18" },
  ],
  slots: ["10:00", "11:30", "14:00", "15:30"],
  defaultSlot: "11:30",
} as const;

export const systemTabs = [
  {
    title: "Reply inbox",
    body: "Every LinkedIn and X conversation in one place, handled by your GTM lead.",
  },
  {
    title: "Booked calls",
    body: "Replies become qualified calls, tracked from first message to meeting.",
  },
  {
    title: "Campaigns",
    body: "Lead lists, sequences and results, reported back to you.",
  },
  {
    title: "Content",
    body: "Posts written from your stories, approved once, published for you.",
  },
] as const;

export type ExampleChannel = "li" | "x";

export type ExamplePerson = {
  id: string;
  name: string;
  initials: string;
  color: string;
  time: string;
  preview: string;
  channel: ExampleChannel;
  org: string;
  qualified?: boolean;
};

/** Fictional names. Shown only inside windows marked Example data. */
export const exampleInbox: ExamplePerson[] = [
  {
    id: "sofia",
    name: "Sofia Marin",
    initials: "SM",
    color: "#6a5acd",
    time: "2m",
    preview: "Makes sense. Thursday works, send a link?",
    channel: "li",
    org: "LinkedIn · Northwind Labs",
    qualified: true,
  },
  {
    id: "james",
    name: "James Okafor",
    initials: "JO",
    color: "#d97706",
    time: "18m",
    preview: "Saw your post on founder-led sales, curious how…",
    channel: "x",
    org: "X · Halcyon Studio",
  },
  {
    id: "lena",
    name: "Lena Brandt",
    initials: "LB",
    color: "#0f766e",
    time: "1h",
    preview: "We tried an agency last year. What's different?",
    channel: "li",
    org: "LinkedIn · Kestrel Advisory",
  },
  {
    id: "ravi",
    name: "Ravi Taneja",
    initials: "RT",
    color: "#be185d",
    time: "3h",
    preview: "Happy to chat next week.",
    channel: "li",
    org: "LinkedIn · Ordinal GTM",
  },
  {
    id: "amelie",
    name: "Amélie Caron",
    initials: "AC",
    color: "#334155",
    time: "5h",
    preview: "Thanks for the breakdown, sharing with my co-founder.",
    channel: "x",
    org: "X · Fable & Co",
  },
];

export const exampleIncoming: ExamplePerson[] = [
  {
    id: "noah",
    name: "Noah Fischer",
    initials: "NF",
    color: "#0891b2",
    time: "now",
    preview: "Open to a call. What does onboarding look like?",
    channel: "li",
    org: "LinkedIn · Palisade Capital",
  },
  {
    id: "grace",
    name: "Grace Liu",
    initials: "GL",
    color: "#7c3aed",
    time: "now",
    preview: "This is timely. Can you share times?",
    channel: "x",
    org: "X · Meridian Labs",
  },
];

export const exampleThread = {
  name: "Sofia Marin",
  initials: "SM",
  color: "#6a5acd",
  meta: "Founder, Northwind Labs · via LinkedIn",
  messages: [
    {
      from: "them" as const,
      text: "Loved your post about running sales without a sales team. That's exactly where we are.",
    },
    {
      from: "us" as const,
      text: "Thanks Sofia. Most founders we work with hit that wall around the first hire. Want to compare notes on a short call?",
    },
    { from: "them" as const, text: "Makes sense. Thursday works, send a link?" },
  ],
  event: "Call booked · Thu 14:00 CET · added to your calendar",
};

export const exampleBoard = {
  columns: [
    {
      id: "conversation",
      title: "Conversation",
      count: 18,
      color: "#a1a1a6",
      cards: [
        { name: "Tom Ashby", org: "Ledgerline", channel: "li" as const, meta: "Day 2" },
        { name: "Mia Chen", org: "Brightpath", channel: "x" as const, meta: "Day 1" },
        { name: "Omar Haddad", org: "Vantage Ops", channel: "li" as const, meta: "Day 4" },
      ],
    },
    {
      id: "replied",
      title: "Replied",
      count: 9,
      color: "#f59e0b",
      cards: [
        { name: "James Okafor", org: "Halcyon Studio", channel: "x" as const, meta: "18m ago" },
        { name: "Lena Brandt", org: "Kestrel Advisory", channel: "li" as const, meta: "1h ago" },
      ],
    },
    {
      id: "qualified",
      title: "Qualified",
      count: 7,
      color: "#2f6bff",
      cards: [
        { name: "Sofia Marin", org: "Northwind Labs", channel: "li" as const, meta: "Today", moves: true },
        { name: "Ravi Taneja", org: "Ordinal GTM", channel: "li" as const, meta: "Next week" },
      ],
    },
    {
      id: "booked",
      title: "Call booked",
      count: 5,
      color: "#3ccf4e",
      cards: [
        { name: "Amélie Caron", org: "Fable & Co", channel: "x" as const, meta: "Wed 11:00" },
        { name: "Daniel Ruiz", org: "Corvid Partners", channel: "li" as const, meta: "Fri 09:30" },
      ],
    },
  ],
};

export const exampleCampaigns = {
  metrics: [
    { label: "Conversations started", value: "312", tone: "ink" as const },
    { label: "Reply rate", value: "18.4%", tone: "ink" as const },
    { label: "Calls booked", value: "14", tone: "lime" as const },
  ],
  rows: [
    { name: "Founders · post-raise", channel: "li" as const, channelLabel: "LinkedIn", status: "Live" as const, sent: "120", rate: 46, replies: "24", calls: "6" },
    { name: "Fractional CMOs", channel: "li" as const, channelLabel: "LinkedIn", status: "Live" as const, sent: "90", rate: 39, replies: "15", calls: "4" },
    { name: "Engaged with your posts", channel: "x" as const, channelLabel: "X", status: "Live" as const, sent: "64", rate: 58, replies: "13", calls: "3" },
    { name: "GTM leads · Series A", channel: "li" as const, channelLabel: "LinkedIn", status: "Paused" as const, sent: "38", rate: 31, replies: "5", calls: "1" },
  ],
};

export const exampleContent = [
  { day: "Mon", text: "The hire I made too early, and what it cost.", status: "Published" as const },
  { day: "Tue", text: "Why referrals stall at a certain size.", status: "Published" as const },
  { day: "Wed", text: "Three questions I ask before every sales call.", status: "Approved" as const },
  { day: "Thu", text: "What a client said that changed our offer.", status: "Approved" as const },
  { day: "Fri", text: "From our last conversation: pricing.", status: "Drafted" as const },
];
