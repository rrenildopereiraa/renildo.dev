"use client";

import type { ColorScheme } from "@/lib/theme.ts";
import { useColorScheme } from "@/lib/use-color-scheme.ts";
import ThemeSwitcher from "./ui/theme-switcher.tsx";

/** The switcher calls following the system `system`; the site, `auto`. */
const TO_SWITCHER = { light: "light", dark: "dark", auto: "system" } as const;
const FROM_SWITCHER: Record<string, ColorScheme> = { light: "light", dark: "dark", system: "auto" };

export function ThemeToggle() {
  const { scheme, set } = useColorScheme();

  return (
    <ThemeSwitcher
      iconOnly
      size="sm"
      shape="pill"
      value={TO_SWITCHER[scheme]}
      onValueChange={(next) => set(FROM_SWITCHER[next] ?? "auto")}
    />
  );
}
