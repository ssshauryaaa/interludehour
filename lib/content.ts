export type FormLinkKey =
  | "company"
  | "client"
  | "intern"
  | "linkedin1"
  | "linkedin2";

export const SITE_META = {
  title: "Interlude Hour | Social media agency",
  description:
    "Website for Interlude Hour, a youth-run social media agency. Visitors can read about the agency, compare plans, meet the founders, and open client or internship application forms. Navy, cream and lavender design.",
};

export const SUBSCRIBE_URL = process.env.NEXT_PUBLIC_SUBSCRIBE_URL ?? "";

export const LINKS: Record<FormLinkKey, string> = {
  company: "",
  client: "",
  intern: "",
  linkedin1: "https://www.linkedin.com/in/ishita-saini-278b24308/",
  linkedin2: "https://www.linkedin.com/in/ridhima-chopra-096259379/",
};

export const TOAST_MESSAGE =
  "This link isn’t live yet. Please check back soon.";

export const NAV_CONTENT = {
  brand: "Interlude Hour",
  links: [
    { label: "About", href: "#about" },
    { label: "Plans", href: "#plans" },
    { label: "Founders", href: "#founders" },
    { label: "Intern", href: "#join" },
  ],
  cta: { label: "Join us", form: "client" as FormLinkKey },
};

export const HERO_CONTENT = {
  logoSrc: "/images/logo.jpg",
  logoAlt: "Interlude Hour logo",
  captionTitle: "Interlude Hour",
  taglineLine1: "Nothing generic. Launching soon.",
  taglineLine2: "Take an interlude in the meanwhile.",
  scrollCue: "Scroll to step inside ↓",
  heading: "Social media that sounds like you.",
  description:
    "We’re a digital marketing and brand management agency that works closely with businesses to take their online presence to the next level.",
  primaryCta: { label: "Become a client", form: "client" as FormLinkKey },
  secondaryCta: { label: "Apply to intern", form: "intern" as FormLinkKey },
};

export const MARQUEE_TEXT =
  "Reels ✦ Captions ✦ Strategy ✦ Design ✦ Community ✦ Reels ✦ Captions ✦ Strategy ✦ Design ✦ Community ✦ Reels ✦ Captions ✦ Strategy ✦ Design ✦ Community ✦ ";

export const ABOUT_CONTENT = {
  headingPrefix: "Nothing ",
  headingEmphasis: "generic",
  paragraphs: [
    "From managing your social media accounts and creating content to marketing, promoting and building visibility for your products and services, we take care of the digital side of your business so you can focus on running it.",
    "But we don’t believe in one-size-fits-all solutions.",
    "We work at the ground level, understand your business, its audience, goals and requirements, and build a personalised approach around what actually works for you.",
    "With a range of flexible plans and services, you get to choose what suits your business, your priorities and your budget. Whether you need complete account management or support with specific aspects of your marketing, we’ve got you covered.",
  ],
  cards: [
    {
      title: "Running your accounts",
      description: "We plan, create and publish your posts.",
    },
    {
      title: "Marketing what you sell",
      description:
        "Content that shows people why your product or service matters.",
    },
    {
      title: "Personal attention",
      description: "Your feedback shapes what we make next.",
    },
  ],
};

export const TIMELINE_CONTENT = {
  heading: "How it works",
  steps: [
    "Tell us about your brand in our client form.",
    "We suggest a plan and agree on goals and price with you.",
    "We create your content and you approve it.",
    "We publish, review the results and adjust.",
  ],
};

export interface PlanItem {
  name: string;
  posts: number;
  reels: number;
  features: string[];
}

export const PLANS_CONTENT = {
  heading: "Size your month",
  subtitle: "Choose a plan to see your month.",
  defaultIndex: 1,
  plans: [
    {
      name: "Starter",
      posts: 8,
      reels: 0,
      features: ["1 platform", "Captions and hashtags", "Monthly summary"],
    },
    {
      name: "Growth",
      posts: 16,
      reels: 4,
      features: ["2 platforms", "Content calendar", "Fortnightly check-in"],
    },
    {
      name: "Signature",
      posts: 24,
      reels: 8,
      features: ["3 platforms", "Campaign strategy", "Weekly check-in"],
    },
  ] satisfies PlanItem[],
};

export interface FounderItem {
  id: string;
  name: string;
  role: string;
  imageSrc: string;
  buttonLabel: string;
  bio: string;
  linkedinKey: FormLinkKey;
}

export const FOUNDERS_CONTENT = {
  heading: "Founders",
  lead: "The people behind Interlude Hour.",
  founders: [
    {
      id: "about1",
      name: "Ishita Saini",
      role: "Founder",
      imageSrc: "/images/ishita.jpg",
      buttonLabel: "About Ishita",
      bio: "More about Ishita is coming soon.",
      linkedinKey: "linkedin1",
    },
    {
      id: "about2",
      name: "Ridhima Chopra",
      role: "Founder",
      imageSrc: "/images/ridhima.jpg",
      buttonLabel: "About Ridhima",
      bio: "More about Ridhima is coming soon.",
      linkedinKey: "linkedin2",
    },
  ] satisfies FounderItem[],
};

export const INTERN_CONTENT = {
  headingPrefix: "Intern ",
  headingEmphasis: "with us",
  subtitle: "Four roles. Pick the one that sounds like you.",
  cta: { label: "Apply to intern", form: "intern" as FormLinkKey },
  roles: [
    {
      title: "Content strategist",
      description:
        "Research trends, plan calendars and write ideas and captions.",
    },
    {
      title: "Video editor",
      description:
        "Cut reels and short videos with good pacing, sound and subtitles.",
    },
    {
      title: "Graphic designer",
      description:
        "Design posts, stories and carousels that fit each client’s look.",
    },
    {
      title: "Community manager",
      description: "Reply to comments and messages in the client’s voice.",
    },
  ],
};

export const CTA_CONTENT = {
  headingPrefix: "Ready for your ",
  headingEmphasis: "interlude?",
  subtitle: "Tell us about your brand and we’ll suggest where to start.",
  primaryCta: { label: "Become a client", form: "client" as FormLinkKey },
  secondaryCta: {
    label: "Interlude Hour on LinkedIn",
    form: "company" as FormLinkKey,
  },
};

export const SIGNUP_CONTENT = {
  heading: "Letters from the interlude",
  subtitle: "Subscribe for updates from Interlude Hour.",
  emailLabel: "Email address",
  emailPlaceholder: "you@example.com",
  submitLabel: "Subscribe →",
  messages: {
    notLive: "Email signup isn’t live yet. Please check back soon.",
    sending: "Sending…",
    success: "Thanks, we’ve got your email.",
    error: "That didn’t go through. Please try again.",
  },
};

export const FOOTER_CONTENT = {
  brand: "Interlude Hour",
  tagline: "A youth-run social media agency.",
  subline1: "Nothing generic. Launching soon.",
  subline2: "Take an interlude in the meanwhile.",
  exploreTitle: "Explore",
  exploreLinks: [
    { label: "About", href: "#about" },
    { label: "Plans", href: "#plans" },
    { label: "Founders", href: "#founders" },
  ],
  workTitle: "Work with us",
  workLinks: [
    { label: "Become a client", form: "client" as FormLinkKey },
    { label: "Apply to intern", form: "intern" as FormLinkKey },
    { label: "LinkedIn", form: "company" as FormLinkKey },
  ],
  bigText: "INTERLUDE",
  backToTop: "Back to top ↑",
};
