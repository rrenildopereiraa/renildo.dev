import { renderToBuffer } from "@react-pdf/renderer";
import { CvDocument } from "@/components/cv-document.tsx";
import { cv } from "@/cv.config.ts";

export const dynamic = "force-static";

export async function GET() {
  const pdf = await renderToBuffer(CvDocument());

  return new Response(pdf as unknown as BodyInit, {
    headers: {
      "content-type": "application/pdf",
      "content-disposition": `attachment; filename="${cv.fileName}.pdf"`,
    },
  });
}
