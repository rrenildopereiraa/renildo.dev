"use client";

import { useLayoutEffect, useRef } from "react";

// Colors to add to stylecent.config.mjs, under `theme.colors`:
//   text:       { light: "#1b1e33", dark: "#e7e9f6" }
//   "text-dim": { light: "#6b7192", dark: "#949ac0" }
//   accent:     { light: "#5d68cc", dark: "#bec6f2" }

const ROW = "d:f tp:ot tdu:300 ttf:eo @st:o:0 @st:s:95 @prm:tp:none";
const BUBBLE = "max-w:80% px:4 py:2 btr:xxl fs:sm ow:bw ws:pw";
const THEIR_BUBBLE = "bg:accent/15 bbrr:xxl bblr:sm";

type Message = { id: number; text: string; mine?: boolean };

/** Three dots that take turns. */
const DOTS = (
  <span role="img" aria-label="Typing" className="d:f ai:c h:5 c:text-dim">
    <svg aria-hidden width={26} height={6} fill="currentColor">
      {[0, 1, 2].map((dot) => (
        <circle key={dot} cx={3 + dot * 10} cy={3} r={3} opacity={0.3}>
          <animate
            attributeName="opacity"
            values="0.3;1;0.3;0.3"
            dur="1.2s"
            begin={`${dot * 0.2}s`}
            repeatCount="indefinite"
          />
        </circle>
      ))}
    </svg>
  </span>
);

type MessagesProps = {
  messages: Message[];
  /** Shows the other person typing. */
  typing?: boolean;
  /** Reads new messages out to screen readers. */
  live?: boolean;
};

/** <Messages messages={[{ id: 1, text: "Hello!" }]} typing /> */
export function Messages({ messages, typing = false, live = true }: MessagesProps) {
  const list = useRef<HTMLOListElement>(null);
  const last = useRef({ id: 0, bottom: 0 });

  // the older messages slide up to make room for a new one
  useLayoutEffect(() => {
    if (!list.current) return;
    const height = list.current.offsetHeight;
    const bottomOf = (id?: number) => {
      const row = list.current?.querySelector<HTMLElement>(`[data-id="${id}"]`);
      return row && height - row.offsetTop - row.offsetHeight;
    };

    const now = bottomOf(last.current.id);
    const moved = typeof now === "number" ? now - last.current.bottom : 0;
    if (moved && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      list.current.animate([{ translate: `0 ${moved}px` }, { translate: "0 0" }], {
        duration: 300,
        easing: "ease-out",
      });
    }
    const id = messages.at(-1)?.id ?? 0;
    last.current = { id, bottom: bottomOf(id) ?? 0 };
  }, [messages, typing]);

  return (
    <div
      role="log"
      aria-live={live ? "polite" : "off"}
      aria-label="Messages"
      className="d:f fd:c jc:fe w:100% h:80 o:h c:text"
      style={{ maskImage: "linear-gradient(transparent, black 5rem)" }}
    >
      <ol ref={list} className="p:r d:f fd:c g:2">
        {messages.map(({ id, text, mine }) => (
          <li key={id} data-id={id} className={`${ROW} ${mine ? "jc:fe tor:br" : "jc:fs tor:bl"}`}>
            <span
              className={`${BUBBLE} ${mine ? "bg:indigo-7 bi-lg:b c:white bblr:xxl bbrr:sm" : THEIR_BUBBLE}`}
            >
              {text}
            </span>
          </li>
        ))}
        {typing && (
          <li className={`${ROW} jc:fs tor:bl`}>
            <span className={`${BUBBLE} ${THEIR_BUBBLE}`}>{DOTS}</span>
          </li>
        )}
      </ol>
    </div>
  );
}
