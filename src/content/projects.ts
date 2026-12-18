import type { ProjectMeta } from "@/lib/projects.ts";

/** Every project, by slug. Each one's page is its brand guide in `src/brand`. */
export const PROJECTS: Record<string, ProjectMeta> = {
  prisharp: {
    title: "Prisharp",
    description: "See what any site is built with, and the evidence for each.",
    repository: "https://github.com/rrenildopereiraa/prisharp.com",
    createdAt: "2026-10-23",
    site: "prisharp.com",
    ogImage: "https://prisharp.com/og.png",
    favorite: true,
  },
  stylecent: {
    title: "Stylecent",
    description:
      "Let your agent write the styles while Stylecent ships them as one lightweight stylesheet with the full power of atomic CSS",
    repository: "https://github.com/stylecent/stylecentcss",
    createdAt: "2027-12-08",
    site: "stylecentcss.com",
    ogImage: "https://stylecentcss.com/og.png",
    favorite: true,
  },
};
