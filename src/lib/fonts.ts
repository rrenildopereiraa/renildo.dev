// Stacks over the variables `font-loaders.ts` defines on <html>.
export const SANS = "var(--font-geist-sans), system-ui, sans-serif";

export const MONO_STYLE = {
  fontFamily: "var(--font-geist-mono), ui-monospace, monospace",
} as const;

/**
 * The display face for page headings: a variable grotesque, so the heading
 * keeps its weight and tight tracking at every size.
 */
export const DISPLAY_STYLE = {
  fontFamily: "var(--font-hanken-grotesk), system-ui, sans-serif",
  fontWeight: 700,
  letterSpacing: "-0.02em",
} as const;

/** The handwritten signature, signed with a first name only. */
export const SIGNATURE_STYLE = {
  fontFamily: "var(--font-reenie-beanie), cursive",
} as const;
