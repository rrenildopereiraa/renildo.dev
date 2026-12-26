import type { ReactNode } from "react";
import { WavyRule } from "@/components/wavy-rule.tsx";
import { MONO_STYLE } from "@/lib/fonts.ts";
import styles from "./section-title.module.css";

/** A post's heading: the site's section line, numbered in order and linkable. */
export function SectionTitle({ children }: { children?: ReactNode }) {
  const id = typeof children === "string" ? children.toLowerCase().replace(/\W+/g, "-") : undefined;

  return (
    <div
      id={id}
      className={`d:f ai:c g:3 mt:18 mb:5 smt:8 fs:xs c:text-dim ${styles.title}`}
      style={MONO_STYLE}
    >
      <h2 className="m:0 ff:var(--font-geist-sans) fw:600 ls:2 fs:md c:text">{children}</h2>
      <WavyRule className="f:1" />
    </div>
  );
}
