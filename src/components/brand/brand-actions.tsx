import { IconDownload } from "@tabler/icons-react";
import type { BrandGuide } from "@/brand/types.ts";
import Button from "../ui/button.tsx";

const ICON = "w:4 h:4";

/** The one action the guide offers: every asset, in one archive. */
export function BrandActions({ guide }: { guide: BrandGuide }) {
  return (
    <Button
      variant="ghost"
      size="sm"
      icon={<IconDownload className={ICON} aria-hidden="true" />}
      render={<a href={`/project/${guide.slug}/brand.zip`} download />}
      nativeButton={false}
      className="jc:fs"
    >
      Download all assets
    </Button>
  );
}
