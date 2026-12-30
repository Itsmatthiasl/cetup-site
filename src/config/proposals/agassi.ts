import type { ProposalPost } from "@/config/proposals/types";

/**
 * Agassi Nishanth, Zealdash. Unlisted proposal. All visible copy lives here.
 *
 * Source: call with Agassi, 30 December 2026, plus Matt's notes on timeline and handover. ZEST 2027 date from zealdash.com/zest-2027.
 *
 * Forecast maths, per sending profile per month, as quoted on the call:
 * 500 requests x 50% accepted = 250, x 30% reply = 75, x 10% booked = 7.5 demos,
 * x 40% close = 3 deals, x $10K = $30K.
 * The 40% close rate is our assumption. $10K is Agassi's own minimum deal size.
 *
 * Prices are the ones quoted on the call and in the site FAQ:
 * $4,995 setup, then $3,995 a month. Extra sender profiles were not priced on the call.
 * Daniel's proof figures match src/config/presale.ts. Jacob's match src/config/site.ts.
 *
 * Posts: public LinkedIn pages, read 30 December 2026. Text is verbatim, shortened with an ellipsis line.
 * Images are saved in public/images/proposals/agassi/.
 */

export const agassiProposal = {
  meta: {
    title: "Proposal for Agassi Nishanth, Zealdash",
    description: "How we'd get Zealdash demos from LinkedIn, how fast, and what it costs.",
    path: "/proposal/agassi",
  },
  hero: {
    kicker: "For Agassi Nishanth and the Zealdash team",
    title: "Hey Agassi, thank you for the call.",
    sub: "Here's how we'd get Zealdash demos from LinkedIn: first from the people who already follow you, then from buyers showing intent right now. Our goal is results within the first month, and you own the whole system at the end of it.",
    jumps: [
      { href: "#plan", label: "The plan" },
      { href: "#intent", label: "How we find buyers" },
      { href: "#scale", label: "How we scale" },
      { href: "#timeline", label: "Your first month" },
      { href: "#price", label: "What it costs" },
    ],
  },
  understood: {
    id: "understood",
    index: "01",
    title: "What I heard on our call",
    points: [
      {
        title: "You replace the pile of tools after the deal closes.",
        body: "Sales sits in a CRM, delivery in Asana or Jira, billing somewhere else, and the client sees none of it. Zealdash runs all of it in one place, for MSPs, IT services firms, agencies and anyone else on contract-based projects.",
      },
      {
        title: "You want 30 to 40 demos a month, and you want them qualified.",
        body: "LinkedIn already brings you inquiries. Your question was whether outreach there brings real opportunities or only bookings.",
      },
      {
        title: "You already have the audience and the people.",
        body: "9K followers, and you put 70 to 75% of them inside your ICP. That's more than 6,000 potential buyers. You also have team members with active profiles, and none of this is being worked with a system today.",
      },
    ],
    closer:
      "So we don't start from zero. We start with the people who already know you, then use your team to multiply the volume.",
  },
  plan: {
    id: "plan",
    index: "02",
    title: "The plan: work your leads from day one",
    intro:
      "Our goal is to start working leads from day one. It's hard to promise exactly when calls will come, because that depends on the pipeline you already have. What we control is how fast we start and how closely we work every lead.",
    facts: [
      { value: "Day 1", label: "We start working your leads" },
      { value: "~6 messages", label: "Our average from opener to booked call" },
      { value: "Always on", label: "Go-to-market experts watching your audience and your DMs" },
    ],
    steps: [
      {
        kicker: "First",
        title: "Your existing audience.",
        body: "One campaign to the MSPs, IT firms and agencies already in your network. They know your name, so this is where we start.",
        highlighted: true,
      },
      {
        kicker: "Alongside it",
        title: "Outbound with Traxy.",
        body: "We find people showing intent on LinkedIn right now and message them about what they just did.",
        highlighted: false,
      },
      {
        kicker: "Underneath",
        title: "Content across your team.",
        body: "4 posts a week on your profile and 3 a week on each team member's, so people already trust you when the message lands.",
        highlighted: false,
      },
    ],
  },
  intent: {
    id: "intent",
    index: "03",
    title: "How we find people who want Zealdash right now",
    intro: "Every day, your buyers show what they need on LinkedIn. We spot it, check they fit, and start the conversation.",
    stages: { spot: "1. They show intent", check: "2. We check they fit", message: "3. We message them" },
    exampleLabel: "Example",
    post: {
      author: "A post your buyers are reading",
      text: "We automated our whole client onboarding with AI agents. Comment \u201cONBOARDING\u201d and I'll send you the workflow.",
    },
    people: [
      { role: "Owner, 20-person MSP", comment: "ONBOARDING", verdict: "Fits your ICP", fits: true },
      { role: "Marketing student", comment: "Great post!", verdict: "Not a buyer, skipped", fits: false },
      { role: "Founder, IT services firm", comment: "ONBOARDING please", verdict: "Fits your ICP", fits: true },
    ],
    message: {
      to: "To the MSP owner",
      text: "Saw you're looking for that onboarding workflow. We have a free Claude skill that lets you map that onto your CRM automatically. Can I send it?",
      note: "Written about what they just did. A person handles every reply.",
    },
    signalsTitle: "Other signals we'd watch for you",
    signals: ["AI agents for agencies and MSPs", "PSA and project tools", "Client portals and billing", "Sales to delivery handover", "Proposal automation"],
    closer: "So every outbound message goes to someone who fits your ICP and has just shown they care about the problem Zealdash solves.",
  },
  scale: {
    id: "scale",
    index: "04",
    title: "How we scale: more senders, more demos",
    intro: "Each person on your team who sends adds their own outreach on top. Same system, same quality of lead, more conversations.",
    demosLabel: "demos a month",
    lanes: [
      { senders: 1, name: "You", demos: "7 to 8", demoCount: 7.5, detail: "75 conversations, 3 deals, $30K" },
      { senders: 2, name: "You and your co-founder", demos: "15", demoCount: 15, detail: "150 conversations, 6 deals, $60K" },
      { senders: 4, name: "You, your co-founder and two of the team", demos: "30", demoCount: 30, detail: "300 conversations, 12 deals, $120K" },
    ],
    note: "You asked for 30 to 40 demos a month. That takes four to five senders, which is why your team joins from day 1. We'll agree how many to run on the 18th, before you commit to anything.",
    psLabel: "P.S.",
    ps: "This is just for the outbound campaigns. We'd also be working with everybody from your existing audience, which would bring in even more demos every single month.",
    maths:
      "Monthly estimates from outbound only, using the numbers from our call. Per sender: 500 connection requests, 50% accepted, 30% of those reply, 10% of replies book. Then a 40% close rate, which is my assumption, and $10K a deal, the low end of what you told me. This is an estimate, not a promise.",
  },
  timeline: {
    id: "timeline",
    index: "05",
    title: "Your first month, step by step",
    intro: "Day 1 is the day you and your co-founder say go. Your whole team is part of it from day 1, not only your profile.",
    chartLabel: "Outreach activity",
    chartAlt: "Outreach starts on day 1, builds during days 1 to 5, ramps up through weeks 1 to 2, and runs at full volume from week 2.",
    phases: [
      {
        when: "Day 1",
        title: "Onboarding",
        points: [
          "You, your co-founder and your team are onboarded together",
          "We agree the offer and who we're going after",
          "We start working your first leads from your existing connections",
        ],
      },
      {
        when: "Days 1 to 5",
        title: "We build",
        points: [
          "Your campaigns are set up in Traxy, and your team's profiles are added",
          "Your content system is built, ready to hand over",
          "Day 3: content starts going out on your profile",
          "We keep working your existing connections with campaigns we already know work",
        ],
      },
      {
        when: "Weeks 1 to 2",
        title: "Ramping up",
        points: ["Posting settles into 4 a week on your profile and 3 a week on each team member's", "Outbound volume climbs across your team", "We keep the messages and signals that get replies"],
      },
      {
        when: "Week 2 onwards",
        title: "Full flow",
        points: ["Fully ramped, with your whole team sending", "Content, outbound and replies all running together"],
      },
    ],
    resultLabel: "By the end of month one",
    result: "Our goal is results within the first month, from a system that's ready to hand over to your team.",
  },
  price: {
    id: "price",
    index: "06",
    title: "What it costs, and what you keep",
    setup: {
      kicker: "Month one",
      title: "The full setup, built to be handed over.",
      price: "$4,995",
      cadence: "one time",
      body: "We build both systems, run them with your team, and show you how each one works.",
    },
    systems: [
      {
        name: "Your content system",
        body: "How to automate high-quality content for you and your team, from an idea to a post that sounds like the person posting it.",
      },
      {
        name: "Your outbound system",
        body: "How to automate outbound from start to finish: Traxy, the intent signals, lead lists, campaigns, and the messages that take someone from first reply to booked demo.",
      },
    ],
    choiceLabel: "Then you choose:",
    offers: [
      {
        name: "Keep going with us",
        price: "$3,995",
        cadence: "a month",
        body: "We keep running content and outbound for you. Your GTM lead works the campaigns, handles replies and books the demos, and we pay for the software.",
      },
      {
        name: "Take it in-house",
        price: "Free",
        cadence: "team onboarding",
        body: "We onboard your whole team at no extra cost, so they can take over everything we were doing and run it without us. No questions asked.",
      },
    ],
    walkthrough: {
      kicker: "Before any of that, on our call",
      title: "I'd first like to walk you through the entire setup, for free.",
      body: "That way you can choose to implement it yourself first. If you'd rather have us build it with you, month one starts when you say go.",
    },
    roi: "One new customer at $10K covers the full setup twice over.",
    guaranteeLabel: "Money-back guarantee",
    guarantee: "If you don't like how we work, for any reason, you get the full setup fee back.",
    guaranteeNote: "It goes in the contract, with a window of two or three weeks. You pick.",
  },
  proof: {
    id: "proof",
    index: "07",
    title: "A few results we've got for clients",
    cases: [
      {
        name: "Daniel Farrell",
        company: "Te Dua Media",
        result: "Daniel landed $45K worth of contracts in his first month, then $50K worth shortly after, all from LinkedIn. His post is below.",
        photo: "/images/clients/daniel-farrell.webp",
        initials: "DF",
      },
      {
        name: "Jacob Klug",
        company: "Formerly Creme Digital",
        result: "Jacob closed $56K in a 3-week sales window, 70% of it from LinkedIn with this same flow. His post is below too.",
        photo: "/images/clients/jacob-klug.webp",
        initials: "JK",
      },
    ],
    originalLabel: "Original post",
    posts: [
      {
        id: "daniel-defense",
        author: "Daniel Farrell",
        photo: "/images/clients/daniel-farrell.webp",
        initials: "DF",
        platform: "LinkedIn",
        date: "23 Dec 2026",
        url: "https://www.linkedin.com/posts/danielxfarrell_defense-tech-has-been-uninvestable-for-activity-7541544417875357696-UyyP",
        span: 3,
        size: "md",
        image: {
          src: "/images/proposals/agassi/daniel-7541544417875357696.jpg",
          width: 1080,
          height: 1350,
          alt: "Chart of global VC funding to defense tech startups, rising sharply to nearly $40B in 2026, titled Defense tech is uninvestable.",
        },
        excerpt: {
          kind: "lines",
          lines: [
            'Defense tech has been "uninvestable" for the last 10 years.',
            "",
            'Some of the reasons people said it was "uninvestable" include:',
            "",
            "- AI giants",
            "- No easy exits",
            "- ESG funds won't touch it",
            "- Changing military landscape",
            "- Hardware is too hard / complex",
            "",
            "...",
            "",
            'And now, "it\'s a bubble"',
            "",
            "Funny thing is, global VC funding in defense tech startups is at an all-time high.",
            "",
            "...",
          ],
        },
        metrics: [
          { value: "164", label: "reactions" },
          { value: "30", label: "comments" },
        ],
      },
      {
        id: "jacob-stack",
        author: "Jacob Klug",
        photo: "/images/clients/jacob-klug.webp",
        initials: "JK",
        platform: "LinkedIn",
        date: "20 Nov 2025",
        url: "https://www.linkedin.com/posts/jacob-klug-37b254156_after-building-a-25m-ai-software-agency-activity-7397272569919451136-8u9G",
        span: 3,
        size: "md",
        image: {
          src: "/images/proposals/agassi/jacob-7397272569919451136.jpg",
          width: 800,
          height: 854,
          alt: "Jacob's notes: a handwritten list of 7 AI tools, from Lovable and Cursor to HeyGen and ElevenLabs.",
        },
        excerpt: {
          kind: "lines",
          lines: [
            "After building a $2.5M AI software agency, I\u2019ve learned that anyone who says there's a \"magic AI bullet\" is lying to you.",
            "",
            "You don\u2019t win by having that one secret tool.",
            "",
            "You have to stack the right ones and use them together.",
            "",
            "Here\u2019s the full stack I\u2019d start with:",
            "",
            "1/ Lovable",
            "",
            "This is where every product starts.",
            "",
            "...",
            "",
            "You don\u2019t need every AI tool.",
            "",
            "You only need the right stack and the skill to connect them.",
            "",
            "...",
          ],
        },
        metrics: [
          { value: "1,876", label: "reactions" },
          { value: "144", label: "comments" },
        ],
      },
    ] satisfies ProposalPost[] as ProposalPost[],
  },
  next: {
    id: "next",
    index: "08",
    title: "Next steps",
    steps: [
      "Share this with your co-founder.",
      "Pick the profiles you'd want sending: yours, your co-founder's and the team's.",
      "Bring your co-founder to the call. I'll walk you both through the entire setup for free, and you can choose to implement it yourself first.",
    ],
    when: "We're speaking on Monday 18 January, once you're back from vacation.",
    close: "I'm bullish on this, Agassi. The audience is already there.",
    signoff: "Matt",
    signature: "Matthias Laroche, Cetup",
  },
};

export type AgassiProposal = typeof agassiProposal;
