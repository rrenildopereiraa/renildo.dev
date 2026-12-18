"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { BRAND_SECTIONS } from "@/brand/sections.ts";

/** The section list, with the one in view marked by an accent bar that slides. */
export function BrandNav() {
  const [active, setActive] = useState<string>(BRAND_SECTIONS[0].id);
  const [marker, setMarker] = useState({ top: 0, ready: false });
  const list = useRef<HTMLUListElement>(null);
  const links = useRef(new Map<string, HTMLAnchorElement>());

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

  // follow the active link, including when the loaded font changes its height
  useLayoutEffect(() => {
    const measure = () => {
      const link = links.current.get(active);
      if (!link) return;
      setMarker({ top: link.offsetTop + (link.offsetHeight - 16) / 2, ready: true });
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (list.current) observer.observe(list.current);
    return () => observer.disconnect();
  }, [active]);

  return (
    <nav aria-label="Sections">
      <ul ref={list} className="p:r m:0 p:0 lst:none d:f fd:c g:1">
        <span
          aria-hidden="true"
          className="p:a t:0 l:0 w:1 h:4 br:9999 bg:accent tp:ot tdu:200"
          style={{ transform: `translateY(${marker.top}px)`, opacity: marker.ready ? 1 : 0 }}
        />
        {BRAND_SECTIONS.map(({ id, label }) => {
          const current = active === id;
          return (
            <li key={id}>
              <a
                ref={(el) => {
                  if (el) links.current.set(id, el);
                  else links.current.delete(id);
                }}
                href={`#${id}`}
                aria-current={current ? "true" : undefined}
                onClick={() => setActive(id)}
                className={`d:f ai:c g:3 pl:4 py:1 fs:sm td:none tp:c tdu:150 h:c:accent ${
                  current ? "c:accent fw:500" : "c:text-dim"
                }`}
              >
                {label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
