"use client";

import { useId, useState } from "react";
import styles from "./onboarding.module.css";

type Step = { title: string; text?: string; choices?: string[] };

type OnboardingProps = {
  steps: Step[];
  /** The last screen. */
  end: { title: string; text?: string };
  /** Gets the choice made in each step. */
  onDone?: (answers: string[]) => void;
};

/** <Onboarding steps={[{ title: "Your role", choices: ["Design", "Code"] }]} end={{ title: "Done" }} /> */
export function Onboarding({ steps, end, onDone }: OnboardingProps) {
  const id = useId();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>(steps.map(() => ""));

  const step = steps[index];
  const { title, text } = step ?? end;

  const next = () => {
    if (index === steps.length - 1) onDone?.(answers);
    setIndex(index + 1);
  };

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        next();
      }}
      className={styles.root}
    >
      <div
        role="progressbar"
        aria-label="Steps done"
        aria-valuenow={index}
        aria-valuemin={0}
        aria-valuemax={steps.length}
        className={styles.progress}
      >
        {steps.map((item, at) => (
          <span
            key={item.title}
            className={`${styles.bar} ${at <= index ? styles.reached : styles.ahead}`}
          />
        ))}
      </div>
      <div aria-live="polite" className={styles.step} key={index}>
        {!step && (
          <span aria-hidden className={styles.check}>
            <svg width={20} height={20} fill="none" stroke="currentColor" strokeWidth={2.5}>
              <path d="M4 10.5l4 4l8-9" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        )}
        <h3 id={id} className={styles.title}>
          {title}
        </h3>
        {text && <p className={styles.text}>{text}</p>}
        {step?.choices && (
          <div role="radiogroup" aria-labelledby={id} className={styles.choices}>
            {step.choices.map((choice) => (
              <label
                key={choice}
                className={`${styles.choice} ${answers[index] === choice ? styles.picked : styles.idle}`}
              >
                <input
                  type="radio"
                  name={`${id}-${index}`}
                  checked={answers[index] === choice}
                  onChange={() => setAnswers(answers.with(index, choice))}
                  className={styles.radio}
                />
                {choice}
              </label>
            ))}
          </div>
        )}
      </div>
      <div className={styles.actions}>
        {index > 0 && (
          <button type="button" onClick={() => setIndex(index - 1)} className={styles.back}>
            Back
          </button>
        )}
        {step && (
          <button
            type="submit"
            disabled={Boolean(step.choices && !answers[index])}
            className={styles.next}
          >
            {index === steps.length - 1 ? "Finish" : "Continue"}
          </button>
        )}
      </div>
    </form>
  );
}
