import { readFileSync } from "node:fs";
import path from "node:path";

const GEIST = path.join(process.cwd(), "node_modules/geist/dist/fonts");
const ASSETS = path.join(process.cwd(), "src/assets/fonts");

function file(...parts: string[]) {
  return readFileSync(path.join(...parts));
}

/**
 * The site's families for Satori, which reads TrueType but not WOFF2. Geist
 * Sans and Mono ship TTFs in the `geist` package; the heading and signature
 * faces are committed under `src/assets/fonts`.
 */
export function ogFonts() {
  return [
    {
      name: "Geist",
      data: file(GEIST, "geist-sans/Geist-Regular.ttf"),
      weight: 400 as const,
      style: "normal" as const,
    },
    {
      name: "Geist",
      data: file(GEIST, "geist-sans/Geist-SemiBold.ttf"),
      weight: 600 as const,
      style: "normal" as const,
    },
    {
      name: "Geist Mono",
      data: file(GEIST, "geist-mono/GeistMono-Regular.ttf"),
      weight: 400 as const,
      style: "normal" as const,
    },
    {
      name: "Hanken Grotesk",
      data: file(ASSETS, "hanken-grotesk-700.ttf"),
      weight: 700 as const,
      style: "normal" as const,
    },
    {
      name: "Reenie Beanie",
      data: file(ASSETS, "reenie-beanie-400.ttf"),
      weight: 400 as const,
      style: "normal" as const,
    },
  ];
}
