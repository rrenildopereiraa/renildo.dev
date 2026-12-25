"use client";

import { Button } from "@base-ui/react/button";
import { IconArrowsExchange } from "@tabler/icons-react";
import { useState } from "react";
import CodeBlock, { type CodeBlockTab } from "@/components/ui/code-block.tsx";
import { FOCUS, RADIUS } from "@/components/ui/style";

const NAMES = { stylecent: "Stylecent", modules: "CSS Modules" };

type Styling = keyof typeof NAMES;

/** A component and its styles, with one button that switches how they are styled. */
export function PreviewCode({ files }: { files: Record<Styling, CodeBlockTab[]> }) {
  const [styling, setStyling] = useState<Styling>("stylecent");
  const other = styling === "stylecent" ? "modules" : "stylecent";

  return (
    <div className="pt:1">
      <CodeBlock
        tabs={files[styling]}
        lineNumbers={false}
        maxLines={14}
        action={
          <Button
            onClick={() => setStyling(other)}
            aria-label={`${NAMES[styling]}, switch to ${NAMES[other]}`}
            className={`${FOCUS} ${RADIUS.item.rounded} d:f fs:0 ai:c g:1 h:7 px:2 bw:1 bg:raised bs-o:key bc:rim c:label fw:500 us:none c:p h:bg:well`}
          >
            <IconArrowsExchange aria-hidden className="w:4 h:4 c:hint" />
            <span className="fs:xs">{NAMES[styling]}</span>
          </Button>
        }
      />
    </div>
  );
}
