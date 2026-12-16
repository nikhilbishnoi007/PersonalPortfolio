import type { AccentTone } from "./skills";

export type ProjectCategory = "Web" | "Flutter";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  tagline: string;
  description: string;
  stack: readonly string[];
  accent: AccentTone;
  image: string;
  githubUrl: string;
  liveUrl?: string;
   liveLabel:string;
  year: string;
}

export const projects: readonly Project[] = [
  {
    id: "chatverse",
    title: "ChatVerse",
    category: "Flutter",
    tagline: "Realtime cross-platform messaging with presence & media sync",
    description:
      "Built with Flutter, Dart, and Firebase featuring optimistic message delivery, typing presence, media uploads, and offline-first local caching.",
    stack: ["Flutter", "Dart", "Firebase", "Cloud Functions"],
    accent: "magenta",
    image: "/images/projects/chatverse.svg",
    githubUrl: "https://github.com/nikhilbishnoi007/ChatVerse",
    liveUrl:"https://github.com/nikhilbishnoi007/ChatVerse/releases/tag/v1.0.0",
    liveLabel:"Install apk",
    year: "2026",
  },
  {
    id: "globallens",
    title: "GlobalLens",
    category: "Flutter",
    tagline: "Curated global news & visual discovery mobile client",
    description:
      "A fluid Flutter reader aggregating regional feeds with bookmarking, topic filters, adaptive dark theming, and smooth hero transitions.",
    stack: ["Flutter", "Dart", "REST API", "Firebase"],
    accent: "cyan",
    image: "/images/projects/globallens.svg",
    githubUrl: "https://github.com/nikhilbishnoi007/GlobalLens",
    liveUrl:"https://github.com/nikhilbishnoi007/GlobalLens/releases/tag/v1.0.0",
    liveLabel:"Install apk",
    year: "2026",
  },
  {
    id: "utility-app",
    title: "Utility App",
    category: "Flutter",
    tagline: "Multi-screen Flutter toolkit: calculator, BMI checker and todo manager",
    description:
      "Cross-platform Flutter app with clean multi-screen navigation: a calculator for everyday math, a BMI calculator with instant health-range feedback, and a todo manager with BLoC-based state management.",
    stack: ["Flutter", "Dart", "BLoC", "Material UI"],
    accent: "cyan",
    image: "/images/projects/fitai.svg",
    githubUrl: "https://github.com/nikhilbishnoi007/Utility-Apps",
    liveUrl: "https://github.com/nikhilbishnoi007/Utility-Apps/releases/tag/v1.0.0",
    liveLabel:"Install apk",
    year: "2026",
  },
  {
    id: "incognito",
    title: "Incognito",
    category: "Web",
    tagline: "Ephemeral anonymous feedback & Q&A rooms",
    description:
      "Privacy-focused messaging app with rate-limited API routes, MongoDB TTL auto-expiry, and instant shareable room links.",
    stack: ["Next.js", "TypeScript", "MongoDB", "Tailwind CSS"],
    accent: "magenta",
    image: "/images/projects/incognito.svg",
    githubUrl: "https://github.com/nikhilbishnoi007/Incognito",
    liveUrl: "https://incognito-eight-lovat.vercel.app/",
    liveLabel:"Live Demo",
    year: "2025",
  },
  {
    id: "inkwell",
    title: "Inkwell",
    category: "Web",
    tagline: "Distraction-free markdown publishing & technical writing hub",
    description:
      "Developer-centric blogging platform with draft versioning, tag indexing, server-rendered articles, and clean typographic controls.",
    stack: ["React", "Node.js", "MongoDB", "TypeScript"],
    accent: "cyan",
    image: "/images/projects/inkwell.svg",
    githubUrl: "https://github.com/nikhilbishnoi007/Inkwell",
    liveUrl: "https://ink-well-black.vercel.app/",
    liveLabel:"Live Demo",
    year: "2026",
  },
  {
    id: "lume",
    title: "Lume",
    category: "Web",
    tagline: "Social photo-sharing platform with secure auth & cloud media",
    description:
      "Full-stack photo-sharing app: upload posts with captions and tags, explore a random feed, and manage your profile. Features JWT auth with refresh token rotation and OTP email verification.",
    stack: ["Next.js", "Express.js", "MongoDB",],
    accent: "violet",
    image: "/images/projects/lume.svg",
    githubUrl: "https://github.com/nikhilbishnoi007/Lume",
    liveUrl: "https://lume-nine-gamma.vercel.app/",
    liveLabel:"Live Demo",
    year: "2026",
  },
  {
    id: "trendywear",
    title: "TrendWear",
    category: "Web",
    tagline: "Modern e-commerce storefront with cart, inventory & order APIs",
    description:
      "End-to-end commerce platform featuring filterable catalogs, transactional checkout workflows, and role-based inventory management.",
    stack: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    accent: "cyan",
    image: "/images/projects/trendywear.svg",
    githubUrl: "https://github.com/nikhilbishnoi007/TrendWear",
    liveLabel:"Live Demo",
    year: "2026",
  },
];
