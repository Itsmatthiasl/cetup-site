import type { Proposal } from "@/config/proposals/types";

/**
 * Luis Barcala, Ratio Fellowship. Unlisted proposal. All visible copy lives here.
 *
 * Metrics and posts are only those in the 16 Dec 2026 proof notes.
 * Excerpts are the real posts, cut short where the post is long.
 * Daniel's "I'm 20" post is shown in full. His bloodline post is not here.
 * Jacob's cards are his September and October 2025 posts, which we wrote.
 * No MRR. No Daniel or Antimatter revenue or fundraising figures.
 *
 * Luis-specific: hero, video, what I understood, why I like this,
 * his copywriting price, the bento order, and the follow-up time.
 * The price ladder, included list, pipeline offers, proof stats,
 * and section order are the reusable offer.
 */

export const luisProposal = {
  meta: {
    title: "Proposal for Luis Barcala, Ratio Fellowship",
    description: "What I heard, how we'd start, and what it costs.",
    path: "/proposal/luis",
  },
  hero: {
    kicker: "For Luis Barcala, Ratio Fellowship",
    title: "Hey Luis, thank you for the call.",
    sub: "I wanted to prep this custom proposal for you. What I heard, how we'd start, and what it costs. Short read.",
    jumps: [
      { href: "#understood", label: "What I heard" },
      { href: "#start", label: "How we'd start" },
      { href: "#copywriting", label: "What it costs" },
    ],
  },
  video: {
    label: "Video",
    caption: "A quick walkthrough from me.",
  },
  understood: {
    id: "understood",
    index: "01",
    title: "What I understood",
    points: [
      {
        title: "You want pipeline and brand.",
        body: "LinkedIn should bring in pipeline and build a long-term asset, so Ratio doesn't depend on ads alone. A brand built around the company and the team, not only you.",
      },
      {
        title: "You have loads of good ideas to condense and draw.",
        ideas: [
          {
            lead: "No marketing.",
            text: "Successful startups don't win on platforms and algorithms. They win on who they are in the market, their offer and their positioning.",
          },
          {
            lead: "Micromonopolies.",
            text: 'Turning market insights, Peter Thiel\'s "secrets", into a position with no real competition.',
          },
          {
            text: "The stories of startups that became micromonopolies through their messaging, advertising and identity.",
          },
          {
            text: "Nobody wins because they launched their ads on a Monday instead of a Tuesday.",
          },
          {
            text: "Clear diagrams of how you work, in your own brand colours.",
          },
        ],
      },
      {
        title: "You want to be the slightly contrarian voice on LinkedIn.",
        body: "Against the grain, not rage bait. Your takes already land with founders.",
      },
    ],
    closer:
      "To get started, you want a taster first: see how we work, and get a real grasp of the content and brand-building process before you commit.",
  },
  why: {
    id: "why",
    index: "02",
    title: "Why I like this",
    paragraphs: [
      "This is exactly what we look for in a client. The more hands-on you are, the better we can curate content and messaging that lands with your audience.",
      "You said you want control over what goes out at the start. Good. That's how the best content gets made.",
    ],
  },
  start: {
    id: "start",
    index: "03",
    title: "How we start",
    steps: [
      {
        kicker: "Step 1",
        title: "One week of content, free.",
        body: "A short interview, then we write 4 posts for you. You see how we write, how we work and how it performs. No cost, no commitment.",
      },
      {
        kicker: "Step 2",
        title: "Your copywriting package.",
        body: "When it checks out, we go monthly at the volume that suits you.",
      },
      {
        kicker: "On me",
        title: "Go-to-market time on my calendar.",
        body: "I walk you through the tooling and exactly how we set things up, so your first posts start building pipeline. No need to wait for, or pay for, a full go-to-market package.",
        highlighted: true,
      },
    ],
  },
  copywriting: {
    id: "copywriting",
    index: "04",
    title: "Copywriting",
    volumeLabel: "Posts a week",
    priceLabel: "Per month",
    listNote: "List price is $4,000 a month for 4 to 5 posts a week.",
    rows: [
      { postsPerWeek: 4, listPrice: "$4,000", monthly: "$3,000", featured: true },
      { postsPerWeek: 3, monthly: "$2,250" },
      { postsPerWeek: 2, monthly: "$1,500" },
    ],
    includesLabel: "Every volume includes:",
    includes: [
      "A dedicated content strategist",
      "All the tech handled in-house, tools paid by us",
      "Your knowledge base built by us: your stories, takes and frameworks",
      "Visuals and diagrams in your brand colours where a format needs them",
      "Review of the first weeks, so you keep control of what goes out",
      "Go-to-market time with me, as above",
    ],
    yourPartLabel: "Your part",
    yourPart: "45 minutes with us every two weeks. Weekly is even better.",
    close: "Four a week is where I'd start. It's the fastest way to find your voice and what lands.",
  },
  pipeline: {
    id: "pipeline",
    index: "05",
    title: "When you want more pipeline",
    offers: [
      {
        name: "Outbound",
        price: "$5,000",
        cadence: "a month",
        body: "A GTM lead runs outbound for you and books calls with everyone who comes in from the campaigns, straight to your closers. Your existing audience is not included.",
      },
      {
        name: "Full go-to-market",
        price: "$6,000",
        cadence: "a month",
        body: "Outbound, campaigns to your existing audience and connections, and your copywriting package. Everything in one.",
      },
    ],
    note: "On both, we pay for the whole tool stack, so there's no admin on your side. We hire, manage and ramp the GTM lead you get.",
  },
  proof: {
    id: "proof",
    index: "06",
    title: "Proof",
    stats: [
      { value: "$860K+", label: "in results across about 40 clients" },
      { value: "1,000+", label: "meetings booked" },
      { value: "100+", label: "reps hired" },
    ],
    cases: [
      {
        name: "Jacob Klug",
        company: "Creme Digital",
        result: "$56K generated in 2 weeks for their cohort offer.",
        photo: "/images/clients/jacob-klug.webp",
        initials: "JK",
      },
      {
        name: "Benny Delemos",
        company: "Contentpreneurs",
        result: "$80K in deal value booked in less than 2 days.",
        photo: "/images/clients/benny-delemos.webp",
        initials: "BD",
      },
    ],
  },
  writing: {
    id: "writing",
    index: "07",
    title: "How we write",
    intro:
      "A few posts we've written that worked, and some of mine. Have a look at how they read. Short lines, one sharp idea, a real story behind it.",
    originalLabel: "Original post",
    posts: [
      {
        id: "jacob-chatgpt",
        author: "Jacob Klug",
        photo: "/images/clients/jacob-klug.webp",
        initials: "JK",
        platform: "X",
        date: "24 Oct 2025",
        url: "https://x.com/Jacobsklug/status/1981821001320337684",
        span: 4,
        size: "xl",
        excerpt: { kind: "lines", lines: ["ChatGPT biggest issue is it's too agreeable."] },
        metrics: [
          { value: "15,270", label: "likes" },
          { value: "1,301,876", label: "impressions" },
          { value: "1,002", label: "replies" },
          { value: "1,615", label: "reposts" },
        ],
      },
      {
        id: "daniel-im-20",
        author: "Daniel Farrell",
        photo: "/images/clients/daniel-farrell.webp",
        initials: "DF",
        platform: "LinkedIn",
        date: "14 Oct 2026",
        url: "https://www.linkedin.com/posts/danielxfarrell_im-20-i-went-to-10-different-schools-growing-share-7516162167516323843-TQD6",
        span: 2,
        size: "sm",
        excerpt: {
          kind: "lines",
          lines: [
            "I'm 20",
            "I went to 10 different schools growing up",
            "I'm dyslexic",
            "I started filming on a $150 iPad",
            "I started Te Dua at 16",
            "I now make launch films for startup founders",
            "I've made 25 of them for companies in a single YC batch",
            "I'm not more talented than you",
            "I have the same 24 hours in my day as you",
            "I know people from my old schools see this",
            "I still find my own posts cringe sometimes",
            "I still doubt myself a lot of the time",
            "I show up anyway with a camera",
            "Every single week.",
            "",
            "If I can do it.",
            "You can do it too.",
            "",
            "Happy stacking.",
          ],
        },
        metrics: [
          { value: "116", label: "reactions" },
          { value: "28", label: "comments" },
        ],
      },
      {
        id: "matt-single",
        author: "Matthias Laroche",
        photo: "/images/matthias.jpg",
        initials: "ML",
        platform: "LinkedIn",
        date: "29 Sep 2026",
        url: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7510684964879863808",
        span: 2,
        size: "lg",
        excerpt: {
          kind: "lines",
          lines: [
            '"If you want to be rich, you need to stay single"',
            "",
            "Is the biggest bs I've ever heard.",
          ],
        },
        metrics: [
          { value: "44", label: "reactions" },
          { value: "6", label: "comments" },
          { value: "6,445", label: "impressions" },
        ],
      },
      {
        id: "jacob-sora",
        author: "Jacob Klug",
        photo: "/images/clients/jacob-klug.webp",
        initials: "JK",
        platform: "X",
        date: "8 Oct 2025",
        url: "https://x.com/Jacobsklug/status/1975912839748751370",
        span: 4,
        size: "md",
        excerpt: {
          kind: "contrast",
          intro: ["Sora 2 + Lovable is the new startup stack.", "Here's what nobody's talking about."],
          columns: [
            {
              title: "The old launch strategy",
              tone: "muted",
              lines: [
                "Hire a $10K/month video agency",
                "Wait 6 weeks for launch video",
                "Pay $5K more for social cuts",
                "Get 3 videos that look like everyone else's",
              ],
            },
            {
              title: "The Sora 2 reality",
              tone: "accent",
              lines: [
                "Generate 100 launch video variations",
                "Test all angles in 48 hours",
                "Find what converts",
                "Ship organic content daily",
              ],
            },
          ],
          outro: ["Total cost: The price of lunch."],
        },
        metrics: [
          { value: "355", label: "likes" },
          { value: "37,074", label: "impressions" },
          { value: "463", label: "bookmarks" },
        ],
      },
      {
        id: "matt-dms",
        author: "Matthias Laroche",
        photo: "/images/matthias.jpg",
        initials: "ML",
        platform: "LinkedIn",
        date: "3 Nov 2026",
        url: "https://www.linkedin.com/feed/update/urn:li:share:7523292908301647872",
        span: 3,
        size: "md",
        excerpt: {
          kind: "lines",
          lines: [
            '"you\'re just good at DMs"',
            "",
            "my talent:",
            "",
            "10K+ DMs sent, and most of them went nowhere",
            "panic attacks before every single sales call back in 2021",
            'Fiverr blog posts for $15 at 21, after googling "how do I make money"',
            "a July with ZERO new business, surviving off old payment plans",
            "500+ calls booked, one awkward conversation at a time",
            "",
            "not to get deep, but I don't have any talent.",
            "",
            "I was just desperate enough to chew glass for 3 years and never quit.",
          ],
        },
        metrics: [
          { value: "58", label: "reactions" },
          { value: "34", label: "comments" },
          { value: "1,683", label: "impressions" },
        ],
      },
      {
        id: "matt-followers",
        author: "Matthias Laroche",
        photo: "/images/matthias.jpg",
        initials: "ML",
        platform: "LinkedIn",
        date: "24 Sep 2026",
        url: "https://www.linkedin.com/feed/update/urn:li:share:7508782299728031744",
        span: 3,
        size: "lg",
        excerpt: {
          kind: "lines",
          lines: [
            "oh sh**, social media is a crazy place.",
            "",
            "we just crossed 1.5K followers on LinkedIn.",
            "",
            "2 months ago, my profile here was completely dead.",
          ],
        },
        metrics: [
          { value: "191", label: "reactions" },
          { value: "57", label: "comments" },
          { value: "17,335", label: "impressions" },
        ],
      },
    ],
  },
  next: {
    id: "next",
    index: "08",
    title: "Next steps",
    steps: [
      "Watch the video and skim this.",
      "Say yes to the free week.",
      "Short interview, then your first posts are ready to review.",
    ],
    when: "We're booked for Tuesday 22 December at 16:00 Zurich time to go through it together.",
    close: "I'm bullish on this, Luis. Your ideas are exactly the kind that do well on LinkedIn.",
    signoff: "Matt",
    signature: "Matthias Laroche, Cetup",
  },
} satisfies Proposal;
