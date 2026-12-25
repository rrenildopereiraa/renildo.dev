"use client";

import { Fragment, useLayoutEffect, useRef } from "react";

const ROW = "d:f tp:a tdu:300 ttf:out-quart @st:o:0 @st:s:95 @st:f-b:xs @prm:tp:none";
const BUBBLE = "p:r max-w:80% px:3 py:2 btr:xl fs:sm ow:bw ws:pw";
const THEIR_BUBBLE = "bg:accent/15 bbrr:xl bblr:xs";

type Message = {
  id: number;
  text: string;
  mine?: boolean;
  /** Such as 18:04. */
  time?: string;
  /** Starts a new day above the message. */
  day?: string;
  /** Turns one tick into two, on your own messages. */
  read?: boolean;
  /** An emoji on the corner of the bubble. */
  reaction?: string;
};

/** One tick when it is sent, two when it is read. */
const Receipt = ({ read }: { read: boolean }) => (
  <svg
    role="img"
    aria-label={read ? "Read" : "Sent"}
    className="tp:a tdu:200 ttf:out-quart @st:o:0 @st:s:75 @st:f-b:xs @prm:tp:none"
    width={18}
    height={10}
    viewBox="0 0 18 10"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M1 5.5 4 8.5 10.5 1.5" />
    {read && <path d="M8.5 8 9 8.5 15.5 1.5" />}
  </svg>
);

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

/** The older messages fade out under the top of the card. */
const FADE = { maskImage: "linear-gradient(black 25%, transparent)" };

type MessagesProps = {
  messages: Message[];
  /** Shows the other person typing. */
  typing?: boolean;
  /** Reads new messages out to screen readers. */
  live?: boolean;
};

/** <Messages messages={[{ id: 1, text: "Hello!", time: "18:04", reaction: "👋" }]} typing /> */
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
      className="d:f fd:c jc:fe p:r w:80 max-w:100% h:96 px:4 pb:4 o:h br:xl bw:1 bs:s bc:border bg:surface bs-o:raised c:text"
    >
      <ol ref={list} className="p:r d:f fd:c g:3">
        {messages.map(({ id, text, mine, time, day, read = false, reaction }) => (
          <Fragment key={id}>
            {day && <li className="py:2 ta:c fs:xs c:text-dim">{day}</li>}
            <li data-id={id} className={`${ROW} ${mine ? "jc:fe tor:br" : "jc:fs tor:bl"}`}>
              <span
                className={`${BUBBLE} ${mine ? "bg:accent c:on-accent bblr:xl bbrr:xs" : THEIR_BUBBLE}`}
              >
                {text}
                <span className="fl:r d:f ai:c g:1 ml:2 mt:calc(0.125rem) fs:xs ws:nw o:80">
                  {time && <time>{time}</time>}
                  {mine && <Receipt key={read ? "read" : "sent"} read={read} />}
                </span>
                {reaction && (
                  <span
                    role="img"
                    aria-label={`Reaction: ${reaction}`}
                    className={`p:a t:-3 d:f ai:c jc:c w:7 h:6 br:9999 bw:1 bs:s bc:border bg:surface bs-o:raised fs:xs lh:1 tp:a tdu:300 ttf:out-quart @st:o:0 @st:s:25 @st:f-b:xs @prm:tp:none ${mine ? "l:-3" : "r:-3"}`}
                  >
                    {reaction}
                  </span>
                )}
              </span>
            </li>
          </Fragment>
        ))}
        {typing && (
          <li className={`${ROW} jc:fs tor:bl`}>
            <span className={`${BUBBLE} ${THEIR_BUBBLE}`}>{DOTS}</span>
          </li>
        )}
      </ol>
      <span aria-hidden className="p:a t:0 l:0 r:0 h:16 bg:surface" style={FADE} />
    </div>
  );
}
