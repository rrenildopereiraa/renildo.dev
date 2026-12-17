import { prisharp } from "./prisharp.ts";
import { stylecent } from "./stylecent.ts";
import type { BrandGuide } from "./types.ts";

const GUIDES: Record<string, BrandGuide> = { prisharp, stylecent };

/** The brand guide for a project slug, if it has one. */
export function getBrandGuide(slug: string): BrandGuide | undefined {
  return Object.hasOwn(GUIDES, slug) ? GUIDES[slug] : undefined;
}

export const BRAND_GUIDES = Object.values(GUIDES);
