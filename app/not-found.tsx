import { IconArrowLeft } from "@tabler/icons-react";
import Link from "next/link";
import { Layout } from "@/components/layout.tsx";
import { DISPLAY_STYLE } from "@/lib/fonts.ts";

export default function NotFound() {
  return (
    <Layout>
      <div className="pt:22">
        <h1 className="m:0 fs:4xl lh:2 c:text" style={DISPLAY_STYLE}>
          Nothing here
        </h1>
        <p className="mt:4 mb:0 fs:lg lh:5 c:text-dim">
          That page doesn't exist, or it isn't published yet.
        </p>
        <Link href="/" className="d:if ai:c g:2 mt:6 fs:sm td:none c:accent tp:c tdu:150">
          <IconArrowLeft size={14} stroke={2.2} />
          Back home
        </Link>
      </div>
    </Layout>
  );
}
