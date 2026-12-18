import { readFile } from "node:fs/promises";
import path from "node:path";
import { zipSync } from "fflate";
import { notFound } from "next/navigation";
import { BRAND_GUIDES, getBrandGuide } from "@/brand/index.ts";

export const dynamic = "force-static";

export function generateStaticParams() {
  return BRAND_GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getBrandGuide(slug);
  if (!guide) notFound();

  const files: Record<string, Uint8Array> = {};
  for (const file of guide.exports.flatMap((item) => item.files)) {
    const data = await readFile(path.join(process.cwd(), "public", file.href));
    files[path.basename(file.href)] = new Uint8Array(data);
  }

  return new Response(zipSync(files) as unknown as BodyInit, {
    headers: {
      "content-type": "application/zip",
      "content-disposition": `attachment; filename="${guide.slug}-brand.zip"`,
    },
  });
}
