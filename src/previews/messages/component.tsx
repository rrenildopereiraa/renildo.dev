"use client";

import { Fragment, type ReactNode, useLayoutEffect, useRef } from "react";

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
      className="p:r d:f fd:c jc:fe f:1 min-h:0 px:4 pb:4 o:h bg:surface c:text"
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

/** The signal, the network and the battery. */
const STATUS = (
  <svg aria-hidden width={58} height={12} viewBox="0 0 58 12" fill="currentColor">
    {[4, 6.5, 9, 12].map((height, bar) => (
      <rect key={height} x={bar * 4} y={12 - height} width={2.8} height={height} rx={0.8} />
    ))}
    <path d="M27 11.5 20 4a10 10 0 0 1 14 0Z" />
    <rect x={38.5} y={0.5} width={16} height={11} rx={3} fill="none" stroke="currentColor" />
    <rect x={40.5} y={2.5} width={10} height={7} rx={1.3} />
    <rect x={55.8} y={4} width={1.6} height={4} rx={0.8} />
  </svg>
);

const KEY = "p:a w:1 bg:zinc-7";

type PhoneProps = { title: string; time: string; children: ReactNode };

/** The top of a phone, to stand on the edge below it. It is as tall as its container lets it. */
export function Phone({ title, time, children }: PhoneProps) {
  return (
    <div className="p:r w:80 max-w:100% h:112 us:none">
      <span aria-hidden className={`${KEY} t:28 l:calc(-3px) h:12 bblr:sm btlr:sm`} />
      <span aria-hidden className={`${KEY} t:44 l:calc(-3px) h:12 bblr:sm btlr:sm`} />
      <span aria-hidden className={`${KEY} t:36 r:calc(-3px) h:16 bbrr:sm btrr:sm`} />
      {/* the metal edge, then the black glass, then the screen */}
      <div className="p:r h:100% pt:calc(3px) px:calc(3px) btr:calc(3.25rem) bg:zinc-6 bi-lg:b">
        <div className="h:100% pt:2 px:2 btr:calc(3.0625rem) bg:black">
          <div className="p:r d:f fd:c h:100% o:h btr:calc(2.5625rem) bg:surface c:text">
            <span
              aria-hidden
              className="p:a t:3 l:50% w:3 h:3 ml:calc(-0.375rem) br:9999 bg:black"
            />
            <div aria-hidden className="d:f ai:c jc:sb px:7 pt:3 fs:xs fw:600 fvn:tn">
              {time}
              {STATUS}
            </div>
            <div className="py:3 bbw:1 bs:s bc:border ta:c fs:sm fw:600">{title}</div>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
