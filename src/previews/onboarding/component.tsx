"use client";

import { type PointerEvent, type ReactNode, useRef } from "react";

/** Each picture gets `on` while its step shows, and moves into place. */
type Scene = (props: { on: boolean }) => ReactNode;
type Step = { title: string; text: string; scene: Scene };

const MOVE = "tp:a tdu:500 ttf:out-quart @prm:tp:none";

// what changes comes into focus: put it on an element whose key is the text
const SWAP = "tp:a tdu:300 ttf:out-quart @st:o:0 @st:s:95 @st:f-b:xs @prm:tp:none";

/** Three notes that fan out. */
export const Notes: Scene = ({ on }) =>
  [-1, 1, 0].map((place) => {
    const side = on ? place : 0;
    return (
      <div
        key={place}
        className={`p:a d:g g:2 w:20 p:2 br:lg bw:1 bs:s bc:border bg:surface bs-o:raised ${MOVE}`}
        style={{ translate: `${side * 56}px ${Math.abs(side) * 10}px`, rotate: `${side * 10}deg` }}
      >
        <span className={`h:10 br:sm ${place === 0 ? "bg:accent" : "bg:accent/25"}`} />
        <span className="h:1 br:9999 bg:text/15" />
        <span className="w:60% h:1 br:9999 bg:text/15" />
      </div>
    );
  });

const Check = ({ size }: { size: number }) => (
  <svg
    aria-hidden
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 13l4.5 4.5L19 7" />
  </svg>
);

const SHADES = ["bg:accent/20", "bg:accent/40", "bg:accent", "bg:accent/60", "bg:accent/80"];

/** Five colors that rise one after another, with one picked. */
export const Colors: Scene = ({ on }) => (
  <div className="d:f g:2 p:2 br:9999 bw:1 bs:s bc:border bg:surface bs-o:raised">
    {SHADES.map((shade, index) => (
      <span
        key={shade}
        className={`d:f ai:c jc:c w:9 h:9 br:9999 c:on-accent ${shade} ${MOVE} ${on ? "" : "o:0 s:50 f-b:xs"}`}
        style={{ transitionDelay: `${on ? 150 + index * 70 : 0}ms` }}
      >
        {index === 2 && <Check size={16} />}
      </span>
    ))}
  </div>
);

/** A check, with rings that spread out from it. */
export const Done: Scene = ({ on }) => (
  <>
    {[40, 28].map((size, index) => (
      <span
        key={size}
        className={`p:a br:9999 bg:accent/15 ${size === 40 ? "w:40 h:40" : "w:28 h:28"} ${MOVE} ${on ? "" : "o:0 s:50 f-b:xs"}`}
        style={{ transitionDelay: `${on ? 250 - index * 100 : 0}ms` }}
      />
    ))}
    <span
      className={`p:r d:f ai:c jc:c w:14 h:14 br:9999 bg:accent c:on-accent bs-o:tactile ${MOVE} ${on ? "" : "o:0 s:50 f-b:xs"}`}
    >
      <Check size={24} />
    </span>
  </>
);

// how far a finger goes before it counts as a swipe, in pixels
const SWIPE = 40;

const BUTTON =
  "f:1 h:9 br:lg bw:1 bs:s fs:sm fw:500 tp:a tdu:150 ttf:eo @prm:tp:none fv:os:s fv:ow:2 fv:oo:2 fv:oc:accent";
const PRESS = "a:tty:px a:bs-o:pressed";

type OnboardingProps = {
  steps: Step[];
  /** The step on screen, from 0. */
  step: number;
  onStep: (step: number) => void;
  /** The button on the last step. */
  onDone: () => void;
};

/** <Onboarding step={step} onStep={setStep} onDone={close} steps={[{ title: "Hello", text: "Welcome.", scene: Notes }]} /> */
export function Onboarding({ steps, step: index, onStep, onDone }: OnboardingProps) {
  const start = useRef(0);
  const first = index === 0;
  const last = index === steps.length - 1;

  // there is nothing before the first step, or after the last
  const go = (to: number) => {
    if (to >= 0 && to < steps.length) onStep(to);
  };

  const swipe = (event: PointerEvent) => {
    const moved = event.clientX - start.current;
    if (Math.abs(moved) < SWIPE) return;
    go(index - Math.sign(moved));
  };

  return (
    <section
      aria-label="Welcome"
      onPointerDown={(event) => {
        start.current = event.clientX;
      }}
      onPointerUp={swipe}
      className="w:80 max-w:100% p:5 br:xl bw:1 bs:s bc:border bg:surface bs-o:raised c:text us:none ta:py"
    >
      <div aria-hidden className="p:r h:44 o:h br:lg bg:surface-2">
        {steps.map(({ title, scene: Picture }, at) => (
          <div
            key={title}
            className={`p:a i:0 d:f ai:c jc:c ${MOVE}`}
            style={{ translate: `${(at - index) * 100}%` }}
          >
            <Picture on={at === index} />
          </div>
        ))}
      </div>
      <div key={index} className={`mt:5 ta:c ${SWAP}`}>
        <h3 className="fs:md fw:500">{steps[index].title}</h3>
        <p className="mt:1 fs:sm c:text-dim">{steps[index].text}</p>
      </div>
      <div
        role="img"
        aria-label={`Step ${index + 1} of ${steps.length}`}
        className="d:f jc:c g:1 my:5"
      >
        {steps.map(({ title }, at) => (
          <span
            key={title}
            className={`h:1 br:9999 tp:a tdu:300 ttf:eo @prm:tp:none ${at === index ? "w:5 bg:accent" : "w:1 bg:text/20"}`}
          />
        ))}
      </div>
      <div className="d:f g:2">
        <button
          type="button"
          // not `disabled`, which would take the keyboard's focus away
          aria-disabled={first}
          onClick={() => go(index - 1)}
          className={`${BUTTON} ${first ? "" : PRESS} bg:surface bc:border c:text bs-o:raised`}
        >
          <span className={`d:b tp:o tdu:150 ttf:eo @prm:tp:none ${first ? "o:40" : ""}`}>
            Back
          </span>
        </button>
        <button
          type="button"
          onClick={() => (last ? onDone() : go(index + 1))}
          className={`${BUTTON} ${PRESS} bg:accent bc:black/15 c:on-accent bs-o:tactile`}
        >
          <span key={last ? "Get started" : "Continue"} className={`d:b ${SWAP}`}>
            {last ? "Get started" : "Continue"}
          </span>
        </button>
      </div>
    </section>
  );
}
