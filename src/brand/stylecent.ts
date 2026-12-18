import type { BrandGuide } from "./types.ts";

const INTER = "var(--font-inter), sans-serif";

const DIR = "/brand/stylecent";

export const stylecent: BrandGuide = {
  slug: "stylecent",
  name: "Stylecent",
  tagline:
    "Let your agent write the styles while Stylecent ships them as one lightweight stylesheet with the full power of atomic CSS.",
  intro:
    "Stylecent is an atomic CSS framework made for agents to write: classes are property initials and value initials, checked by a linter and shipped as one stylesheet. The mark is two overlapping sheets in one blue, beside a plain lowercase wordmark.",
  facts: [
    { label: "Product", text: "CSS framework" },
    { label: "Since", text: "2026" },
    { label: "Site", text: "stylecentcss.com" },
    { label: "License", text: "MIT" },
  ],
  site: "stylecentcss.com",
  marks: {
    logoLight: `${DIR}/stylecent-logo-on-light.svg`,
    logoDark: `${DIR}/stylecent-logo-on-dark.svg`,
    markLight: `${DIR}/stylecent-mark-on-light.svg`,
    markDark: `${DIR}/stylecent-mark-on-dark.svg`,
    logoRatio: 142.94 / 24,
    markRatio: 1,
    lightNote:
      "Ink wordmark beside the blue mark, on white. The default for the site, the README and the docs.",
    darkNote: "Near-white wordmark beside the lighter blue mark, on the dark page color.",
    placement: [
      {
        label: "Clear space",
        text: "Keep half the mark’s width free on every side. Nothing else enters that box.",
      },
      {
        label: "In code and terminals",
        text: "Use the wordmark as plain text, lowercase, with no mark.",
      },
      {
        label: "Next to other logos",
        text: "Mark only, at the same height as the partner’s mark.",
      },
    ],
  },
  tiles: { light: "#ffffff", dark: "#15171c" },
  colors: [
    { name: "Page", light: "#ffffff", dark: "#15171c", share: 45 },
    { name: "Ink", light: "#09090b", dark: "#fafafa", share: 20 },
    { name: "Brand", light: "#296ff0", dark: "#296ff0", share: 15 },
    { name: "Mark", light: "#2563eb", dark: "#5b8cff", share: 10 },
    { name: "Border", light: "#e4e4e7", dark: "#2b2f38", share: 10 },
  ],
  pairs: [
    { label: "Ink on page", background: "#ffffff", foreground: "#09090b" },
    { label: "Ink on dark page", background: "#15171c", foreground: "#fafafa" },
    { label: "Accent on page", background: "#ffffff", foreground: "#2563eb" },
    { label: "White on brand", background: "#296ff0", foreground: "#ffffff" },
    { label: "Dim accent as text", background: "#ffffff", foreground: "#93b4f5" },
  ],
  colorRules: [
    {
      label: "One blue",
      text: "Brand blue stays the same in both schemes, so the primary button reads the same everywhere.",
    },
    {
      label: "Neutrals carry the page",
      text: "Page, ink and border do most of the work. Blue marks actions and the logo.",
    },
    {
      label: "Dim accent is decoration",
      text: "It fails as text on white, so it is for fills and outlines only.",
    },
  ],
  typefaces: [
    {
      name: "Inter",
      family: INTER,
      weight: 600,
      role: "Everything: wordmark, headings and body",
      notes: "400, 500 and 600. One family keeps the site light. SIL Open Font License.",
    },
  ],
  scale: {
    heading: { family: INTER, name: "Inter", weight: 600, tracking: "-0.02em" },
    body: { family: INTER, name: "Inter", weight: 400, tracking: "0em" },
    base: 16,
    ratio: 1.2,
    sample: "d:f jc:sb is display flex, space between",
  },
  voice: [
    {
      label: "Show the class",
      text: "Lead with the class name, then the CSS it writes.",
    },
    {
      label: "No comparisons",
      text: "Explain a decision on its own terms, never against another library.",
    },
    {
      label: "Lowercase name in code",
      text: "stylecentcss in commands and package names, Stylecent in prose.",
    },
  ],
  openGraph: { image: `${DIR}/og.png`, title: "Stylecent: atomic CSS for your agent" },
  screenshots: [
    { url: "https://stylecentcss.com/docs/get-started", image: `${DIR}/shots/get-started.png` },
    { url: "https://stylecentcss.com/docs/color-system", image: `${DIR}/shots/color-system.png` },
    { url: "https://stylecentcss.com/docs/field-sizing", image: `${DIR}/shots/field-sizing.png` },
  ],
  exports: [
    { label: "Logo, light · SVG", href: `${DIR}/stylecent-logo-on-light.svg` },
    { label: "Logo, light · PNG", href: `${DIR}/stylecent-logo-on-light.png` },
    { label: "Logo, dark · SVG", href: `${DIR}/stylecent-logo-on-dark.svg` },
    { label: "Logo, dark · PNG", href: `${DIR}/stylecent-logo-on-dark.png` },
    { label: "Mark, light · SVG", href: `${DIR}/stylecent-mark-on-light.svg` },
    { label: "Mark, light · PNG", href: `${DIR}/stylecent-mark-on-light.png` },
    { label: "Mark, dark · SVG", href: `${DIR}/stylecent-mark-on-dark.svg` },
    { label: "Mark, dark · PNG", href: `${DIR}/stylecent-mark-on-dark.png` },
    { label: "App icon · SVG", href: `${DIR}/icon.svg` },
    { label: "Open Graph · PNG", href: `${DIR}/og.png` },
  ],
};
