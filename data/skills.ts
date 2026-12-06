export type AccentTone = "violet" | "cyan" | "magenta";

export interface SkillItem {
  name: string;
  level: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  accent: AccentTone;
  skills: readonly SkillItem[];
}

export const skillGroups: readonly SkillGroup[] = [
  {
    id: "backend",
    title: "Backend",
    subtitle: "APIs, schemas, auth & distributed data flows",
    accent: "violet",
    skills: [
      { name: "Node.js", level: "Core Runtime" },
      { name: "TypeScript", level: "Strict Systems" },
      { name: "MongoDB", level: "Document Modeling" },
      { name: "PostgreSQL", level: "Relational & Indexing" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    subtitle: "Accessible interfaces & compositor-first motion",
    accent: "cyan",
    skills: [
      { name: "React", level: "Component Architecture" },
      { name: "Next.js", level: "App Router & SSR" },
      { name: "Tailwind", level: "Design Tokens" },
      { name: "Framer Motion", level: "Physics & Scroll" },
    ],
  },
  {
    id: "mobile",
    title: "Mobile",
    subtitle: "Cross-platform 60fps native experiences",
    accent: "magenta",
    skills: [
      { name: "Flutter", level: "Cross-Platform UI" },
      { name: "Dart", level: "Async & Isolates" },
      { name: "Firebase", level: "Realtime & Auth" },
    ],
  },
];

export const marqueeSkills: readonly string[] = [
  "Node.js",
  "TypeScript",
  "PostgreSQL",
  "MongoDB",
  "Next.js",
  "React",
  "Tailwind CSS",
  "Framer Motion",
  "Flutter",
  "Dart",
  "Firebase",
  "REST APIs",
];
