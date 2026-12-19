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
 *   Calendly event embedded at the end of the booking modal.
 *   The demo event is set below. Switch this one URL for the live event.
 */
export const placeholders = {
  vslUrl: "" as string,
  founderPhoto: "/images/matthias.jpg" as string,
  bookingUrl: "https://calendly.com/matthias-consult/cetup-demo-meeting",
};

export const site = {
  name: "Cetup",
  url: "https://cetup.io",
  title: "Cetup · Your outreach and your marketing, run by one team.",
  description: "More booked calls and more authority, without you running either.",
  ogTitle: "Your outreach and your marketing, run by one team.",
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
    company: "Former co-founder of Creme Digital",
    photo: "/images/clients/jacob-klug.webp",
    value: 56,
    prefix: "$",
    suffix: "K",
    label: "in a 3-week sales window, from a webinar and LinkedIn GTM funnel. 70% of sales came through LinkedIn.",
  },
  {
    name: "Benny Delemos",
    company: "Formerly Optins.com",
    photo: "/images/clients/benny-delemos.webp",
    value: 80,
    prefix: "$",
    suffix: "K",
    label: "in deal value, booked after we placed and onboarded a GTM lead to work his Instagram leads.",
  },
  {
    name: "Farhoon Asim",
    company: "Founder of Inter International & UK Jobs Institute",
    photo: "/images/clients/farhoon-asim.webp",
    value: 40,
    prefix: "$",
    suffix: "k",
    label: "in monthly recurring revenue within 7 weeks, closed by a sales rep we hired and placed on his team.",
  },
  {
    name: "Daniel Farrell",
    company: "Founder of Te Dua Media",
    photo: "/images/clients/daniel-farrell.webp",
    value: 45,
    prefix: "$",
    suffix: "k",
    label: "in contracts closed, all inbound from LinkedIn content and worked through DMs.",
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
      "Within one day he had gotten the right setter for me. As soon as I got him onboarded into the business, we did $20,000 in that 24 hours that he had gotten onboarded. We are now on pace to do $100,000 again this month, if not 115k",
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
    quote:
      "the system we set up has made me directly 27k, like just straight off that system, which is incredible. … So 34k straight off",
    result: "",
  },
  {
    name: "Jared Gisin",
    role: "Founder of Aurum Alpha LLC",
    photo: "/images/clients/senja/jared-gisin.webp",
    quote:
      "And there it is.... just sold my $5K customer from Jul a $27,500 two-month + $2500 monthly recurring, done-for-you web app build/operate offer I'm moving into! He had no objections...",
    result: "",
  },
  {
    name: "Jared Gisin",
    role: "Founder of Aurum Alpha LLC",
    photo: "/images/clients/senja/jared-gisin.webp",
    quote: "And I collected $10,000 cash from my original customer.... It almost a 20k day today between those two things",
    result: "",
  },
  {
    name: "Josh Kuhnell",
    role: "Founder of Omni Haus",
    photo: "/images/clients/senja/josh-kuhnell.webp",
    quote:
      "yet another win, 3 new clients in one day, thats a record! new offer is crushing, thank you Matthias for the tips to optimize this baby. Were goin all the way to the top with this 🔥",
    result: "",
  },
  {
    name: "Daniel Farrell",
    role: "Founder of Te Dua Media",
    photo: "/images/daniel.jpg",
    quote:
      "Quick update: 4 calls booked straight from LinkedIn DMs in the last 48 hours, and we just closed our biggest deal yet, a 45k launch commercial with antimattr (YC F26). The best part is the founders told me on the call that the only reason they reached out was the LinkedIn content and the authority it built. The system is working. Huge thanks Matt, Q and Rudy, onwards and upwards 🔥",
    result: "",
  },
] as const;

