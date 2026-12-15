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
 * proof.posts is the top-posts list. Replace that array when the posts change.
 * Do not add testimonial placeholders or commenter names.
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
  profiles: { label: string; href: string }[];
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
  proof: { postsTitle: string; posts: ProofPost[] };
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
  profiles: [
    { label: "X @matthiaslaroche", href: "https://x.com/matthiaslaroche" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/matthias-laroche/" },
    { label: "YouTube", href: "https://www.youtube.com/@Matthias_Laroche" },
  ],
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
    postsTitle: "Top posts",
    posts: [
      {
        platform: "LinkedIn",
        title: "oh sh**, social media is a crazy place.",
        date: "24 Sep",
        href: "https://www.linkedin.com/feed/update/urn:li:share:7508782299728031744",
        stats: [
          { label: "Impressions", value: "17,335" },
          { label: "Reactions", value: "191" },
          { label: "Comments", value: "57" },
        ],
      },
      {
        platform: "LinkedIn",
        title: "Hiring a marketing intern",
        date: "25 Nov",
        href: "https://www.linkedin.com/feed/update/urn:li:share:7531401771982835713",
        stats: [
          { label: "Impressions", value: "13,585" },
          { label: "Reactions", value: "132" },
          { label: "Comments", value: "45" },
        ],
      },
      {
        platform: "LinkedIn",
        title: "Recognize this guy? (Daniel Dalen)",
        date: "9 Dec",
        href: "https://www.linkedin.com/posts/matthias-laroche_recognize-this-guy-i-remember-in-2023-activity-7536335100507144192-0PJE",
        stats: [
          { label: "Impressions", value: "1,174" },
          { label: "Reactions", value: "26" },
          { label: "Comments", value: "16" },
        ],
      },
      {
        platform: "X",
        title: "Someone's entire reputation wiped in a single post",
        date: "10 Dec",
        href: "https://x.com/matthiaslaroche/status/2131102464740880892",
        stats: [
          { label: "Impressions", value: "83,610" },
          { label: "Likes", value: "128" },
          { label: "Bookmarks", value: "57" },
        ],
      },
      {
        platform: "X",
        title: "Clipping campaigns",
        date: "2 Dec",
        href: "https://x.com/matthiaslaroche/status/2128127920904552756",
        stats: [
          { label: "Impressions", value: "8,990" },
          { label: "Likes", value: "244" },
          { label: "Bookmarks", value: "69" },
        ],
      },
      {
        platform: "X",
        title: "My goal on X is 10,000 real connections",
        date: "9 Nov",
        href: "https://x.com/matthiaslaroche/status/2119712849035694266",
        stats: [
          { label: "Impressions", value: "4,583" },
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
  footnote: `Data as of ${asOfLabel}. Top post metrics as of 15 Dec 2026. LinkedIn: native analytics via Kleo. Followers and profile views to 12 Dec 2026. X: public post metrics via the X API, not the full X Analytics dashboard.`,
};
