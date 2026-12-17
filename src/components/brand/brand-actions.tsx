"use client";

import { IconCheck, IconCopy, IconDownload, IconFileTypePdf } from "@tabler/icons-react";
import { useState } from "react";
import type { BrandGuide } from "@/brand/types.ts";
import Button from "../ui/button.tsx";

function cssVariables(guide: BrandGuide): string {
  const name = (color: string) => color.toLowerCase().replace(/\s+/g, "-");
  const lines = guide.colors.map(
    (c) => `  --${guide.slug}-${name(c.name)}: light-dark(${c.light}, ${c.dark});`,
  );
  return `:root {\n  color-scheme: light dark;\n${lines.join("\n")}\n}\n`;
}

const ICON = "w:4 h:4";

/** Download, copy and print, for whoever takes the brand elsewhere. */
export function BrandActions({ guide }: { guide: BrandGuide }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(cssVariables(guide));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="d:f fd:c ai:fs g:1">
      <Button
        variant="ghost"
        size="sm"
        icon={<IconDownload className={ICON} aria-hidden="true" />}
        render={<a href={`/project/${guide.slug}/brand.zip`} download />}
        nativeButton={false}
      >
        Download all assets
      </Button>
      <Button
        variant="ghost"
        size="sm"
        icon={
          copied ? (
            <IconCheck className={ICON} aria-hidden="true" />
          ) : (
            <IconCopy className={ICON} aria-hidden="true" />
          )
        }
        onClick={copy}
      >
        {copied ? "Copied" : "Copy colors as CSS"}
      </Button>
      <Button
        variant="ghost"
        size="sm"
        icon={<IconFileTypePdf className={ICON} aria-hidden="true" />}
        onClick={() => window.print()}
      >
        Guide as PDF
      </Button>
    </div>
  );
}
