"use client";

import { type PointerEvent, type ReactNode, useRef, useState } from "react";

// Colors to add to stylecent.config.mjs, under `theme.colors`:
//   surface:    { light: "#ffffff", dark: "#1a1d2e" }
//   text:       { light: "#1b1e33", dark: "#e7e9f6" }
//   "text-dim": { light: "#6b7192", dark: "#949ac0" }
//   accent:     { light: "#5d68cc", dark: "#bec6f2" }

const LINE = "h:2 br:9999 bg:slate-3";
const ORANGE_KEY = "bg:orange-7 bc:orange-9";
const YELLOW_KEY = "bg:yellow-6 bc:yellow-8";

/** Each picture gets `on` while its step shows, and moves into place. */
type Scene = (props: { on: boolean }) => ReactNode;
type Step = { title: string; text: string; scene: Scene; tone: keyof typeof TONES };

const TONES = { indigo: "bg:indigo-7", pink: "bg:pink-7", green: "bg:green-8" };

const NOTES = ["bg:cyan-7 bc:cyan-9", YELLOW_KEY, ORANGE_KEY];

/** Three notes that fan out. */
export const Notes: Scene = ({ on }) =>
  NOTES.map((color, index) => {
    const side = on ? index - 1 : 0;
    return (
      <div
        key={color}
        className="p:a d:f fd:c g:2 w:24 h:32 p:3 br:xl bg:white bi-lg:b bs-o:lg tp:ot tdu:700 ttf:eo @prm:tp:none"
        style={{ translate: `${side * 64}px ${Math.abs(side) * 14}px`, rotate: `${side * 12}deg` }}
      >
        <span className={`h:12 br:lg ${color}`} />
        <span className={LINE} />
        <span className={`${LINE} w:60%`} />
      </div>
    );
  });

const KEYS = [
  ORANGE_KEY,
  YELLOW_KEY,
  "bg:green-7 bc:green-9",
  "bg:cyan-7 bc:cyan-9",
  "bg:indigo-7 bc:indigo-9",
  "bg:violet-7 bc:violet-9",
];

const Check = ({ size }: { size: number }) => (
  <svg
    aria-hidden
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={3}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 13l4.5 4.5L19 7" />
  </svg>
);

/** Six color keys that pop up one after another. */
export const Colors: Scene = ({ on }) => (
  <div className="d:g gtc:3 g:3">
    {KEYS.map((color, index) => (
      <span
        key={color}
        className={`d:f ai:c jc:c w:14 h:14 br:xl bi-lg:b bbw:4 c:white tp:ot tdu:500 ttf:eo @prm:tp:none ${color} ${on ? "tty:0 o:100" : "tty:6 o:0"}`}
        style={{ transitionDelay: `${on ? 200 + index * 80 : 0}ms` }}
      >
        {index === 4 && <Check size={24} />}
      </span>
    ))}
  </div>
);

/** A check, with confetti around it. */
export const Party: Scene = ({ on }) => (
  <>
    {Array.from({ length: 12 }, (_, index) => {
      const angle = (index / 12) * 2 * Math.PI;
      const far = on ? 78 + (index % 3) * 14 : 0;
      const x = Math.round(Math.cos(angle) * far * 1.3);
      const y = Math.round(Math.sin(angle) * far);
      return (
        <span
          key={index}
          className={`p:a br:sm w:3 h:3 tp:ot tdu:700 ttf:eo @prm:tp:none ${KEYS[index % KEYS.length]} ${on ? "o:100" : "o:0"}`}
          style={{ translate: `${x}px ${y}px`, rotate: `${on ? index * 50 : 0}deg` }}
        />
      );
    })}
    <span
      className={`d:f ai:c jc:c w:24 h:24 br:9999 bg:white bi-lg:b bbw:4 bc:slate-4 bs-o:lg c:green-8 tp:ot tdu:500 ttf:eo @prm:tp:none ${on ? "s:100" : "s:50"}`}
    >
      <Check size={48} />
    </span>
  </>
);

// how far a finger goes before it counts as a swipe, in pixels
const SWIPE = 40;

type OnboardingProps = { steps: Step[]; onDone: () => void };

/** <Onboarding steps={[{ title: "Hello", text: "Welcome.", scene: Notes, tone: "indigo" }]} onDone={close} /> */
export function Onboarding({ steps, onDone }: OnboardingProps) {
  const [index, setIndex] = useState(0);
  const start = useRef(0);
  const last = index === steps.length - 1;

  const swipe = (event: PointerEvent) => {
    const moved = event.clientX - start.current;
    if (Math.abs(moved) < SWIPE) return;
    setIndex(Math.min(steps.length - 1, Math.max(0, index - Math.sign(moved))));
  };

  return (
    <section
      aria-label="Welcome"
      onPointerDown={(event) => {
        start.current = event.clientX;
      }}
      onPointerUp={swipe}
      className="p:r w:80 max-w:100% o:h br:xxl bw:1 bc:text/15 bg:surface bs-o:lg c:text us:none ta:py"
    >
      <div aria-hidden className="p:r h:60 o:h">
        {steps.map(({ title, scene: Picture, tone }, at) => (
          <div
            key={title}
            className={`p:a i:0 d:f ai:c jc:c bi-lg:b tp:ot tdu:500 ttf:eo @prm:tp:none ${TONES[tone]}`}
            style={{ translate: `${(at - index) * 100}%` }}
          >
            <Picture on={at === index} />
          </div>
        ))}
      </div>
      {!last && (
        <button
          type="button"
          onClick={onDone}
          className="p:a t:3 r:3 zi:10 h:7 px:3 br:9999 bg:black/20 c:white fs:xs fw:600 fv:os:s fv:ow:2 fv:oc:white"
        >
          Skip
        </button>
      )}
      <div className="d:f fd:c ai:c p:6 ta:c">
        <div key={index} className="min-h:20 tp:ot tdu:400 ttf:eo @st:o:0 @st:tty:2 @prm:tp:none">
          <h3 className="fs:xl fw:600 lh:2 ls:2">{steps[index].title}</h3>
          <p className="mt:2 fs:sm c:text-dim">{steps[index].text}</p>
        </div>
        <div
          role="img"
          aria-label={`Step ${index + 1} of ${steps.length}`}
          className="d:f g:2 my:5"
        >
          {steps.map(({ title }, at) => (
            <span
              key={title}
              className={`h:2 br:9999 tp:a tdu:300 ttf:eo @prm:tp:none ${at === index ? "w:6 bg:accent" : "w:2 bg:text/20"}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => (last ? onDone() : setIndex(index + 1))}
          className="w:100% h:12 br:xl bg:indigo-7 bi-lg:b bbw:4 bc:indigo-9 c:white fs:sm fw:600 tp:a tdu:100 @prm:tp:none a:mt:calc(3px) a:h:calc(3rem-3px) a:bbw:1 fv:os:s fv:ow:2 fv:oo:3 fv:oc:accent"
        >
          {last ? "Get started" : "Continue"}
        </button>
      </div>
    </section>
  );
}
