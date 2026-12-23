/**
 * Results row, most reactions first. Matthias approved naming all three authors.
 * Counts are LinkedIn's own, read on 23 December 2026.
 */
const jacob = {
  name: "Jacob Klug",
  avatar: "/images/posts/avatar-jacob.jpg",
  profile: "https://www.linkedin.com/in/jacob-klug-37b254156",
};
const daniel = {
  name: "Daniel Farrell",
  avatar: "/images/posts/avatar-daniel.jpg",
  profile: "https://www.linkedin.com/in/danielxfarrell",
};
const matthias = {
  name: "Matthias Laroche",
  avatar: "/images/posts/avatar-matthias.jpg",
  profile: "https://www.linkedin.com/in/matthias-laroche",
};

export type Post = {
  author: { name: string; avatar: string; profile: string };
  /** The post format, shown as the card's headline. */
  what: string;
  date: string;
  image: string;
  url: string;
  /** Opening lines, word for word. Shown on hover. */
  text: string;
  reactions: number;
  comments: number;
  impressions?: number;
};

export const postsBoard = {
  kicker: "Content",
  title: "Formats that perform.",
  titleRest: "Real posts, real numbers.",
  note: "Counts from LinkedIn, 23 December 2026",
};

export const posts: Post[] = [
  {
    author: jacob,
    what: "Tool stack breakdown",
    date: "Nov 2025",
    image: "/images/posts/post-1.jpg",
    url: "https://www.linkedin.com/posts/jacob-klug-37b254156_after-building-a-25m-ai-software-agency-share-7397272568740827136-b8KJ",
    text: "After building a $2.5M AI software agency, I’ve learned that anyone who says there's a \"magic AI bullet\" is lying to you.\n\nYou don’t win by having that one secret tool.\n\nYou have to stack the right ones and use them together.",
    reactions: 1876,
    comments: 144,
  },
  {
    author: matthias,
    what: "Personal story",
    date: "Dec 2026",
    image: "/images/posts/post-3.jpg",
    url: "https://www.linkedin.com/posts/matthias-laroche_i-have-hard-adhd-i-restarted-4-times-in-4-share-7540695089816190976-zvNJ",
    text: "I have hard ADHD\nI restarted 4 times in 4 years",
    reactions: 463,
    comments: 93,
  },
  {
    author: matthias,
    what: "Lesson from a creator",
    date: "Aug 2026",
    image: "/images/posts/post-4.jpg",
    url: "https://www.linkedin.com/posts/matthias-laroche_remember-this-guy-i-remember-stumbling-share-7498025665233883136-8ApR",
    text: "Remember this guy?\n\nI remember stumbling on YouTube almost 2 years ago.\n\nIn this era of my life, I was still:\n\n- Running a web dev agency\n- Struggling to make ends meet every month",
    reactions: 400,
    comments: 30,
    impressions: 48070,
  },
  {
    author: jacob,
    what: "Contrarian post",
    date: "Nov 2025",
    image: "/images/posts/post-5.jpg",
    url: "https://www.linkedin.com/posts/jacob-klug-37b254156_lovable-just-killed-the-traditional-startup-share-7392195337400262656-OLVk",
    text: "Lovable just killed the traditional startup.\n\nAnd after building 50+ apps with AI, the pattern is clear:\n\nThis is why I’m convinced AI will change everything.",
    reactions: 200,
    comments: 146,
  },
  {
    author: daniel,
    what: "Contrarian post",
    date: "Dec 2026",
    image: "/images/posts/post-6.jpg",
    url: "https://www.linkedin.com/posts/danielxfarrell_media-production-has-been-dying-since-youtube-share-7539007702358949890-XrtI",
    text: "Media production has been \"dying\" since YouTube launched in 2005.\n\nSome notable causes of \"death\" include:\n\n- AI\n- Loom\n- TikTok\n- AI avatars",
    reactions: 127,
    comments: 19,
  },
  {
    author: daniel,
    what: "Personal story",
    date: "Oct 2026",
    image: "/images/posts/post-7.jpg",
    url: "https://www.linkedin.com/posts/danielxfarrell_im-20-i-went-to-10-different-schools-growing-share-7516162167516323843-TQD6",
    text: "I'm 20\nI went to 10 different schools growing up\nI'm dyslexic\nI started filming on a $150 iPad\nI started Te Dua at 16\nI now make launch films for startup founders",
    reactions: 116,
    comments: 28,
  },
  {
    author: daniel,
    what: "Case study",
    date: "Nov 2026",
    image: "/images/posts/post-8.jpg",
    url: "https://www.linkedin.com/posts/danielxfarrell_i-helped-a-y-combinator-startup-antimattr-ugcPost-7528815570713169920-9F2e",
    text: "I helped a Y Combinator startup antimattr (YC F26) launch to 408K+ views in less than 10 days. What they're building is insane:\n\n3 weeks ago, their co founder Sridipto reached out completely cold after seeing one of my posts on LinkedIn.",
    reactions: 78,
    comments: 16,
  },
];
