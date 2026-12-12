/**
 * The shape of `site.config.ts`.
 *
 * Identity fields come from `identity.config.ts`; the rest is portfolio-only.
 */

import type { Identity } from "./identity.ts";

export type Social = {
  label: string;
  href: string;
};

export type Site = Identity & {
  title: string;
  description: string;
  /** The home page headline, shared by the page and the social card. */
  hero: string;
  /** Shown in structured data, so search engines read it as a job title. */
  email: string;
  themeColor: {
    light: string;
    dark: string;
  };
  logo: {
    src: string;
    text: string;
    height: number;
  };
  socials: Social[];
};
