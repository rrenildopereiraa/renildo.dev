/**
 * The shape of `cv.config.ts`.
 *
 * Identity fields come from `identity.config.ts`; the rest is CV-only. Kept out
 * of the config so that file stays what it looks like: data, with no type
 * machinery in the way.
 */

import type { Identity } from "./identity.ts";

export type Experience = {
  jobTitle: string;
  company: string;
  companyUrl?: string;
  location: string;
  /** Free text, so "October 2023" and "2023" are both fine. */
  startDate: string;
  /** Leave as "Present" for a current role. */
  endDate: string;
  description: string[];
};

export type Education = {
  degree: string;
  level?: string;
  institution: string;
  year: string;
};

export type Project = {
  name: string;
  url: string;
  role?: string;
  /** Free text, matching the experience dates. */
  startDate: string;
  endDate: string;
  description: string[];
};

export type Language = {
  name: string;
  level: string;
  certificateUrl?: string;
};

export type CvPerson = Identity & {
  location: string;
  email: string;
  /**
   * Optional, and read from `CV_CONTACT` rather than written down: the config is
   * committed to a public repository, and leaving this unset keeps the number
   * off GitHub while the PDF still renders.
   */
  phone?: string;
};

export type Cv = {
  person: CvPerson;
  /** The opening paragraph. Three or four sentences reads best. */
  summary: string;
  experience: Experience[];
  projects: Project[];
  education: Education[];
  skills: string[];
  languages: Language[];
  /** Becomes the downloaded file's name, without the extension. */
  fileName: string;
};
