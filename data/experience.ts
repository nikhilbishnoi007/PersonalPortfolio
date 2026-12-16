export type ExperienceKind = "work" | "education";

export interface ExperienceItem {
  id: string;
  kind: ExperienceKind;
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  highlights: readonly string[];
}

export const experiences: readonly ExperienceItem[] = [
  {
    id: "cognifyz-intern",
    kind: "work",
    role: "Web Development Intern",
    organization: "Cognifyz IT Solutions",
    period: "July 2026",
    location: "Remote",
    summary:
      "Engineered full-stack web features, REST endpoints, and responsive UI modules in an agile delivery workflow.",
    highlights: [
      "Built modular backend APIs and validated request pipelines with structured error handling.",
      "Delivered responsive, accessible frontend components aligned with design specifications.",
      "Collaborated on code reviews, debugging performance bottlenecks, and API integration.",
    ],
  },
  {
    id: "mca-degree",
    kind: "education",
    role: "Master of Computer Applications (MCA)",
    organization: "Pursuing Postgraduate Studies",
    period: "2026 — Present",
    location: "India",
    summary:
      "Deepening foundations in distributed systems, database internals, software architecture, and applied machine learning.",
    highlights: [
      "Focusing on backend engineering, system design, and cross-platform mobile development.",
      "Leading team builds for university hackathons and open-source student initiatives.",
    ],
  },
  {
    id: "bca-degree",
    kind: "education",
    role: "Bachelor of Computer Applications (BCA)",
    organization: "Undergraduate Degree — Completed",
    period: "2023 — 2026",
    location: "India",
    summary:
      "Graduated with strong grounding in data structures, DBMS, operating systems, and full-stack web engineering.",
    highlights: [
      "Built multiple full-stack web and Flutter capstone applications from schema to deployment.",
      "Established core proficiency across TypeScript, Node.js, SQL/NoSQL, and Dart.",
    ],
  },
];
