export type FormLinkKey =
  | "company"
  | "client"
  | "intern"
  | "linkedin1"
  | "linkedin2";

export const SITE_META = {
  title: "Interlude Hour",
  description:
    "Website for Interlude Hour, a youth-run social media agency. Visitors can read about the agency, compare plans, meet the founders, and open client or internship application forms. Navy, cream and lavender design.",
};

export const SUBSCRIBE_URL = process.env.NEXT_PUBLIC_SUBSCRIBE_URL ?? "";

export const LINKS: Record<FormLinkKey, string> = {
  company: "https://www.linkedin.com/company/interlude-hour/",
  client: "",
  intern: "https://forms.gle/ksE5cY5fU1Eg8Qm6A",
  linkedin1: "https://www.linkedin.com/in/ishita-saini-278b24308/",
  linkedin2: "https://www.linkedin.com/in/ridhima-chopra-096259379/",
};

export const TOAST_MESSAGE =
  "This link isn’t live yet. Please check back soon.";

export const NAV_CONTENT = {
  brand: "Interlude Hour",
  links: [
    { label: "About", href: "/#about" },
    { label: "Plans", href: "/plans" },
    { label: "Founders", href: "/#founders" },
    { label: "Intern", href: "/#join" },
    { label: "Contact", href: "/contact" },
  ],
  cta: { label: "Join us", form: "client" as FormLinkKey },
};

export const HERO_CONTENT = {
  logoSrc: "/images/logo.png",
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

export const PLANS_TEASER_CONTENT = {
  headingPrefix: "Find your ",
  headingEmphasis: "fit",
  description:
    "Explore our Starter, Standard, and Growth plans to see what your month looks like.",
  ctaLabel: "View all plans →",
  ctaHref: "/plans",
};

export interface PlanItem {
  name: string;
  price: string;
  posts: number;
  reels: number;
  stories: string;
  platforms: string;
  support: string;
  website: string;
  features: string[];
}

export const PLANS_CONTENT = {
  heading: "Size your month",
  subtitle: "Choose a plan to see your month.",
  defaultIndex: 1,
  plans: [
    {
      name: "Starter",
      price: "₹4999",
      posts: 8,
      reels: 3,
      stories: "10 stories",
      platforms: "1 platform",
      support: "Raw photos & videos for reels provided by client",
      website: "Extra charges according to your needs",
      features: [
        "Includes 5 posts + 3 reels",
        "10 stories",
        "1 platform",
        "Raw photos and videos to put in the reels shall be provided by the client",
        "For a website, extra money will be charged according to your needs",
      ],
    },
    {
      name: "Standard",
      price: "₹7999",
      posts: 16,
      reels: 6,
      stories: "18 stories",
      platforms: "1 platform",
      support: "Monthly check-ins & 1 monthly batch shoot by the Interlude team",
      website: "Extra charges according to your needs",
      features: [
        "Includes 10 posts + 6 reels",
        "18 stories",
        "1 platform",
        "Monthly check ins",
        "1 monthly batch shoot by the Interlude team",
        "For a website, extra money will be charged according to your needs",
      ],
    },
    {
      name: "Growth",
      price: "₹14999",
      posts: 24,
      reels: 10,
      stories: "26 stories",
      platforms: "2 platforms",
      support: "Weekly check-ins & 2 monthly batch shoots by the Interlude team",
      website: "Website development included",
      features: [
        "Includes 14 posts + 10 reels",
        "26 stories",
        "2 platforms",
        "Website development",
        "Weekly check ins",
        "2 monthly batch shoots by the Interlude team",
      ],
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
      imageSrc: "/images/ishita-founder.jpg",
      buttonLabel: "About Ishita",
      bio: "I’ve always been the person who notices the small things, how a room feels, why certain visuals stay with you, the psychology behind what people connect with. Between studying business and creating content, I started Interlude Hour to bring that quieter, more thoughtful energy to brands that just need a breather.",
      linkedinKey: "linkedin1",
    },
    {
      id: "about2",
      name: "Ridhima Chopra",
      role: "Founder",
      imageSrc: "/images/ridhima-founder.jpg",
      buttonLabel: "About Ridhima",
      bio: "i've always seen social media as a personal space to express, create and tell stories. that's what inspired me to start interlude hour, to bring that same experience to businesses, helping them build an online presence that feels authentic, engaging and uniquely theirs.",
      linkedinKey: "linkedin2",
    },
  ] satisfies FounderItem[],
};

export const INTERN_CONTENT = {
  headingPrefix: "Intern ",
  headingEmphasis: "with us",
  subtitle: "Three roles. Pick the one that sounds like you.",
  cta: { label: "Apply to intern", form: "intern" as FormLinkKey },
  roles: [
    {
      title: "Creative",
      description:
        "Turns raw ideas into sharp concepts, scripts, and visual direction.",
    },
    {
      title: "Production",
      description:
        "Brings concepts to life. editing, designing, and publishing final content.",
    },
    {
      title: "Management",
      description:
        "Brings in clients, oversees both teams, and keeps every account growing.",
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
    { label: "About", href: "/#about" },
    { label: "Plans", href: "/plans" },
    { label: "Founders", href: "/#founders" },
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
