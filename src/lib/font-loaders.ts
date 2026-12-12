import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { Hanken_Grotesk, Reenie_Beanie } from "next/font/google";

/**
 * Headings: the variable grotesque the home page and project pages use.
 * Body and UI keep Geist Sans, and the monospace details keep Geist Mono.
 */
const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken-grotesk",
  display: "swap",
});

/** The handwritten signature in the footer and on the social card. */
const reenieBeanie = Reenie_Beanie({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-reenie-beanie",
  display: "swap",
});

/**
 * Classes that load the three families and define their CSS variables. Set
 * once, on <html>, by the root layout. Kept apart from `fonts.ts` because
 * `next/font` only runs in the app tree, and route handlers such as the
 * sitemap import the MDX components that read `fonts.ts`.
 */
export const FONT_CLASSES = `${GeistSans.variable} ${GeistMono.variable} ${hankenGrotesk.variable} ${reenieBeanie.variable}`;
