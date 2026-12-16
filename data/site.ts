export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLink {
  name: "GitHub" | "LinkedIn" | "Email";
  href: string;
  handle: string;
}

export interface AboutStat {
  label: string;
  value: number;
  suffix: string;
}

export const site = {
  name: "Nikhil Sinwar",
  shortName: "NS",
  profile:"/images/myImage.png",
  title: "Nikhil Sinwar — Full-Stack, Backend & Flutter Developer",
  description:
    "Portfolio of Nikhil Sinwar, a backend-focused Full-Stack Developer and Flutter Developer building resilient APIs, scalable web platforms, and fluid mobile apps.",
  url: "https://personal-portfolio-nine-sigma-61.vercel.app/",
  location: "India",
  email: "bishnoinikhil35@gmail.com",
  resumeUrl: "/resume.pdf",
  theme: "Aurora Glass Dark",
  roles: [
    "Full-Stack Developer",
    "Flutter Developer",
    "Backend Engineer",
  ] as const,
  nav: [
    { id: "hero", label: "Home", href: "#hero" },
    { id: "about", label: "About", href: "#about" },
    { id: "skills", label: "Skills", href: "#skills" },
    { id: "projects", label: "Projects", href: "#projects" },
    { id: "experience", label: "Experience", href: "#experience" },
    { id: "hackathons", label: "Hackathons", href: "#hackathons" },
    { id: "contact", label: "Contact", href: "#contact" },
  ] satisfies readonly NavItem[],
  stats: [
    { label: "Projects Built", value: 12, suffix: "+" },
    { label: "Backend & Mobile Stack", value: 11, suffix: "" },
    { label: "Hackathon Sprints", value: 5, suffix: "+" },
    { label: "Coffee & Commits", value: 900, suffix: "+" },
  ] satisfies readonly AboutStat[],
  socials: [
    {
      name: "GitHub",
      href: "https://github.com/nikhilbishnoi007",
      handle: "ggithub.com/nikhilbishnoi007",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/nikhilbishnoi92568",
      handle: "linkedin.com/in/nikhilbishnoi92568",
    },
    {
      name: "Email",
      href: "mailto:bishnoinikhil35@gmail.com",
      handle: "bishnoinikhil35@gmail.com",
    },
  ] satisfies readonly SocialLink[],
} as const;
