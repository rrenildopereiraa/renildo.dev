import { ImageResponse } from "next/og";
import { Banner } from "@/lib/banner.tsx";
import { type BannerScale, isBannerSize } from "@/lib/banner-formats.ts";
import { ogFonts } from "@/lib/og-fonts.ts";
import { faviconData, getProjects } from "@/lib/projects.ts";

export const dynamic = "force-dynamic";

function dimension(value: string | null) {
  if (!value) return undefined;
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) ? parsed : undefined;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const width = dimension(searchParams.get("width"));
  const height = dimension(searchParams.get("height"));

  if (width === undefined || height === undefined || !isBannerSize(width, height)) {
    return new Response("Banner needs a width and height between the allowed sizes.", {
      status: 400,
    });
  }

  const scale: BannerScale = searchParams.get("scale") === "2" ? 2 : 1;
  const projects = await Promise.all(
    (await getProjects()).map(async (project) => ({
      ...project,
      favicon: (await faviconData(project.favicon)) ?? "",
    })),
  );

  return new ImageResponse(<Banner size={{ width, height }} scale={scale} projects={projects} />, {
    width: width * scale,
    height: height * scale,
    fonts: ogFonts(),
  });
}
