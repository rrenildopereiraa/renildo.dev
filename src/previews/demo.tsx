"use client";

import { createContext, type ReactNode, useContext, useEffect, useRef, useState } from "react";

/** Whether the previews inside play by themselves right now. */
export const Playing = createContext(false);

/** Counts up every `ms` while the preview plays. */
export function useTick(ms: number) {
  const playing = useContext(Playing);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setTick((count) => count + 1), ms);
    return () => clearInterval(timer);
  }, [playing, ms]);

  return tick;
}

export type Move = {
  /** The element to go to: a selector, and which of its matches. */
  to: string;
  at?: number;
  /** Where on the element, from 0 to 1. The middle, unless set. */
  x?: number;
  y?: number;
  /** Presses once there. */
  press?: boolean;
  /** Picks the element up and puts it down this many pixels away. */
  drag?: { x?: number; y?: number };
  /** Picks it up and puts it down on the element this selects. */
  dragTo?: string;
  /** How long the way there takes, and the rest after it. */
  time?: number;
  wait?: number;
};

type Point = { x: number; y: number };

const EVENT = {
  bubbles: true,
  cancelable: true,
  pointerId: 1,
  pointerType: "mouse",
  isPrimary: true,
};

const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);

type DemoProps = {
  script: Move[];
  children: ReactNode;
};

/**
 * Uses the component as a person would: it gets the same events a real pointer
 * sends, over and over. Paused, it stays as it is and goes on from there.
 */
export function Demo({ script, children }: DemoProps) {
  const playing = useContext(Playing);
  const root = useRef<HTMLDivElement>(null);
  const next = useRef(0);

  useEffect(() => {
    const box = root.current;
    if (!playing || !box) return;

    let stopped = false;
    let over: Element | null = null;
    let held: Element | null = null;
    // where the pointer is, from the corner of the preview, so scrolling does not matter
    let spot: Point = { x: box.offsetWidth * 0.7, y: box.offsetHeight * 0.8 };

    const send = (target: Element, type: string, relatedTarget: Element | null = null) => {
      const { left, top } = box.getBoundingClientRect();
      const place = { clientX: left + spot.x, clientY: top + spot.y };
      target.dispatchEvent(new PointerEvent(type, { ...EVENT, ...place, relatedTarget }));
    };

    const enter = (element: Element | null) => {
      if (element === over) return;
      if (over) send(over, "pointerout", element);
      if (element) send(element, "pointerover", over);
      over = element;
    };

    const place = () => {
      if (held) return send(held, "pointermove");
      const { left, top } = box.getBoundingClientRect();
      const under = document.elementFromPoint(left + spot.x, top + spot.y);
      enter(under && box.contains(under) ? under : null);
      if (over) send(over, "pointermove");
    };

    const sleep = (ms: number) => new Promise((done) => setTimeout(done, ms));

    const glide = (to: Point, time: number) =>
      new Promise<void>((done) => {
        const from = spot;
        const start = performance.now();
        const step = (now: number) => {
          if (stopped) return done();
          const t = ease(Math.min(1, Math.max(0, now - start) / time));
          spot = { x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t };
          place();
          if (t < 1) requestAnimationFrame(step);
          else done();
        };
        requestAnimationFrame(step);
      });

    const act = async ({ to, at = 0, x: across = 0.5, y: down = 0.5, ...move }: Move) => {
      const target = box.querySelectorAll<HTMLElement>(to)[at];
      if (!target) return sleep(200);
      const area = target.getBoundingClientRect();
      const { left, top } = box.getBoundingClientRect();
      const goal = {
        x: area.left - left + area.width * across,
        y: area.top - top + area.height * down,
      };
      await glide(goal, move.time ?? 700);
      if (stopped || (!move.press && !move.drag && !move.dragTo)) return;

      await sleep(150);
      if (stopped) return;
      held = target;
      // the browser only captures pointers that exist
      for (let node: Element | null = target; node && node !== box; node = node.parentElement) {
        node.setPointerCapture = () => {};
      }
      send(target, "pointerdown");
      if (move.drag) {
        await sleep(200);
        if (stopped) return;
        const { x = 0, y = 0 } = move.drag;
        await glide({ x: goal.x + x, y: goal.y + y }, 1000);
      }
      const aim = move.dragTo && box.querySelector(move.dragTo)?.getBoundingClientRect();
      if (aim) {
        const { left, top } = box.getBoundingClientRect();
        await glide(
          { x: aim.left - left + aim.width / 2, y: aim.top - top + aim.height / 2 },
          1000,
        );
      }
      if (stopped) return;
      await sleep(200);
      if (stopped) return;
      send(target, "pointerup");
      held = null;
      if (move.press) target.click();
    };

    const play = async () => {
      await sleep(400);
      while (!stopped) {
        const move = script[next.current % script.length];
        next.current += 1;
        await act(move);
        if (!stopped) await sleep(move.wait ?? 700);
      }
    };
    void play();

    const stop = () => {
      if (stopped) return;
      stopped = true;
      if (held) send(held, "pointercancel");
      held = null;
    };

    // lets go before the component hears of the real press, so the two never mix
    const yieldTo = (event: Event) => {
      if (event.isTrusted) stop();
    };
    box.addEventListener("pointerdown", yieldTo, { capture: true });

    return () => {
      stop();
      box.removeEventListener("pointerdown", yieldTo, { capture: true });
    };
  }, [playing, script]);

  return (
    <div ref={root} className="d:f jc:c w:100%">
      {children}
    </div>
  );
}
