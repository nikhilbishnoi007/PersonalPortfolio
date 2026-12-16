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
    id: "college-hackathon-2026",
    name: "College Hackathon",
    result: "Winner",
    year: "2026",
    project: "GlobalLens",
    summary:
      "Built GlobalLens, a Flutter world news app, in a one-day on-campus hackathon and took first place.",
    stack: ["Flutter", "Dart", "Firebase"],
    accent: "magenta",
  },
  {
    id: "hackjklu-2026",
    name: "HackJKLU",
    result: "Top 5 Finalist",
    year: "2026",
    project: "FitAI",
    summary:
      "Built the Next.js frontend of FitAI, a real-time AI exercise coach with pose detection and voice feedback, in a 3-day hackathon. Finished in the top 5.",
    stack: ["Next.js", "React", "Tailwind CSS", "MediaPipe"],
    accent: "violet",
  },
  {
    id: "lnmhacks-2025",
    name: "LNMHACKS",
    result: "Top 10",
    year: "2025",
    project: "Virtual Care",
    summary:
      "Developed the backend of Virtual Care, a medicine-related app, in a 3-day hackathon (24-26 Jan 2025). Finished in the top 10.",
    stack: ["Express.js", "TypeScript","MongoDB" , "Cloudnary"],
    accent: "cyan",
  },
];