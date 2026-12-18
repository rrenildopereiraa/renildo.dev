import { identity } from "./identity.config.ts";
import type { Cv } from "./src/lib/cv.ts";

export const cv: Cv = {
  person: {
    ...identity,
    location: "Barreiro, Portugal",
    email: "rrenildopereiraa@proton.me",
    phone: process.env.CV_CONTACT,
  },

  summary:
    "Frontend developer with more than three years of hands-on experience building user interfaces, reusable components, design systems and developer tooling. Frontend developer working with React, Next.js, TypeScript and modern CSS. Focused on solving complex technical problems, on accessibility, and on solutions that stay simple enough to maintain.",

  experience: [
    {
      jobTitle: "Customer Support Consultant",
      company: "Concentrix",
      companyUrl: "https://www.concentrix.com/",
      location: "Lisboa, Portugal",
      startDate: "April 2026",
      endDate: "Present",
      description: [
        "Support customers across voice, email and chat, answering questions and presenting solutions clearly and professionally.",
        "Analyze customer needs, diagnose problems and route each case according to internal procedures.",
        "Work with other departments to resolve issues that need further investigation or follow-up.",
      ],
    },
  ],

  projects: [
    {
      name: "Stylecent",
      url: "https://stylecentcss.com",
      role: "Creator & Developer",
      startDate: "December 2026",
      endDate: "Present",
      description: [
        "Built an atomic CSS framework made for AI agents to write, with a linter and CLI that ship styles as one lightweight stylesheet.",
        "Designed the visual identity and built the documentation and product site.",
      ],
    },
  ],

  education: [
    {
      degree: "Information Systems Management and Programming",
      level: "Level 4",
      institution: "Escola Profissional Bento de Jesus Caraça",
      year: "2022",
    },
  ],

  skills: [
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Modern CSS",
    "Design Systems",
    "Component Architecture",
    "Accessibility (a11y)",
    "CLI Development",
    "npm / pnpm",
    "Vercel",
    "Developer Tooling",
  ],

  languages: [
    { name: "Portuguese", level: "Native" },
    {
      name: "English",
      level: "C1, Advanced",
      certificateUrl: "https://cert.efset.org/Zxmj3y",
    },
  ],

  fileName: "rrenildopereiraa-cv",
};
