"use client";

import { useId, useState } from "react";

// Colors to add to stylecent.config.mjs, under `theme.colors`:
//   surface:    { light: "#ffffff", dark: "#1a1d2e" }
//   text:       { light: "#1b1e33", dark: "#e7e9f6" }
//   "text-dim": { light: "#6b7192", dark: "#949ac0" }
//   accent:     { light: "#5d68cc", dark: "#bec6f2" }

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
      className="d:f fd:c w:100% max-w:88 min-h:90 p:6 br:xxl bw:1 bc:text/15 bg:surface bs-o:md c:text"
    >
      <div
        role="progressbar"
        aria-label="Steps done"
        aria-valuenow={index}
        aria-valuemin={0}
        aria-valuemax={steps.length}
        className="d:f g:1 mb:6"
      >
        {steps.map((item, at) => (
          <span
            key={item.title}
            className={`f:1 h:1 br:9999 tp:c tdu:300 @prm:tp:none ${at <= index ? "bg:accent" : "bg:text/10"}`}
          />
        ))}
      </div>
      <div
        aria-live="polite"
        className="d:f fd:c f:1 tp:ot tdu:300 ttf:eo @st:o:0 @st:tty:2 @prm:tp:none"
        key={index}
      >
        {!step && (
          <span
            aria-hidden
            className="d:f ai:c jc:c w:12 h:12 mb:4 br:9999 bg:indigo-7 bi-lg:b c:white"
          >
            <svg width={20} height={20} fill="none" stroke="currentColor" strokeWidth={2.5}>
              <path d="M4 10.5l4 4l8-9" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        )}
        <h3 id={id} className="fs:lg fw:600 lh:2">
          {title}
        </h3>
        {text && <p className="mt:1 fs:sm c:text-dim">{text}</p>}
        {step?.choices && (
          <div role="radiogroup" aria-labelledby={id} className="d:f fd:c g:2 mt:5">
            {step.choices.map((choice) => (
              <label
                key={choice}
                className={`d:f ai:c g:3 h:11 px:4 br:lg bw:1 fs:sm fw:500 c:p tp:c tdu:150 ${answers[index] === choice ? "bc:accent bg:accent/10" : "bc:text/15 h:bg:accent/10"}`}
              >
                <input
                  type="radio"
                  name={`${id}-${index}`}
                  checked={answers[index] === choice}
                  onChange={() => setAnswers(answers.with(index, choice))}
                  className="w:4 h:4 ac:indigo-7 fv:os:s fv:ow:2 fv:oo:2 fv:oc:accent"
                />
                {choice}
              </label>
            ))}
          </div>
        )}
      </div>
      <div className="d:f jc:sb mt:6">
        {index > 0 && (
          <button
            type="button"
            onClick={() => setIndex(index - 1)}
            className="ml:-4 h:10 px:4 br:lg fs:sm fw:500 c:text-dim h:c:text fv:os:s fv:ow:2 fv:oc:accent"
          >
            Back
          </button>
        )}
        {step && (
          <button
            type="submit"
            disabled={Boolean(step.choices && !answers[index])}
            className="h:10 px:5 ml:auto br:lg bg:indigo-7 bi-lg:b c:white fs:sm fw:600 d:o:40 a:s:97 fv:os:s fv:ow:2 fv:oo:2 fv:oc:accent"
          >
            {index === steps.length - 1 ? "Finish" : "Continue"}
          </button>
        )}
      </div>
    </form>
  );
}
