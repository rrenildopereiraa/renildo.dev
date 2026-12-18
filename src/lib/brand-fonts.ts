import { Instrument_Serif, Inter, Outfit } from "next/font/google";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument-serif",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

/** The brand guides' own typefaces, loaded only on those pages. */
export const BRAND_FONT_CLASSES = `${instrumentSerif.variable} ${outfit.variable} ${inter.variable}`;
