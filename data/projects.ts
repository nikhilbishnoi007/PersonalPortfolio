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
    year: "2026",
  },
  // {
  //   id: "fitai",
  //   title: "FitAI",
  //   category: "Web",
  //   tagline: "Adaptive workout & nutrition planner with telemetry tracking",
  //   description:
  //     "Full-stack fitness companion powered by a Node.js & PostgreSQL backend for structured macro goals, progression logs, and AI-assisted routines.",
  //   stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
  //   accent: "violet",
  //   image: "/images/projects/fitai.svg",
  //   githubUrl: "https://github.com/nikhilsinwar/fitai",
  //   liveUrl: "https://example.com/fitai",
  //   year: "2026",
  // },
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
    year: "2026",
  },
  {
    id: "lume",
    title: "Lume",
    category: "Web",
    tagline: "Ambient focus workspace & collaborative task timer",
    description:
      "Minimal glassmorphic productivity suite combining Pomodoro cycles, persistent session analytics, and low-latency state sync.",
    stack: ["Next.js", "Framer Motion", "PostgreSQL", "Tailwind CSS"],
    accent: "violet",
    image: "/images/projects/lume.svg",
    githubUrl: "https://github.com/nikhilbishnoi007/Lume",
    liveUrl: "https://lume-nine-gamma.vercel.app/",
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
    year: "2026",
  },
];
