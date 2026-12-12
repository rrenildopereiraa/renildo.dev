"use client";

import { useHotkey } from "@tanstack/react-hotkeys";
import { usePathname, useRouter } from "next/navigation";

/**
 * An uncommon chord for a page no visitor needs: Ctrl/⌘ + Alt + Shift + B.
 * Nothing in the UI advertises it, so a recruiter only finds the banner by
 * asking for it.
 */
export function BannerHotkey() {
  const router = useRouter();
  const pathname = usePathname();

  useHotkey(pathname === "/banner" ? null : "Mod+Alt+Shift+B", () => router.push("/banner"));

  return null;
}
