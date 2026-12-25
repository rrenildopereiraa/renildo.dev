"use client";

import { createContext, type ReactNode, useContext, useEffect, useRef, useState } from "react";

/** Whether the previews inside play by themselves right now. */
export const Playing = createContext(false);

/** Whether someone has pressed something inside, so a hint has done its job. */
export const Tried = createContext(false);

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
  /** What to try, in a word or two beside the dot. */
  hint: string;
  children: ReactNode;
};

/**
 * Shows what there is to try: a soft dot moves over the preview, and the
 * component gets the same events a real pointer sends. It starts over at the
 * end, and goes away for good once someone tries it.
 */
export function Demo({ script, hint, children }: DemoProps) {
  const tried = useContext(Tried);
  const playing = useContext(Playing) && !tried;
  const root = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const circle = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const next = useRef(0);

  useEffect(() => {
    const box = root.current;
    const pointer = dot.current;
    const finger = circle.current;
    if (!playing || !box || !pointer || !finger) return;

    let stopped = false;
    let over: Element | null = null;
    let held: Element | null = null;
    // where the dot is, from the corner of the preview, so scrolling does not matter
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
      pointer.style.translate = `${spot.x}px ${spot.y}px`;
      // on the side with more room
      if (label.current) {
        label.current.style.translate = spot.x > box.offsetWidth / 2 ? "-100%" : "0";
      }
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
      if (stopped || (!move.press && !move.drag)) return;

      await sleep(150);
      if (stopped) return;
      finger.style.scale = "0.8";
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
      if (stopped) return;
      await sleep(150);
      if (stopped) return;
      send(target, "pointerup");
      held = null;
      finger.style.scale = "1";
      if (move.press) target.click();
    };

    const play = async () => {
      await sleep(400);
      if (stopped) return;
      pointer.style.opacity = "1";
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
      pointer.style.opacity = "0";
      finger.style.scale = "1";
      if (held) send(held, "pointercancel");
      held = null;
      enter(null);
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
    <div ref={root} className="p:r">
      {children}
      <div
        ref={dot}
        aria-hidden
        className="p:a l:-3 t:-3 zi:50 pe:none o:0"
        style={{ transition: "opacity 300ms" }}
      >
        <div
          ref={circle}
          className="w:6 h:6 br:9999 bw:2 bs:s bc:white bg:text/40 bs-o:md tp:ot tdu:150"
        />
        <span
          ref={label}
          className="p:a l:3 t:7 px:2 py:1 br:9999 bg:text c:surface bs-o:md fs:xs fw:600 lh:1 ws:nw tp:ot tdu:300"
        >
          {hint}
        </span>
      </div>
    </div>
  );
}
