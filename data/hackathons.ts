import type { AccentTone } from "./skills";

export interface HackathonItem {
  id: string;
  name: string;
  result: string;
  year: string;
  project: string;
  summary: string;
  stack: readonly string[];
  accent: AccentTone;
}

export const hackathons: readonly HackathonItem[] = [
  {
    id: "hack-aurora-2026",
    name: "National FinTech & AI Sprint",
    result: "Top 5 Finalist",
    year: "2026",
    project: "FitAI Telemetry Engine",
    summary:
      "Architected a real-time analytics API and adaptive recommendation pipeline under a 36-hour build clock.",
    stack: ["Node.js", "PostgreSQL", "Next.js"],
    accent: "violet",
  },
  {
    id: "flutter-forward-jam",
    name: "Cross-Platform Mobile Jam",
    result: "Winner — Best UX",
    year: "2025",
    project: "ChatVerse Offline Sync",
    summary:
      "Shipped an offline-resilient messaging prototype with instant Firebase reconciliation and smooth gesture navigation.",
    stack: ["Flutter", "Dart", "Firebase"],
    accent: "magenta",
  },
  {
    id: "campus-buildathon",
    name: "MCA Systems Buildathon",
    result: "1st Runner-Up",
    year: "2025",
    project: "Incognito Ephemeral Rooms",
    summary:
      "Designed zero-friction encrypted feedback rooms with TTL auto-purge and rate-limited WebSocket relays.",
    stack: ["TypeScript", "MongoDB", "Next.js"],
    accent: "cyan",
  },
  {
    id: "open-web-hack",
    name: "Open Web Creator Challenge",
    result: "Best Backend Architecture",
    year: "2024",
    project: "Inkwell Publishing Core",
    summary:
      "Delivered a clean REST + SSR publishing engine with draft snapshots, search indexing, and sub-50ms reads.",
    stack: ["Node.js", "MongoDB", "React"],
    accent: "violet",
  },
];
