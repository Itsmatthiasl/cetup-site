/**
 * Partner media kit. Edit this file to update numbers and copy.
 * Then run `npm run pdf` and commit public/matt-laroche-media-kit.pdf.
 *
 * asOf is the ISO date of the newest figure. asOfLabel is the sentence form
 * used in the footnote. Each platform carries its own date range.
 *
 * Omitted on purpose, and not rendered: an X analytics screenshot, and slots
 * that are still TBC. Do not add commenter names.
 *
 * proof.results is the proof stat cards. proof.posts is the quieter top-posts list.
 * Replace proof.posts when the posts change. Do not add testimonial placeholders.
 */

export type PartnerStat = {
  label: string;
  value: string;
  /** Set when this figure uses a shorter window than the card range. */
  window?: string;
};

export type AudienceShare = {
  label: string;
  percent: number;
};

export type AudienceGroup = {
  title: string;
  highlight?: string;
  rows: AudienceShare[];
};

export type PartnerEngagement = {
  rate: string;
  label: string;
  context: string;
};

export type PartnerPlatform = {
  name: string;
  range: string;
  stats: PartnerStat[];
  note?: string;
  engagement: PartnerEngagement;
};

export type ProofPost = {
  platform: "LinkedIn" | "X";
  title: string;
  date: string;
  href: string;
  stats: PartnerStat[];
};

export type ProofResult = {
  value: string;
  who?: string;
  detail: string;
};

export type PartnerOffer = {
  name: string;
  price: string;
  cadence?: string;
  detail?: string;
};

export type PartnersKit = {
  asOf: string;
  asOfLabel: string;
  meta: { title: string; description: string };
  bookingUrl: string;
  email: string;
  pdfHref: string;
  headerCta: string;
  hero: {
    kicker: string;
    name: string;
    positioning: string;
    primaryCta: string;
    download: string;
  };
  who: { title: string; body: string };
  audience: {
    title: string;
    body: string;
    support: string;
    linkedin: {
      label: string;
      source: string;
      groups: AudienceGroup[];
    };
  };
  reach: { title: string; platforms: PartnerPlatform[] };
  proof: { title: string; results: ProofResult[]; postsTitle: string; posts: ProofPost[] };
  formats: {
    title: string;
    offers: PartnerOffer[];
    terms: string;
    includesTitle: string;
    includes: string[];
  };
  fit: { title: string; body: string };
  cta: { title: string; detail: string; button: string };
  footnote: string;
};

const asOfLabel = "13 Dec 2026";

