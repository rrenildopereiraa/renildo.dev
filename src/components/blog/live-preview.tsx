"use client";

import { Button } from "@base-ui/react/button";
import { IconPlayerPauseFilled, IconPlayerPlayFilled } from "@tabler/icons-react";
import { type SyntheticEvent, Suspense, useEffect, useRef, useState } from "react";
import { FOCUS, RADIUS } from "@/components/ui/style";
import { Playing } from "@/previews/demo.tsx";
import { PREVIEWS, type PreviewName, STILL } from "@/previews/index.ts";

/** How far below the screen a preview starts to load. */
const MARGIN = "400px";

/**
 * A component running for real, loaded only once it gets close to the screen.
 * It plays by itself while it is on the screen, until someone pauses it or
 * presses the component to use it.
 */
export function LivePreview({ name }: { name: PreviewName }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [on, setOn] = useState(true);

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
    const update = () => setOn(!motion.matches);
    update();
    motion.addEventListener("change", update);

    return () => {
      loader.disconnect();
      player.disconnect();
      motion.removeEventListener("change", update);
    };
  }, []);

  // the demo sends events of its own, which do not count as someone using it
  const use = (event: SyntheticEvent) => {
    if (event.nativeEvent.isTrusted) setOn(false);
  };

  const Preview = PREVIEWS[name];
  const Icon = on ? IconPlayerPauseFilled : IconPlayerPlayFilled;

  // the height is held before the preview loads, so the page barely moves when it does
  return (
    <div
      ref={ref}
      className="p:r d:f ai:c jc:c min-h:88 px:2 py:10 o:h br:xl bw:1 bs:s bc:border bg:surface bs-o:key"
    >
      {near && (
        <Suspense>
          <Playing value={on && visible}>
            <div
              onPointerDown={use}
              onKeyDown={(event) => event.key !== "Tab" && use(event)}
              className="max-w:100% tp:o tdu:300 @st:o:0 @prm:tp:none"
            >
              <Preview />
            </div>
          </Playing>
        </Suspense>
      )}
      {!STILL.includes(name) && (
        <Button
          onClick={() => setOn(!on)}
          aria-label={on ? "Pause" : "Play"}
          className={`${FOCUS} ${RADIUS.item.rounded} p:a b:1 r:1 d:f ai:c jc:c w:8 h:8 bw:0 bg:transparent c:hint c:p h:bg:well h:c:label`}
        >
          <Icon aria-hidden className="w:4 h:4" />
        </Button>
      )}
    </div>
  );
}
