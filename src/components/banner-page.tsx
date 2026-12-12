"use client";

import { useHotkey } from "@tanstack/react-hotkeys";
import { useState } from "react";
import { MONO_STYLE } from "@/lib/fonts.ts";
import { BannerDialog } from "./banner-dialog.tsx";

export function BannerPage() {
  const [open, setOpen] = useState(true);

  useHotkey("Mod+Alt+Shift+B", () => setOpen(true));

  return (
    <>
      <BannerDialog open={open} onOpenChange={setOpen} />

      <div className="pt:24 max-w:140">
        <p className="m:0 fs:sm lh:4 c:text-dim" style={MONO_STYLE}>
          Press Ctrl + Alt + Shift + B (⌘ + ⌥ + Shift + B on a Mac) to open the banner builder
          again.
        </p>
      </div>
    </>
  );
}
