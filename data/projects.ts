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
    id: "recyclo-plus",
    title: "Recyclo+",
    category: "Flutter",
    tagline: "Waste-pickup app where recycling earns reward points",
    description:
      "Built with Flutter, Dart, and Firebase featuring Google sign-in, photo-based pickup requests, admin approval with custom reward points, a real-time points history, and Cloudinary image uploads.",
    stack: ["Flutter", "Dart", "Firebase", "Cloud Functions"],
    accent: "magenta",
    image: "/images/projects/recyclo.svg",
    githubUrl: "https://github.com/nikhilbishnoi007/RecycloPlus",
    liveUrl:"https://github.com/nikhilbishnoi007/RecycloPlus/releases/tag/v1.0.0",
    liveLabel:"Install apk",
    year: "2026",
  },
  {
    id: "chatverse",
    title: "ChatVerse",
    category: "Flutter",
    tagline: "Realtime cross-platform messaging with presence & media sync",
    description:
      "Built with Flutter, Dart, and Firebase featuring optimistic message delivery, typing presence, media uploads, and offline-first local caching.",
    stack: ["Flutter", "Dart", "Firebase", "Cloudinary"],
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
    image: "/images/projects/utility-apps.svg",
    githubUrl: "https://github.com/nikhilbishnoi007/Utility-Apps",
    liveUrl: "https://github.com/nikhilbishnoi007/Utility-Apps/releases/tag/v1.0.0",
    liveLabel:"Install apk",
    year: "2026",
  },

];
