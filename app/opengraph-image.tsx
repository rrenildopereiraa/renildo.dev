import { ImageResponse } from "next/og";
import { OG_SIZE, OgCard } from "@/components/og-card.tsx";
import { ogFonts } from "@/lib/og-fonts.ts";
import { site } from "@/site.config.ts";

const TITLE = "Hey, I'm Renildo.";

export const alt = `${site.name} · ${TITLE}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <OgCard
      eyebrow={site.name}
      title={TITLE}
      description={site.description}
      footnote={site.role}
    />,
    { ...size, fonts: ogFonts() },
  );
}
