"use client";

import { Tooltip } from "@base-ui/react/tooltip";
import type { ReactNode } from "react";
import { SkulletProvider } from "skullet/react";
import { SKELETON_THEME } from "@/lib/skeleton.ts";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <SkulletProvider theme={SKELETON_THEME}>
      <Tooltip.Provider delay={200}>{children}</Tooltip.Provider>
    </SkulletProvider>
  );
}
