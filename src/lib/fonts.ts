// Stacks over the variables `font-loaders.ts` defines on <html>.
export const SANS = "var(--font-geist-sans), system-ui, sans-serif";

export const MONO_STYLE = {
  fontFamily: "var(--font-geist-mono), ui-monospace, monospace",
} as const;

/**
 * The display face for page headings: DM Sans, a geometric sans close to the
 * Circular that Lemon Squeezy uses, variable so it keeps its weight and tight
 * tracking at every size.
 */
export const DISPLAY_STYLE = {
  fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
  fontWeight: 500,
  letterSpacing: "-0.03em",
} as const;
