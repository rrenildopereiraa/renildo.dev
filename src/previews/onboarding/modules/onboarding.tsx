"use client";

import { type PointerEvent, type ReactNode, useRef, useState } from "react";
import styles from "./onboarding.module.css";

/** Each picture gets `on` while its step shows, and moves into place. */
type Scene = (props: { on: boolean }) => ReactNode;
type Step = { title: string; text: string; scene: Scene; tone: keyof typeof TONES };

const TONES = { indigo: styles.indigo, pink: styles.pink, green: styles.green };

const NOTES = [styles.cyanKey, styles.yellowKey, styles.orangeKey];

/** Three notes that fan out. */
export const Notes: Scene = ({ on }) =>
  NOTES.map((color, index) => {
    const side = on ? index - 1 : 0;
    return (
      <div
        key={color}
        className={styles.note}
        style={{ translate: `${side * 64}px ${Math.abs(side) * 14}px`, rotate: `${side * 12}deg` }}
      >
        <span className={`${styles.picture} ${color}`} />
        <span className={styles.line} />
        <span className={`${styles.line} ${styles.short}`} />
      </div>
    );
  });

const KEYS = [
  styles.orangeKey,
  styles.yellowKey,
  styles.greenKey,
  styles.cyanKey,
  styles.indigoKey,
  styles.violetKey,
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
  <div className={styles.keys}>
    {KEYS.map((color, index) => (
      <span
        key={color}
        className={`${styles.key} ${color} ${on ? styles.up : styles.low}`}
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
          className={`${styles.bit} ${KEYS[index % KEYS.length]} ${on ? styles.bitOut : styles.bitIn}`}
          style={{ translate: `${x}px ${y}px`, rotate: `${on ? index * 50 : 0}deg` }}
        />
      );
    })}
    <span className={`${styles.badge} ${on ? styles.big : styles.small}`}>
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
      className={styles.root}
    >
      <div aria-hidden className={styles.art}>
        {steps.map(({ title, scene: Picture, tone }, at) => (
          <div
            key={title}
            className={`${styles.scene} ${TONES[tone]}`}
            style={{ translate: `${(at - index) * 100}%` }}
          >
            <Picture on={at === index} />
          </div>
        ))}
      </div>
      {!last && (
        <button type="button" onClick={onDone} className={styles.skip}>
          Skip
        </button>
      )}
      <div className={styles.body}>
        <div key={index} className={styles.words}>
          <h3 className={styles.title}>{steps[index].title}</h3>
          <p className={styles.text}>{steps[index].text}</p>
        </div>
        <div role="img" aria-label={`Step ${index + 1} of ${steps.length}`} className={styles.dots}>
          {steps.map(({ title }, at) => (
            <span
              key={title}
              className={`${styles.dot} ${at === index ? styles.here : styles.there}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => (last ? onDone() : setIndex(index + 1))}
          className={styles.next}
        >
          {last ? "Get started" : "Continue"}
        </button>
      </div>
    </section>
  );
}
