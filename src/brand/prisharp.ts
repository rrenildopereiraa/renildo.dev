import type { BrandGuide } from "./types.ts";

const SERIF = "var(--font-instrument-serif), serif";
const MONO = "var(--font-geist-mono), ui-monospace, monospace";
const OUTFIT = "var(--font-outfit), sans-serif";

const DIR = "/brand/prisharp";

export const prisharp: BrandGuide = {
  slug: "prisharp",
  name: "Prisharp",
  tagline: "See what any site is built with, and the evidence for each.",
  intro:
    "Prisharp is a browser extension and a website. Open it on any page and it names the technologies behind it, each with the proof it found. The identity stays quiet so the findings lead: a faceted mark, a serif wordmark and a cool palette.",
  facts: [
    { label: "Product", text: "Extension + website" },
    { label: "Since", text: "2026" },
    { label: "Site", text: "prisharp.com" },
    { label: "Code", text: "github.com/rrenildopereiraa/prisharp.com" },
  ],
  site: "prisharp.com",
  marks: {
    logoLight: `${DIR}/prisharp-logo-on-light.svg`,
    logoDark: `${DIR}/prisharp-logo-on-dark.svg`,
    markLight: `${DIR}/prisharp-mark-on-light.svg`,
    markDark: `${DIR}/prisharp-mark-on-dark.svg`,
    logoRatio: 195.57 / 50.16,
    markRatio: 40 / 48,
    lightNote:
      "Text color wordmark beside the mark in its light shade, on paper or white. The default for the site and documents.",
    darkNote:
      "Light wordmark beside the mark in its pale shade, on dark paper. Keep the lower facets at 60% in both versions.",
    placement: [
      {
        label: "Clear space",
        text: "Keep half the mark’s width free on every side. Nothing else enters that box.",
      },
      {
        label: "Over imagery",
        text: "Only over flat or blurred areas. When the picture is busy, put the lockup on a paper tile.",
      },
      {
        label: "Next to other logos",
        text: "Match cap heights, separate with a thin rule, and keep the clear space on both sides.",
      },
    ],
  },
  tiles: { light: "#f3f4f7", dark: "#0d0f14" },
  colors: [
    { name: "Paper", light: "#f3f4f7", dark: "#0d0f14", share: 40 },
    { name: "Text", light: "#101218", dark: "#eef0f5", share: 20 },
    { name: "Accent", light: "#2b44ff", dark: "#8394ff", share: 15 },
    { name: "Mark", light: "#8394ff", dark: "#b7c2ff", share: 15 },
    { name: "Hint", light: "#5b6070", dark: "#9aa1b2", share: 10 },
  ],
  pairs: [
    { label: "Text on paper", background: "#f3f4f7", foreground: "#101218" },
    { label: "Text on dark paper", background: "#0d0f14", foreground: "#eef0f5" },
    { label: "Accent on paper", background: "#f3f4f7", foreground: "#2b44ff" },
    { label: "Hint on paper", background: "#f3f4f7", foreground: "#5b6070" },
    { label: "Mark color as text", background: "#f3f4f7", foreground: "#8394ff" },
  ],
  colorRules: [
    {
      label: "Paper first",
      text: "Most of every layout is paper. Color marks what you can act on.",
    },
    {
      label: "Accent for actions",
      text: "Links, buttons and the selected state. Never large fills.",
    },
    {
      label: "Mark color is for the mark",
      text: "It fails as text on paper, so it stays in the logo and illustrations.",
    },
  ],
  typefaces: [
    {
      name: "Instrument Serif",
      family: SERIF,
      weight: 400,
      role: "Logo and headings",
      notes: "Regular only. Tight tracking at display sizes. SIL Open Font License.",
    },
    {
      name: "Geist Mono",
      family: MONO,
      weight: 400,
      role: "Site text and data",
      notes: "400 for body, 500 for labels. SIL Open Font License.",
    },
    {
      name: "Outfit",
      family: OUTFIT,
      weight: 400,
      role: "Extension popup",
      notes: "400 and 600, for small screens. SIL Open Font License.",
    },
  ],
  scale: {
    heading: { family: SERIF, name: "Instrument Serif", weight: 400, tracking: "-0.02em" },
    body: { family: MONO, name: "Geist Mono", weight: 400, tracking: "0em" },
    base: 15,
    ratio: 1.25,
    sample: "Built with Next.js, served by Vercel",
  },
  voice: [
    {
      label: "Evidence before claims",
      text: "Every finding names where it came from: a header, a script, a cookie.",
    },
    {
      label: "Short and plain",
      text: "One idea per sentence. Name the technology, then the proof.",
    },
    {
      label: "Serif for titles only",
      text: "Headings in Instrument Serif, everything else in Geist Mono.",
    },
  ],
  openGraph: { image: `${DIR}/og.png`, title: "Prisharp: see what any site is built with" },
  screenshots: [
    { url: "https://www.prisharp.com/docs/technologies/", image: `${DIR}/shots/technologies.png` },
    { url: "https://www.prisharp.com/", image: `${DIR}/shots/home.png` },
    {
      url: "https://chromewebstore.google.com/detail/prisharp-see-what-any-sit/ahjcmijihodolfhcdeapnbmpihkoolhn?hl=en",
      image: `${DIR}/shots/chrome-web-store.png`,
    },
  ],
  exports: [
    { label: "Logo, light · SVG", href: `${DIR}/prisharp-logo-on-light.svg` },
    { label: "Logo, light · PNG", href: `${DIR}/prisharp-logo-on-light.png` },
    { label: "Logo, dark · SVG", href: `${DIR}/prisharp-logo-on-dark.svg` },
    { label: "Logo, dark · PNG", href: `${DIR}/prisharp-logo-on-dark.png` },
    { label: "Mark, light · SVG", href: `${DIR}/prisharp-mark-on-light.svg` },
    { label: "Mark, light · PNG", href: `${DIR}/prisharp-mark-on-light.png` },
    { label: "Mark, dark · SVG", href: `${DIR}/prisharp-mark-on-dark.svg` },
    { label: "Mark, dark · PNG", href: `${DIR}/prisharp-mark-on-dark.png` },
    { label: "App icon · SVG", href: `${DIR}/icon.svg` },
    { label: "Open Graph · PNG", href: `${DIR}/og.png` },
  ],
};
