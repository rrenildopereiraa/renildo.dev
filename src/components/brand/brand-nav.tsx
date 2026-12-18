"use client";

import { useEffect, useState } from "react";
import { BRAND_SECTIONS } from "@/brand/sections.ts";
import { DISPLAY_STYLE } from "@/lib/fonts.ts";

/** The section list, chapter numbers leading each row and the one in view marked in accent. */
export function BrandNav() {
  const [active, setActive] = useState<string>(BRAND_SECTIONS[0].id);

  useEffect(() => {
    const sections = BRAND_SECTIONS.map(({ id }) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    // a section counts as current once its top passes the upper third of the viewport
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Sections" className="f:1 d:f fd:c">
      <ul className="m:0 p:0 lst:none d:f fd:c">
        {BRAND_SECTIONS.map(({ id, label }, index) => {
          const current = active === id;
          return (
            <li key={id} className="btw:1 bs:s bc:border">
              <a
                href={`#${id}`}
                aria-current={current ? "true" : undefined}
                onClick={() => setActive(id)}
                className={`d:f ai:c g:4 py:3 td:none tp:c tdu:150 h:c:accent ${
                  current ? "c:text" : "c:text-dim"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`w:12 fs:xl fw:500 lh:1 ${current ? "c:accent" : "c:text-dim/25"}`}
                  style={DISPLAY_STYLE}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className={`fs:sm ${current ? "fw:500" : ""}`}>{label}</span>
                {current && <span aria-hidden="true" className="ml:auto w:5 h:px bg:accent" />}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
