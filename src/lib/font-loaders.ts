import { DM_Sans } from "next/font/google";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";

/**
 * Headings: DM Sans, an open geometric sans close to the Circular Lemon Squeezy
 * sets its headings in. Body and UI keep Geist Sans, and monospace details Geist Mono.
 */
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

/**
 * Classes that load the three families and define their CSS variables. Set
 * once, on <html>, by the root layout. Kept apart from `fonts.ts` because
 * `next/font` only runs in the app tree, and route handlers such as the
 * sitemap import the MDX components that read `fonts.ts`.
 */
export const FONT_CLASSES = `${GeistSans.variable} ${GeistMono.variable} ${dmSans.variable}`;
