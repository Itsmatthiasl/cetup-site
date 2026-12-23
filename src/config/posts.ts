/**
 * "Formats that perform" row. Text and counts are LinkedIn's own, read on 23 December 2026.
 * A post without an author shows a black bar over the profile and links nowhere.
 */
type Author = { name: string; headline: string; avatar: string; profile: string };

const daniel: Author = {
  name: "Daniel Farrell",
  headline: "Founder and Managing Partner, Te Dua | Launch films for a16z speedrun and YC founders | 50+ launch films and commercials",
  avatar: "/images/posts/avatar-daniel.jpg",
  profile: "https://www.linkedin.com/in/danielxfarrell",
};
const matthias: Author = {
  name: "Matthias Laroche",
  headline: "CEO @Cetup | We help startups build (insane) pipeline",
  avatar: "/images/posts/avatar-matthias.jpg",
  profile: "https://www.linkedin.com/in/matthias-laroche",
};

export type Post = {
  /** The post format, shown above the card. */
  format: string;
  author?: Author;
  url?: string;
  date: string;
  /** Opening lines, word for word, blank lines left out. The card shows two lines. */
  text: string;
  image: string;
  reactions: number;
  comments: number;
  reposts: number;
  impressions?: number;
};

export const postsBoard = { kicker: "Content", title: "Formats that perform." };

export const posts: Post[] = [
  {
    format: "Tool stack breakdown",
    date: "Nov 2025",
    text: "After building a $2.5M AI software agency, I’ve learned that anyone who says there's a \"magic AI bullet\" is lying to you.",
    image: "/images/posts/post-1.jpg",
    reactions: 1876,
    comments: 144,
    reposts: 117,
  },
  {
    format: "Personal story",
    author: matthias,
    url: "https://www.linkedin.com/posts/matthias-laroche_i-have-hard-adhd-i-restarted-4-times-in-4-share-7540695089816190976-zvNJ",
    date: "Dec 2026",
    text: "I have hard ADHD\nI restarted 4 times in 4 years",
    image: "/images/posts/post-3.jpg",
    reactions: 463,
    comments: 93,
    reposts: 1,
  },
  {
    format: "Contrarian post",
    author: daniel,
    url: "https://www.linkedin.com/posts/danielxfarrell_media-production-has-been-dying-since-youtube-share-7539007702358949890-XrtI",
    date: "Dec 2026",
    text: "Media production has been \"dying\" since YouTube launched in 2005.",
    image: "/images/posts/post-6.jpg",
    reactions: 127,
    comments: 19,
    reposts: 11,
  },
  {
    format: "Lesson from a creator",
    author: matthias,
    url: "https://www.linkedin.com/posts/matthias-laroche_remember-this-guy-i-remember-stumbling-share-7498025665233883136-8ApR",
    date: "Aug 2026",
    text: "Remember this guy?\nI remember stumbling on YouTube almost 2 years ago.",
    image: "/images/posts/post-4.jpg",
    reactions: 400,
    comments: 30,
    reposts: 5,
    impressions: 48070,
  },
  {
    format: "Case study",
    author: daniel,
    url: "https://www.linkedin.com/posts/danielxfarrell_i-helped-a-y-combinator-startup-antimattr-ugcPost-7528815570713169920-9F2e",
    date: "Nov 2026",
    text: "I helped a Y Combinator startup antimattr (YC F26) launch to 408K+ views in less than 10 days. What they're building is insane:",
    image: "/images/posts/post-8.jpg",
    reactions: 78,
    comments: 16,
    reposts: 3,
  },
  {
    format: "Contrarian post",
    date: "Nov 2025",
    text: "Lovable just killed the traditional startup.\nAnd after building 50+ apps with AI, the pattern is clear:",
    image: "/images/posts/post-5.jpg",
    reactions: 200,
    comments: 146,
    reposts: 5,
  },
  {
    format: "Personal story",
    author: daniel,
    url: "https://www.linkedin.com/posts/danielxfarrell_im-20-i-went-to-10-different-schools-growing-share-7516162167516323843-TQD6",
    date: "Oct 2026",
    text: "I'm 20\nI went to 10 different schools growing up",
    image: "/images/posts/post-7.jpg",
    reactions: 116,
    comments: 28,
    reposts: 0,
  },
];
