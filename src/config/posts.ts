/**
 * Results row, most reactions first. Post text is word for word, and counts are LinkedIn's own,
 * read on 23 December 2026. Leave impressions out unless the author shared them.
 */
const jacob = {
  author: "Jacob Klug",
  avatar: "/images/posts/avatar-jacob.jpg",
};
const daniel = {
  author: "Daniel Farrell",
  avatar: "/images/posts/avatar-daniel.jpg",
};
const matthias = {
  author: "Matthias Laroche",
  avatar: "/images/posts/avatar-matthias.jpg",
};

export type Post = {
  id: string;
  /** Date posted, shown on the card. */
  date: string;
  author: string;
  avatar: string;
  text: string;
  image: string;
  alt: string;
  /** Show the whole image, over a blurred copy of itself. For images with text in them. */
  whole?: boolean;
  position?: string;
  reactions: number;
  comments: number;
  reposts: number;
  impressions?: number;
  url: string;
};

export const postsBoard = {
  kicker: "Content",
  title: "Content that performs.",
  titleRest: "Real posts, real numbers.",
  note: "Counts from LinkedIn, 23 December 2026",
};

export const posts: Post[] = [
  {
    id: "ai-stack",
    date: "Nov 20, 2025",
    whole: true,
    ...jacob,
    text: "After building a $2.5M AI software agency, I’ve learned that anyone who says there's a \"magic AI bullet\" is lying to you.",
    image: "/images/posts/jacob-ai-stack.jpg",
    alt: "Handwritten notes: 7 AI tools to make $50k a month",
    reactions: 1876,
    comments: 144,
    reposts: 117,
    url: "https://www.linkedin.com/posts/jacob-klug-37b254156_after-building-a-25m-ai-software-agency-share-7397272568740827136-b8KJ",
  },
  {
    id: "lovable-handbook",
    date: "Nov 4, 2025",
    whole: true,
    ...jacob,
    text: "After 200+ apps shipped with Lovable — We collected every prompt that cut build time by 75%.",
    image: "/images/posts/jacob-lovable-handbook.jpg",
    alt: "The Lovable Prompting Handbook document",
    reactions: 546,
    comments: 1411,
    reposts: 8,
    url: "https://www.linkedin.com/posts/jacob-klug-37b254156_after-200-apps-shipped-with-lovable-we-ugcPost-7391466786002608130-cAsp",
  },
  {
    id: "adhd",
    date: "Dec 21, 2026",
    ...matthias,
    text: "I have hard ADHD\nI restarted 4 times in 4 years",
    image: "/images/posts/matthias-adhd.jpg",
    alt: "Matthias in a black tie suit in front of a palm tree",
    position: "50% 44%",
    reactions: 463,
    comments: 93,
    reposts: 1,
    url: "https://www.linkedin.com/posts/matthias-laroche_i-have-hard-adhd-i-restarted-4-times-in-4-share-7540695089816190976-zvNJ",
  },
  {
    id: "pov",
    date: "Aug 31, 2026",
    whole: true,
    ...matthias,
    text: "Remember this guy?\nI remember stumbling on YouTube almost 2 years ago.",
    image: "/images/posts/matthias-pov.jpg",
    alt: "Video thumbnail with the letters POV behind a man in glasses",
    reactions: 400,
    comments: 30,
    reposts: 5,
    impressions: 48070,
    url: "https://www.linkedin.com/posts/matthias-laroche_remember-this-guy-i-remember-stumbling-share-7498025665233883136-8ApR",
  },
  {
    id: "startup-stack",
    date: "Nov 6, 2025",
    whole: true,
    ...jacob,
    text: "Lovable just killed the traditional startup.",
    image: "/images/posts/jacob-startup-stack.jpg",
    alt: "Welcome to the new startup stack, with Lovable, GPT, Figma and Supabase",
    reactions: 200,
    comments: 146,
    reposts: 5,
    url: "https://www.linkedin.com/posts/jacob-klug-37b254156_lovable-just-killed-the-traditional-startup-share-7392195337400262656-OLVk",
  },
  {
    id: "video-is-dead",
    date: "Dec 16, 2026",
    whole: true,
    ...daniel,
    text: "Media production has been \"dying\" since YouTube launched in 2005.",
    image: "/images/posts/daniel-video-is-dead.jpg",
    alt: "Chart of US digital video ad revenue rising from 2015 to 2025, titled Video is dead",
    reactions: 127,
    comments: 19,
    reposts: 11,
    url: "https://www.linkedin.com/posts/danielxfarrell_media-production-has-been-dying-since-youtube-share-7539007702358949890-XrtI",
  },
  {
    id: "im-20",
    date: "Oct 14, 2026",
    ...daniel,
    text: "I'm 20\nI went to 10 different schools growing up\nI'm dyslexic",
    image: "/images/posts/daniel-im-20.jpg",
    alt: "Daniel giving a thumbs up in the back of a van with a camera",
    position: "50% 62%",
    reactions: 116,
    comments: 28,
    reposts: 0,
    url: "https://www.linkedin.com/posts/danielxfarrell_im-20-i-went-to-10-different-schools-growing-share-7516162167516323843-TQD6",
  },
  {
    id: "antimattr",
    date: "Nov 18, 2026",
    ...daniel,
    text: "I helped a Y Combinator startup antimattr (YC F26) launch to 408K+ views in less than 10 days.",
    image: "/images/posts/daniel-antimattr.jpg",
    alt: "Daniel with the antimattr founders and film crew",
    position: "50% 40%",
    reactions: 78,
    comments: 16,
    reposts: 3,
    url: "https://www.linkedin.com/posts/danielxfarrell_i-helped-a-y-combinator-startup-antimattr-ugcPost-7528815570713169920-9F2e",
  },
];
