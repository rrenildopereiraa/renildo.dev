"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { PREVIEWS, type PreviewName } from "@/previews/index.ts";
import { SHEET } from "./sheet.ts";

/** How far below the screen a preview starts to load. */
const MARGIN = "400px";

/** A component running for real, loaded only once it gets close to the screen. */
export function LivePreview({ name }: { name: PreviewName }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: MARGIN },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const Preview = PREVIEWS[name];

  // the height is set before the preview loads, so nothing below it moves
  return (
    <div ref={ref} className={`${SHEET} d:f ai:c jc:c min-h:56 px:2 py:8`}>
      {near && (
        <Suspense>
          <div className="max-w:100% tp:o tdu:300 @st:o:0 @prm:tp:none">
            <Preview />
          </div>
        </Suspense>
      )}
    </div>
  );
}
