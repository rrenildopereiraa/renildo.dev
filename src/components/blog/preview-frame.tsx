"use client";

import { Button } from "@base-ui/react/button";
import { IconPlayerPauseFilled, IconPlayerPlayFilled } from "@tabler/icons-react";
import { type SyntheticEvent, Suspense, useEffect, useRef, useState } from "react";
import { FOCUS, Swap } from "@/components/ui/style.tsx";
import CodeBlock, { type CodeBlockTab } from "@/components/ui/code-block.tsx";
import { Playing } from "@/previews/demo.tsx";
import { CARDS, PREVIEWS, type PreviewName, STILL } from "@/previews/index.ts";

/** How far below the screen a preview starts to load. */
const MARGIN = "400px";

/**
 * A component running for real above its code. It is loaded only once it gets close to the screen.
 * It plays by itself while it is on the screen, until someone pauses it or
 * presses the component to use it.
 */
export function PreviewFrame({ name, files }: { name: PreviewName; files: CodeBlockTab[] }) {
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

  const plays = !STILL.includes(name);

  return (
    <div className="p:1 br:xxl bw:1 bs:s bc:border bg:surface-2">
      {/* the height is held before the preview loads, so the page barely moves when it does */}
      <div
        ref={ref}
        className={`p:r d:f ai:c jc:c min-h:40 ${name === "messages" ? "" : "pb:5"} ${CARDS.includes(name) ? "px:1 pt:11 @sm:pt:5" : "px:4 @sm:px:6 pt:5"}`}
      >
        {near && (
          <Suspense>
            <Playing value={on && visible}>
              <div
                onPointerDown={use}
                onKeyDown={(event) => event.key !== "Tab" && use(event)}
                className="d:f jc:c w:100% tp:o tdu:300 @st:o:0 @prm:tp:none"
              >
                <Preview />
              </div>
            </Playing>
          </Suspense>
        )}
        {/* in the empty corner; a card takes all the width of a phone, so there it goes above */}
        {plays && (
          <Button
            aria-label={on ? "Pause" : "Play"}
            onClick={() => setOn(!on)}
            className={`p:a t:1 r:1 d:f ai:c jc:c w:9 h:9 br:9999 c:text-dim h:c:text tp:c tdu:150 @prm:tp:none ${FOCUS}`}
          >
            <Swap
              swapped={!on}
              from={<IconPlayerPauseFilled className="w:5 h:5" />}
              to={<IconPlayerPlayFilled className="w:5 h:5" />}
            />
          </Button>
        )}
      </div>
      <CodeBlock
        tabs={files}
        shape="pill"
        className="br:xl"
        lineNumbers={false}
        maxLines={14}
        copyIconOnly
      />
    </div>
  );
}
