import { identity } from "./identity.config.ts";
import type { Cv } from "./src/lib/cv.ts";

/**
 * The CV, as data.
 *
 * `pnpm build` renders this into a PDF at /cv.pdf. Nothing here is used by the
 * site itself: the CV is a separate document that happens to borrow the site's
 * palette and typeface, so editing this file can't change the portfolio.
 *
 * Written to survive an applicant tracking system, which is the thing that
 * reads it before a person does. That means one column, real text rather than
 * images, and section headings with the names those parsers already look for.
 * Keep it that way and the layout will keep parsing cleanly.
 */

export const cv: Cv = {
  person: {
    ...identity,
    location: "Barreiro, Portugal",
    email: "rrenildopereiraa@icloud.com",

    // Read from the environment; see README for what that does and doesn't
    // protect.
    phone: process.env.CV_PHONE,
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
