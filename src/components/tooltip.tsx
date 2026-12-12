"use client";

import type { ReactElement, ReactNode } from "react";
import TooltipBase from "./ui/tooltip.tsx";

/** The tooltip on the element it wraps, as the site uses it everywhere. */
export function Tooltip({
  content,
  children,
}: {
  content: ReactNode;
  children: ReactElement<{ className?: string }>;
}) {
  return <TooltipBase content={content} render={children} sideOffset={8} />;
}
