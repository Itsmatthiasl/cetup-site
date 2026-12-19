import type { Proposal } from "@/config/proposals/types";

/**
 * Luis Barcala, Ratio Fellowship. Unlisted proposal. All visible copy lives here.
 *
 * Bento source: Apify harvestapi/linkedin-profile-posts, public scrape, 16 Dec 2026.
 * Reactions are the LinkedIn reactions count. Comments are the comment count.
 * Images were downloaded into public/images/proposals/luis/. The page does not hotlink them.
 * Lines are the original post text. Long posts keep the hook, then an ellipsis line.
 * Where the scrape included an ending line, that line stays. Daniel's antimattr post is not here.
 * No Cetup MRR in the copy. No Daniel or Antimatter revenue figures.
 *
 * Posts used:
 * - Jacob Klug, 1 Oct 2025, 531 reactions, 154 comments, 1280x1069
 *   https://www.linkedin.com/posts/jacob-klug-37b254156_lovable-just-made-y-combinator-obsolete-for-activity-7379143915980992512-PkxC
 *   public/images/proposals/luis/jacob-7379143915980992512.jpg
 * - Jacob Klug, 5 Sept 2025, 387 reactions, 38 comments, 1280x1069
 *   https://www.linkedin.com/posts/jacob-klug-37b254156_shipping-50-apps-with-lovable-taught-me-activity-7369716014000816128-HUQ6
 *   public/images/proposals/luis/jacob-7369716014000816128.jpg
 * - Jacob Klug, 21 Oct 2025, 236 reactions, 138 comments, 1200x934
 *   https://www.linkedin.com/posts/jacob-klug-37b254156_upwork-is-a-30kmonth-gold-mine-of-app-opportunities-activity-7386384532683374592-rLN_
 *   public/images/proposals/luis/jacob-7386384532683374592.jpg
 * - Jacob Klug, 8 Oct 2025, 106 reactions, 9 comments, 1280x853
 *   https://www.linkedin.com/posts/jacob-klug-37b254156_sora-2-lovable-is-the-new-startup-stack-activity-7381678532235644929-VhhN
 *   public/images/proposals/luis/jacob-7381678532235644929.jpg
 * - Daniel Farrell, 14 Oct 2026, 116 reactions, 28 comments, 1200x1600
 *   https://www.linkedin.com/posts/danielxfarrell_im-20-i-went-to-10-different-schools-growing-activity-7516162168380092416-kAfj
 *   public/images/proposals/luis/daniel-7516162168380092416.jpg
 * - Daniel Farrell, 19 Oct 2026, 89 reactions, 12 comments, 1280x960
 *   https://www.linkedin.com/posts/danielxfarrell_0-years-old-born-in-manhattan-2-years-activity-7517974109872381954-Rf_T
 *   public/images/proposals/luis/daniel-7517974109872381954.jpg
 * - Daniel Farrell, 16 Oct 2026, 70 reactions, 7 comments, 1280x1672
 *   https://www.linkedin.com/posts/danielxfarrell_oh-snap-sf-is-truly-a-crazy-place-and-activity-7516886949933010944-60Ga
 *   public/images/proposals/luis/daniel-7516886949933010944.jpg
 * - Matthias Laroche, 24 Sept 2026, 187 reactions, 61 comments, 1080x1350
 *   https://www.linkedin.com/posts/matthias-laroche_oh-sh-social-media-is-a-crazy-place-activity-7508782302919884800-geLV
 *   public/images/proposals/luis/matt-7508782302919884800.jpg
 * - Matthias Laroche, 7 Dec 2026, 73 reactions, 13 comments, 664x1182
 *   https://www.linkedin.com/posts/matthias-laroche_in-2021-i-met-my-now-girlfriend-of-5-years-activity-7535619465166651392-4ZDP
 *   public/images/proposals/luis/matt-7535619465166651392.jpg
 * - Matthias Laroche, 3 Nov 2026, 58 reactions, 34 comments, 1200x1660
 *   https://www.linkedin.com/posts/matthias-laroche_youre-just-good-at-dms-my-talent-activity-7523292909425704960-RDEe
 *   public/images/proposals/luis/matt-7523292909425704960.jpg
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
    loomId: "574480d6dad6474ca9eb2c256e39e408",
    title: "Custom LinkedIn Content and Pipeline Proposal",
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
    intro: "Posts we've written for clients, and some of mine. Real posts, real numbers.",
    originalLabel: "Original post",
    posts: [
      {
        id: "jacob-yc",
        author: "Jacob Klug",
        photo: "/images/clients/jacob-klug.webp",
        initials: "JK",
        platform: "LinkedIn",
        date: "1 Oct 2025",
        url: "https://www.linkedin.com/posts/jacob-klug-37b254156_lovable-just-made-y-combinator-obsolete-for-activity-7379143915980992512-PkxC",
        span: 4,
        size: "md",
        image: {
          src: "/images/proposals/luis/jacob-7379143915980992512.jpg",
          width: 1280,
          height: 1069,
          alt: "Title card with the Y Combinator mark and the line Never apply to Y Combinator again.",
        },
        excerpt: {
          kind: "lines",
          lines: [
            "Lovable just made Y Combinator obsolete for 99% of founders.",
            "",
            "Because it gives founders what YC can\u2019t:",
            "",
            "Validation at scale.",
            "",
            "YC gives you $500K for 7% equity.",
            "",
            "It only gives the funds for one bet.",
            "",
            "Lovable lets you test 10 for less than 0.1% of the cost.",
            "",
            "Without equity dilution or relocation.",
            "",
            "The old playbook:",
            "",
            "\u2192 Apply to YC",
            "\u2192 Wait for acceptance",
            "\u2192 Move to SF",
            "\u2192 Give up 7%",
            "\u2192 Hope your idea works",
            "",
            "The new playbook is simpler:",
            "",
            "\u2192 Describe your idea to Lovable",
            "\u2192 Ship MVP by Friday",
            "\u2192 Get real user feedback",
            "\u2192 Kill it or scale it",
            "\u2192 Repeat 10x faster",
            "",
            "...",
          ],
        },
        metrics: [
          { value: "531", label: "reactions" },
          { value: "154", label: "comments" },
        ],
      },
      {
        id: "daniel-im-20",
        author: "Daniel Farrell",
        photo: "/images/clients/daniel-farrell.webp",
        initials: "DF",
        platform: "LinkedIn",
        date: "14 Oct 2026",
        url: "https://www.linkedin.com/posts/danielxfarrell_im-20-i-went-to-10-different-schools-growing-activity-7516162168380092416-kAfj",
        span: 2,
        size: "sm",
        image: {
          src: "/images/proposals/luis/daniel-7516162168380092416.jpg",
          width: 1200,
          height: 1600,
          alt: "Daniel Farrell smiling in the back of a car, holding a camera.",
        },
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
        id: "matt-followers",
        author: "Matthias Laroche",
        photo: "/images/matthias.jpg",
        initials: "ML",
        platform: "LinkedIn",
        date: "24 Sept 2026",
        url: "https://www.linkedin.com/posts/matthias-laroche_oh-sh-social-media-is-a-crazy-place-activity-7508782302919884800-geLV",
        span: 3,
        size: "md",
        image: {
          src: "/images/proposals/luis/matt-7508782302919884800.jpg",
          width: 1080,
          height: 1350,
          alt: "Matthias Laroche seated by a canal, with screenshots of his LinkedIn profile above him.",
        },
        excerpt: {
          kind: "lines",
          lines: [
            "oh sh**, social media is a crazy place.",
            "",
            "we just crossed 1.5K followers on LinkedIn.",
            "",
            "2 months ago, my profile here was completely dead.",
            "",
            "...",
            "",
            "Happy stacking.",
          ],
        },
        metrics: [
          { value: "187", label: "reactions" },
          { value: "61", label: "comments" },
        ],
      },
      {
        id: "jacob-strava",
        author: "Jacob Klug",
        photo: "/images/clients/jacob-klug.webp",
        initials: "JK",
        platform: "LinkedIn",
        date: "5 Sept 2025",
        url: "https://www.linkedin.com/posts/jacob-klug-37b254156_shipping-50-apps-with-lovable-taught-me-activity-7369716014000816128-HUQ6",
        span: 3,
        size: "md",
        image: {
          src: "/images/proposals/luis/jacob-7369716014000816128.jpg",
          width: 1280,
          height: 1069,
          alt: "Title card from Jacob Klug's post about shipping apps with Lovable.",
        },
        excerpt: {
          kind: "lines",
          lines: [
            "Shipping 50+ apps with Lovable taught me one thing.",
            "",
            "20% functionality is all you need to launch.",
            "",
            "Look at Strava's first iteration:",
            "",
            "Just GPS tracking for runs.",
            "",
            "- No social features.",
            "- No segments.",
            "- No kudos.",
            "- No leaderboards.",
            "- No training plans.",
            "",
            "All it offered:",
            "",
            "Start run \u2192 Stop run \u2192 See distance.",
            "",
            "...",
            "",
            "Ship the broken version.",
            "",
            "Fix it with their money, not your time.",
          ],
        },
        metrics: [
          { value: "387", label: "reactions" },
          { value: "38", label: "comments" },
        ],
      },
      {
        id: "matt-single",
        author: "Matthias Laroche",
        photo: "/images/matthias.jpg",
        initials: "ML",
        platform: "LinkedIn",
        date: "7 Dec 2026",
        url: "https://www.linkedin.com/posts/matthias-laroche_in-2021-i-met-my-now-girlfriend-of-5-years-activity-7535619465166651392-4ZDP",
        span: 3,
        size: "md",
        image: {
          src: "/images/proposals/luis/matt-7535619465166651392.jpg",
          width: 664,
          height: 1182,
          alt: "Photo from Matthias Laroche's LinkedIn post.",
        },
        excerpt: {
          kind: "lines",
          lines: [
            'in 2021, I met my now girlfriend of 5+ years Samantha and since then my life has never been the same. Here\'s 3 reasons why you should NEVER listen to the grifters who say "you need to stay single" to succeed:',
            "",
            "\u2192 My reasons to work are pure. When I was single, my entire purpose in business was to make money and prove people wrong. Working was my way of coping with all the anger I held in myself. Now, I work to set the foundations for our future family and the energy that comes with that vision pretty much infinite.",
            "",
            '\u2192 She takes the "darkness" away. Before I got in a relationship every day at work felt like running on a hamster wheel to try and fill the void that I had in me from my past in alcohol abuse. But now, no matter what happens, I have a loving relationship to come back to every day and work is actually fun.',
            "",
            '\u2192 My version of "success" has changed entirely. Before, success to me was not needing to worry about money, to be able to live lavishly and buy whatever I wanted. That is still very much the goal today, but it\'s no longer the priority. The priority is the relationship and providing for it.',
            "",
            "...",
          ],
        },
        metrics: [
          { value: "73", label: "reactions" },
          { value: "13", label: "comments" },
        ],
      },
      {
        id: "daniel-timeline",
        author: "Daniel Farrell",
        photo: "/images/clients/daniel-farrell.webp",
        initials: "DF",
        platform: "LinkedIn",
        date: "19 Oct 2026",
        url: "https://www.linkedin.com/posts/danielxfarrell_0-years-old-born-in-manhattan-2-years-activity-7517974109872381954-Rf_T",
        span: 3,
        size: "sm",
        image: {
          src: "/images/proposals/luis/daniel-7517974109872381954.jpg",
          width: 1280,
          height: 960,
          alt: "Photo from Daniel Farrell's LinkedIn post.",
        },
        excerpt: {
          kind: "lines",
          lines: [
            "- 0 years old: Born in Manhattan.",
            "",
            "- 2 years old: Realised I was meant to win an oscar.",
            "",
            "- Growing up: 10+ schools, always the new kid, dyslexic, and making terrible movies in iMovie on a $150 iPad from Toys R Us.",
            "",
            "- 13 years old: Put all my savings into a shipment of pet toys from Alibaba, taught myself Photoshop and Meta ads, and biked every order to USPS bc i was trying to make an ecom store hahahaha",
            "",
            "- 15 years old: Sat in coffee shops with a camera trying to find anyone who'd let me film them.",
            "",
            "- 16 years old: Started Te Dua before I'd even finished high school.",
            "",
            "- 17 years old: Filmed for Tim Draper in my senior year, then ran a 300-person hackathon on my graduation day without anyone knowing I was still in school.",
            "",
            "- 18 years old: Moved to New York for Parsons, where it felt like you needed to be 40 with an Ivy League degree to get in the room. not fun",
            "",
            "- 19 years old: Two months in Hawaii with my grandma figuring out what was next because i was confused",
            "",
            "- 20 years old: All in on Te Dua with crews in SF and LA, 25 launch films for companies in a single YC batch, and jumped out of a plane at 13,000 feet with two founders for a 6 second hook.",
            "",
            "Nobody remembers the years you spent figuring it out and they definitely don't care about how old you are.",
            "",
            "...",
          ],
        },
        metrics: [
          { value: "89", label: "reactions" },
          { value: "12", label: "comments" },
        ],
      },
      {
        id: "jacob-upwork",
        author: "Jacob Klug",
        photo: "/images/clients/jacob-klug.webp",
        initials: "JK",
        platform: "LinkedIn",
        date: "21 Oct 2025",
        url: "https://www.linkedin.com/posts/jacob-klug-37b254156_upwork-is-a-30kmonth-gold-mine-of-app-opportunities-activity-7386384532683374592-rLN_",
        span: 3,
        size: "md",
        image: {
          src: "/images/proposals/luis/jacob-7386384532683374592.jpg",
          width: 1200,
          height: 934,
          alt: "Title card from Jacob Klug's post about finding app ideas on Upwork.",
        },
        excerpt: {
          kind: "lines",
          lines: [
            "Upwork is a $30k/month gold mine of app opportunities.",
            "",
            "Here\u2019s how to mine them:",
            "",
            "Every job post is a pre-validated product with a confirmed buyer.",
            "",
            "Think about what's happening there.",
            "",
            "Business owners are so desperate for solutions.",
            "",
            "They're willing to pay strangers to build custom tools.",
            "",
            "They've already decided to spend money.",
            "",
            "And they've already allocated budget.",
            "",
            "But just haven't found the right solution yet.",
            "",
            "...",
          ],
        },
        metrics: [
          { value: "236", label: "reactions" },
          { value: "138", label: "comments" },
        ],
      },
      {
        id: "matt-dms",
        author: "Matthias Laroche",
        photo: "/images/matthias.jpg",
        initials: "ML",
        platform: "LinkedIn",
        date: "3 Nov 2026",
        url: "https://www.linkedin.com/posts/matthias-laroche_youre-just-good-at-dms-my-talent-activity-7523292909425704960-RDEe",
        span: 3,
        size: "md",
        image: {
          src: "/images/proposals/luis/matt-7523292909425704960.jpg",
          width: 1200,
          height: 1660,
          alt: "Photo from Matthias Laroche's LinkedIn post.",
        },
        excerpt: {
          kind: "lines",
          lines: [
            '"you\'re just good at DMs"',
            "",
            "my talent:",
            "",
            "\u2192 10K+ DMs sent, and most of them went nowhere",
            "\u2192 panic attacks before every single sales call back in 2021",
            '\u2192 Fiverr blog posts for $15 at 21, after googling "how do I make money"',
            "\u2192 a July with ZERO new business, surviving off old payment plans",
            "\u2192 500+ calls booked, one awkward conversation at a time",
            "",
            "not to get deep, but I don't have any talent.",
            "",
            "I was just desperate enough to chew glass for 3 years and never quit.",
            "",
            "Happy stacking.",
          ],
        },
        metrics: [
          { value: "58", label: "reactions" },
          { value: "34", label: "comments" },
        ],
      },
      {
        id: "daniel-sf",
        author: "Daniel Farrell",
        photo: "/images/clients/daniel-farrell.webp",
        initials: "DF",
        platform: "LinkedIn",
        date: "16 Oct 2026",
        url: "https://www.linkedin.com/posts/danielxfarrell_oh-snap-sf-is-truly-a-crazy-place-and-activity-7516886949933010944-60Ga",
        span: 3,
        size: "md",
        image: {
          src: "/images/proposals/luis/daniel-7516886949933010944.jpg",
          width: 1280,
          height: 1672,
          alt: "Photo from Daniel Farrell's LinkedIn post.",
        },
        excerpt: {
          kind: "lines",
          lines: [
            "Oh snap, SF is truly a crazy place.",
            "",
            "and I don't think I'll ever fully get used to it.",
            "",
            "It's been a few months since I went all in on Te Dua",
            "",
            "We've been knee deep in launch videos ever since (25 of them for companies in a single YC batch, which still doesn't feel real haha).",
            "",
            "If you'd told me that a year ago, I wouldn't have believed you.",
            "",
            "I'd just got back from the Dominican Republic with a handful of half-started projects and no real idea which one to bet on.",
            "",
            "So I did the only thing that made sense then.",
            "Go back to the Big Island where I grew up... MONK MODE!",
            "",
            "It was not until I got a message from a friend who begged me to move back to SF and make some epic startup content.",
            "",
            "Long shot, but I packed my stuff and made the move. Bye bye NYC",
            "",
            "...",
          ],
        },
        metrics: [
          { value: "70", label: "reactions" },
          { value: "7", label: "comments" },
        ],
      },
      {
        id: "jacob-sora",
        author: "Jacob Klug",
        photo: "/images/clients/jacob-klug.webp",
        initials: "JK",
        platform: "LinkedIn",
        date: "8 Oct 2025",
        url: "https://www.linkedin.com/posts/jacob-klug-37b254156_sora-2-lovable-is-the-new-startup-stack-activity-7381678532235644929-VhhN",
        span: 3,
        size: "md",
        image: {
          src: "/images/proposals/luis/jacob-7381678532235644929.jpg",
          width: 1280,
          height: 853,
          alt: "Title card from Jacob Klug's post about Sora 2 and Lovable.",
        },
        excerpt: {
          kind: "lines",
          lines: [
            "Sora 2 + Lovable is the new startup stack.",
            "",
            "Here's what nobody's talking about.",
            "",
            "The old launch strategy:",
            "",
            "\u2192 Hire a $10K/month video agency",
            "\u2192 Wait 6 weeks for launch video",
            "\u2192 Pay $5K more for social cuts",
            "\u2192 Get 3 videos that look like everyone else's",
            "",
            "The Sora 2 reality:",
            "",
            "\u2192 Generate 100 launch video variations",
            "\u2192 Test all angles in 48 hours",
            "\u2192 Find what converts",
            "\u2192 Ship organic content daily",
            "",
            "Total cost: The price of lunch.",
            "",
            "...",
          ],
        },
        metrics: [
          { value: "106", label: "reactions" },
          { value: "9", label: "comments" },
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
