"use client";

import { useEffect, useState } from "react";
import { BRAND_SECTIONS } from "@/brand/sections.ts";

/** The section list, with the one in view marked. */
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
    <nav aria-label="Sections">
      <ul className="m:0 p:0 lst:none d:f fd:c g:1">
        {BRAND_SECTIONS.map(({ id, label }) => {
          const current = active === id;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={current ? "true" : undefined}
                onClick={() => setActive(id)}
                className={`d:f ai:c g:3 py:1 fs:sm td:none tp:c tdu:150 h:c:text ${
                  current ? "c:text fw:500" : "c:text-dim"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`w:1 h:4 br:9999 ${current ? "bg:text" : "bg:transparent"}`}
                />
                {label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
