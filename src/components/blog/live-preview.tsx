"use client";

import { type SyntheticEvent, Suspense, useEffect, useRef, useState } from "react";
import { Playing, Tried } from "@/previews/demo.tsx";
import { PREVIEWS, type PreviewName } from "@/previews/index.ts";

/** How far below the screen a preview starts to load. */
const MARGIN = "400px";

/** How long a preview waits after a touch before it plays by itself again. */
const REST = 4000;

/**
 * A component running for real, loaded only once it gets close to the screen.
 * It plays by itself while it is on the screen and nobody is using it, and stops
 * giving hints once someone has pressed something.
 */
export function LivePreview({ name }: { name: PreviewName }) {
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [used, setUsed] = useState(false);
  const [tried, setTried] = useState(false);
  const [still, setStill] = useState(true);

  useEffect(() => {
    if (!ref.current) return;
    const loader = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        loader.disconnect();
      },
      { rootMargin: MARGIN },
    );
    const player = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.6,
    });
    loader.observe(ref.current);
    player.observe(ref.current);

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setStill(motion.matches);
    update();
    motion.addEventListener("change", update);

    return () => {
      loader.disconnect();
      player.disconnect();
      motion.removeEventListener("change", update);
      clearTimeout(timer.current);
    };
  }, []);

  // the demo sends events of its own, which do not count as someone using it
  const use = (event: SyntheticEvent) => {
    if (!event.nativeEvent.isTrusted) return;
    clearTimeout(timer.current);
    setUsed(true);
  };
  const rest = (event: SyntheticEvent) => {
    if (!event.nativeEvent.isTrusted) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setUsed(false), REST);
  };

  const press = (event: SyntheticEvent) => {
    use(event);
    if (event.nativeEvent.isTrusted) setTried(true);
  };

  const Preview = PREVIEWS[name];

  // the height is held before the preview loads, so the page barely moves when it does
  return (
    <div
      ref={ref}
      onPointerEnter={use}
      onPointerDown={press}
      onKeyDown={press}
      onPointerLeave={rest}
      onPointerCancel={rest}
      onFocus={use}
      onBlur={rest}
      className="p:r d:f ai:c jc:c min-h:88 px:2 py:8 o:h br:xl bw:1 bs:s bc:border bg:surface bs-o:key"
    >
      {near && (
        <Suspense>
          <Playing value={visible && !used && !still}>
            <Tried value={tried}>
              <div className="max-w:100% tp:o tdu:300 @st:o:0 @prm:tp:none">
                <Preview />
              </div>
            </Tried>
          </Playing>
        </Suspense>
      )}
    </div>
  );
}