export const hero = {
  pill: "Agency Owners and B2B Founders",
  titleLead: "You Only Pay Us After We Book 15",
  titleRest: "Qualified Calls On Your Calendar",
  sub: "We set up your GTM stack, AI skills and in‑house sales team, completely done for you, for free.",
  primary: "See if you qualify",
  micro: "Qualified call = a decision-maker who fits your ICP and shows up",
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
    amount: 45000,
    detail: "in contracts closed, all inbound from LinkedIn content and worked through DMs.",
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
    detail: "in a 3-week sales window, from a webinar and LinkedIn GTM funnel. 70% of sales came through LinkedIn.",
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
    detail: "in monthly recurring revenue within 7 weeks, closed by a sales rep we hired and placed on his team.",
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
    detail: "in deal value, booked after we placed and onboarded a GTM lead to work his Instagram leads.",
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
      price: "$3,995",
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
      price: "$5,995",
      cadence: "/month, recurring",
      featured: true,
      badge: "Most popular",
      cta: "Book a call with the team",
      lead: "Everything in Content, plus outreach that books the calls.",
      items: [
        "Everything in the $3,995 plan",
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
  kicker: "Founder's note",
  title: "Founder's note",
  titleRest: "",
  paragraphs: [
    "We're living in an amazing time for go-to-market, where software can now amplify taste, empathy, and also understanding of lead psychology to bonkers levels of volume.",
    "All people need now are the right information and infrastructure, as well as a strong go-to-market lead running their outbound to be able to book in loads of calls at a high volume. At the same time they can position themselves as a strong authority through their founder-led content to build trust. Both of the processes work together and my goal is to enable that for every client that we work with.",
  ],
  emphasis: "",
  stats: [],
} as const;

export const faqs = [
  {
    q: "What if you don't book 15 qualified calls in a month?",
    a: "Then you don't pay for outbound that month. The outbound fee is $2,995, and it is only due in months we put 15 qualified calls on your calendar. The count resets every month.",
  },
  {
    q: "What counts as a qualified call?",
    a: "A decision-maker at a company that fits the ICP we agree with you at setup, who shows up to the call. No-shows and people outside your ICP don't count toward the 15.",
  },
  {
    q: "Do I pay anything up front?",
    a: "Not for outbound. We set up your GTM stack, AI skills and in-house sales team for free, and we cover all the software costs. If you add content, that is a flat $3,995 a month, because writing is steady work every month.",
  },
  {
    q: "Is there a contract? Can I cancel?",
    a: "Outbound is month to month on the same deal: 15 qualified calls inside the month, or you pay nothing for it. You can stop at the end of any month.",
  },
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

/** "How we get paid" section. Replaces the system demo on the homepage. */
export const incentive = {
  kicker: "How we get paid",
  title: "We only get paid when your calendar fills.",
  titleRest: "Outbound starts every month at $0. Book 15 qualified calls inside the month and we invoice. Miss it and we don't.",
  steps: [
    {
      n: "01",
      title: "We build it, free",
      body: "Your GTM stack, AI skills and in-house sales team, set up by us. Every software cost is on us.",
    },
    {
      n: "02",
      title: "We book the calls",
      body: "Our in-house GTM experts run outreach, handle every reply and put qualified calls on your calendar.",
    },
    {
      n: "03",
      title: "We get paid on results",
      body: "15 qualified calls inside the month: $2,995. Fewer than 15: $0. The same deal, every month.",
    },
  ],
  goal: 15,
  missAt: 11,
  fee: "$2,995",
  content: "Content runs on a flat $3,995 a month. Writing is steady work, so it's a steady fee.",
  qualified: "Qualified = a decision-maker who fits your ICP and shows up.",
  cta: "See if you qualify",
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

export type ExampleMessage = { from: "them" | "us"; text: string };

export type ExamplePerson = {
  id: string;
  name: string;
  initials: string;
  color: string;
  time: string;
  preview: string;
  channel: ExampleChannel;
  org: string;
  meta: string;
  qualified?: boolean;
  messages: ExampleMessage[];
  event: string;
};

/** Fictional names. Shown only inside windows marked Example data. */
export const exampleInbox: ExamplePerson[] = [
  {
    id: "sofia",
    name: "Sofia Marin",
    initials: "SM",
    color: "#6a5acd",
    time: "2m",
    preview: "just booked thursday, looking forward to it",
    channel: "li",
    org: "LinkedIn · Northwind Labs",
    meta: "Founder, Northwind Labs · via LinkedIn",
    qualified: true,
    messages: [
      { from: "them", text: "hey, saw your post on founder-led sales. that's basically us rn, getting engagement but not really turning it into calls" },
      { from: "us", text: "haha dude, attention's the easy part, it's what happens after that makes the money tbf. curious btw, is it more that the right people aren't seeing you, or they see it but it doesn't turn into convos?" },
      { from: "them", text: "the second one. would be keen to hear how you set it up" },
      { from: "us", text: "let's run it then, here's my cal, grab whatever works. lmk once you've picked a time and I'll confirm on my end" },
      { from: "them", text: "just booked thursday, looking forward to it" },
    ],
    event: "Call booked · Thu 14:00 CET · added to your calendar",
  },
  {
    id: "james",
    name: "James Okafor",
    initials: "JO",
    color: "#d97706",
    time: "18m",
    preview: "here's my cal, grab whatever works",
    channel: "x",
    org: "X · Halcyon Studio",
    meta: "Halcyon Studio · via X",
    messages: [
      { from: "them", text: "saw your post on founder-led sales, curious how you run the DM side" },
      { from: "us", text: "hey hey, good question. content gets the attention, the DMs turn it into calls" },
      { from: "us", text: "happy to walk you through how I'd set it up for you on a quick call. no pressure, just an intro + connect" },
      { from: "them", text: "sure, send it over" },
      { from: "us", text: "here's my cal, grab whatever works" },
    ],
    event: "Call booked",
  },
  {
    id: "lena",
    name: "Lena Brandt",
    initials: "LB",
    color: "#0f766e",
    time: "1h",
    preview: "here's my cal:",
    channel: "li",
    org: "LinkedIn · Kestrel Advisory",
    meta: "Kestrel Advisory · via LinkedIn",
    messages: [
      { from: "them", text: "we tried an agency last year. what's different?" },
      { from: "us", text: "totally fair, a lot of agencies post for you and stop there" },
      { from: "us", text: "we run the content and the conversations, so replies actually turn into booked calls. easiest is a quick call where I get a sense of where you're at. no pressure at all" },
      { from: "them", text: "ok, send me the link" },
      { from: "us", text: "here's my cal:" },
    ],
    event: "Call booked",
  },
  {
    id: "ravi",
    name: "Ravi Taneja",
    initials: "RT",
    color: "#be185d",
    time: "3h",
    preview: "booked for tuesday",
    channel: "li",
    org: "LinkedIn · Ordinal GTM",
    meta: "Ordinal GTM · via LinkedIn",
    messages: [
      { from: "them", text: "happy to chat next week" },
      { from: "us", text: "love that dude" },
      { from: "us", text: "here's my cal, grab whatever works" },
      { from: "us", text: "lmk once it's in and I'll confirm on my end" },
      { from: "them", text: "booked for tuesday" },
    ],
    event: "Call booked",
  },
  {
    id: "amelie",
    name: "Amélie Caron",
    initials: "AC",
    color: "#334155",
    time: "5h",
    preview: "let's run it then, here's my cal:",
    channel: "x",
    org: "X · Fable & Co",
    meta: "Fable & Co · via X",
    messages: [
      { from: "them", text: "thanks for the breakdown, sharing with my co-founder" },
      { from: "us", text: "love that, take your time" },
      { from: "us", text: "if it's easier once you've both had a look, happy to hop on a quick call with you both. no pressure" },
      { from: "them", text: "we'd be keen" },
      { from: "us", text: "let's run it then, here's my cal:" },
    ],
    event: "Call booked",
  },
];

export const exampleIncoming: ExamplePerson[] = [
  {
    id: "noah",
    name: "Noah Fischer",
    initials: "NF",
    color: "#0891b2",
    time: "6h",
    preview: "here's my cal, grab whatever works",
    channel: "li",
    org: "LinkedIn · Palisade Capital",
    meta: "Palisade Capital · via LinkedIn",
    messages: [
      { from: "them", text: "open to a call. what does onboarding look like?" },
      { from: "us", text: "hey hey, pretty light on your side tbh. you give us the stories and approve the direction, our team runs the rest" },
      { from: "us", text: "happy to walk you through it properly on a quick call" },
      { from: "them", text: "sounds good" },
      { from: "us", text: "here's my cal, grab whatever works" },
    ],
    event: "Call booked",
  },
  {
    id: "grace",
    name: "Grace Liu",
    initials: "GL",
    color: "#7c3aed",
    time: "8h",
    preview: "lmk once you've picked a time and I'll confirm on my end",
    channel: "x",
    org: "X · Meridian Labs",
    meta: "Meridian Labs · via X",
    messages: [
      { from: "them", text: "this is timely. can you share times?" },
      { from: "us", text: "for sure" },
      { from: "us", text: "here's my cal, grab whatever works" },
      { from: "us", text: "lmk once you've picked a time and I'll confirm on my end" },
    ],
    event: "Call booked",
  },
];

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