export const partners: PartnersKit = {
  asOf: "2026-12-13",
  asOfLabel,
  meta: {
    title: "Partner with Matt · Cetup",
    description:
      "Sponsor Matt Laroche on X and LinkedIn. Reach, engagement, proof and rates for brands selling to B2B founders, GTM leads and fractional execs.",
  },
  bookingUrl: "https://calendly.com/matthias-consult/brand-partnerships-with-matt",
  email: "matthias@cetup.io",
  pdfHref: "/matt-laroche-media-kit.pdf",
  headerCta: "Book a slot",
  hero: {
    kicker: "Partner with Matt",
    name: "Matt Laroche",
    positioning: "Writes on X and LinkedIn about outbound, GTM and founder-led growth.",
    primaryCta: "Book a slot",
    download: "Download PDF",
  },
  who: {
    title: "Who Matt is",
    body: "Founder and CEO of Cetup, a client-acquisition consultancy for B2B companies. Writes on X and LinkedIn about outbound, GTM and founder-led growth, and is building his presence in Asia.",
  },
  audience: {
    title: "Audience",
    body: "Seed to Series A B2B founders, GTM leads and fractional execs.",
    support: "Cetup has worked with about 40 B2B founders.",
    linkedin: {
      label: "LinkedIn followers",
      source: "LinkedIn export, 16 Nov to 13 Dec 2026",
      groups: [
        {
          title: "Job titles",
          highlight: "29% founders or CEOs",
          rows: [
            { label: "Founder", percent: 19 },
            { label: "Co-Founder", percent: 7 },
            { label: "CEO", percent: 3 },
          ],
        },
        {
          title: "Seniority",
          rows: [
            { label: "Owner", percent: 20 },
            { label: "CXO", percent: 10 },
            { label: "Director", percent: 5 },
            { label: "VP", percent: 2 },
            { label: "Partner", percent: 2 },
          ],
        },
        {
          title: "Company size",
          rows: [
            { label: "2-10 employees", percent: 31 },
            { label: "11-50", percent: 16 },
            { label: "51-200", percent: 9 },
          ],
        },
        {
          title: "Industries",
          rows: [
            { label: "Marketing Services", percent: 14 },
            { label: "Technology/Internet", percent: 9 },
            { label: "IT Services", percent: 7 },
            { label: "Software Development", percent: 7 },
            { label: "Business Consulting", percent: 6 },
          ],
        },
        {
          title: "Top locations",
          rows: [
            { label: "London", percent: 13 },
            { label: "San Francisco Bay Area", percent: 4 },
            { label: "NYC", percent: 2 },
            { label: "Paris", percent: 2 },
          ],
        },
      ],
    },
  },
  reach: {
    title: "Reach and engagement",
    platforms: [
      {
        name: "LinkedIn",
        range: "16 Nov to 13 Dec 2026",
        engagement: {
          rate: "2.8%",
          label: "Engagement rate over 30 days",
          context: "Against a 2.4% 90-day benchmark.",
        },
        stats: [
          { label: "Followers", value: "3,498", window: "to 12 Dec" },
          // 47,097 impressions and 20,850 members reached, shown rounded.
          { label: "Impressions", value: "47.1K" },
          { label: "Members reached", value: "20.9K" },
          { label: "Profile views", value: "665", window: "to 12 Dec" },
        ],
      },
      {
        name: "X",
        range: "12 Nov to 12 Dec 2026",
        engagement: {
          rate: "1.2%",
          label: "Engagement rate over 30 days",
          context: "Likes, reposts, replies and quotes over impressions.",
        },
        stats: [
          { label: "Followers", value: "500" },
          { label: "Impressions", value: "Up to 147K" },
        ],
        note: "Up to 147K impressions in 30 days. A single post reached 83K. About 64K without it.",
      },
    ],
  },
  proof: {
    title: "Proof: the audience acts on his advice",
    results: [
      { value: "$860K+", detail: "combined client results across about 40 clients" },
      { value: "$1M", detail: "tracked revenue from his consulting before Cetup" },
      {
        value: "$56K",
        who: "Jacob Klug (Creme Digital)",
        detail: "in 2 weeks from an AI cohort launch",
      },
      { value: "$80K", who: "Benny Delemos", detail: "deal value in under 2 days" },
      {
        value: "100+",
        detail: "BD and sales reps hired since 2023, churn cut from about 80% to under 30%",
      },
      { value: "1,000+", detail: "meetings booked via LinkedIn" },
    ],
    postsTitle: "Top posts",
    posts: [
      {
        platform: "LinkedIn",
        title: "Hiring a marketing intern",
        date: "25 Nov",
        href: "https://www.linkedin.com/feed/update/urn:li:share:7531401771982835713",
        stats: [
          { label: "Impressions", value: "13.6K" },
          { label: "Reactions", value: "132" },
          { label: "Comments", value: "45" },
        ],
      },
      {
        platform: "LinkedIn",
        title: "I'm a 27 year old founder",
        date: "1 Dec",
        href: "https://www.linkedin.com/feed/update/urn:li:share:7533446811458506752",
        stats: [
          { label: "Impressions", value: "4.0K" },
          { label: "Reactions", value: "66" },
          { label: "Comments", value: "29" },
        ],
      },
      {
        platform: "LinkedIn",
        title: "I booked 1000+ meetings through LinkedIn",
        date: "18 Nov",
        href: "https://www.linkedin.com/feed/update/urn:li:share:7528709850139348993",
        stats: [
          { label: "Impressions", value: "3.9K" },
          { label: "Reactions", value: "36" },
          { label: "Comments", value: "26" },
        ],
      },
      {
        platform: "X",
        title: "Someone's entire reputation wiped in a single post",
        date: "10 Dec",
        href: "https://x.com/matthiaslaroche/status/2131102464740880892",
        stats: [
          { label: "Impressions", value: "83.5K" },
          { label: "Likes", value: "128" },
          { label: "Bookmarks", value: "58" },
        ],
      },
      {
        platform: "X",
        title: "Clipping campaigns",
        date: "2 Dec",
        href: "https://x.com/matthiaslaroche/status/2128127920904552756",
        stats: [
          { label: "Impressions", value: "9.0K" },
          { label: "Likes", value: "245" },
          { label: "Bookmarks", value: "70" },
        ],
      },
      {
        platform: "X",
        title: "My goal on X is 10,000 real connections",
        date: "9 Nov",
        href: "https://x.com/matthiaslaroche/status/2119712849035694266",
        stats: [
          { label: "Impressions", value: "4.6K" },
          { label: "Likes", value: "98" },
          { label: "Replies", value: "130" },
        ],
      },
    ],
  },
  formats: {
    title: "Formats and rates",
    offers: [
      { name: "Sponsored X post", price: "$200" },
      { name: "Sponsored LinkedIn post", price: "$750" },
      {
        name: "Bundle",
        price: "$3,000",
        cadence: "/ month",
        detail: "2 posts a week across X and LinkedIn plus a few mentions",
      },
    ],
    terms: "Single posts or 3-month bundles. No affiliate-only deals.",
    includesTitle: "Every sponsored post includes",
    includes: [
      "Written by Matt in his own voice around real use of the product",
      "Brand review before publishing",
      "Paid partnership label",
      "Link in the post or first reply",
    ],
  },
  fit: {
    title: "Fit",
    body: "Tech, AI and GTM brands selling to B2B founders, GTM leads and fractional execs: sales and outbound tools, data, AI agents and AI tools, and other B2B tech.",
  },
  cta: {
    title: "Book a slot",
    detail: "20-min call",
    button: "Book a slot",
  },
  footnote: `Data as of ${asOfLabel}. LinkedIn: native analytics via Kleo. Followers and profile views to 12 Dec 2026. X: public post metrics via the X API, not the full X Analytics dashboard. Client results as reported by Cetup.`,
};
