import { ImageResponse } from "next/og";
import { OG_SIZE, OgCard } from "@/components/og-card.tsx";
import { ogFonts } from "@/lib/og-fonts.ts";
import { site } from "@/site.config.ts";

export const alt = `${site.name} · ${site.hero}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <OgCard
      eyebrow={site.name}
      title={site.hero}
      description={site.description}
      footnote={site.role}
    />,
    { ...size, fonts: ogFonts() },
  );
}
