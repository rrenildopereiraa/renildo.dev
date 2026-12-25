import type { ReactNode } from "react";

// Colors to add to stylecent.config.mjs, under `theme.colors`:
//   text:       { light: "#1b1e33", dark: "#e7e9f6" }
//   "text-dim": { light: "#6b7192", dark: "#949ac0" }
//   accent:     { light: "#5d68cc", dark: "#bec6f2" }

type MessageProps = { children: ReactNode; name?: string; time?: string; mine?: boolean };

/** <Message name="Ana Costa" time="9:41">Hello!</Message> */
export function Message({ children, name, time, mine = false }: MessageProps) {
  return (
    <div className={`d:f fd:c g:1 max-w:80% c:text ${mine ? "as:fe ai:fe" : "as:fs ai:fs"}`}>
      {name && <span className="px:3 fs:xs fw:500 c:text-dim">{name}</span>}
      <div
        className={`px:4 py:2 btr:xxl fs:sm ow:bw ws:pw ${mine ? "bg:indigo-7 bblr:xxl bi-lg:b c:white bbrr:sm" : "bg:accent/15 bbrr:xxl bblr:sm"}`}
      >
        {children}
      </div>
      {time && <span className="px:3 fs:xs c:text-dim fvn:tn">{time}</span>}
    </div>
  );
}
