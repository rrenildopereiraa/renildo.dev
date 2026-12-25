// <AvatarStack people={[{ name: "Ana", image: "/ana.jpg" }]} max={4} />
//
// Colors to add under `theme.colors` in stylecent.config.mjs:
//   surface:     { light: "#ffffff", dark: "#1a1d2e" }
//   "surface-2": { light: "#eef0fb", dark: "#1f2237" }
//   text:        { light: "#1b1e33", dark: "#e7e9f6" }
//   accent:      { light: "#5d68cc", dark: "#bec6f2" }
"use client";

import { useState } from "react";

type Person = { name: string; image?: string };

const CIRCLE =
  "d:f ai:c jc:c w:12 h:12 p:0 br:9999 bw:3 bs:s bc:surface bg:surface-2 c:text fs:sm fw:600";

export function AvatarStack({ people, max = 4 }: { people: Person[]; max?: number }) {
  const [open, setOpen] = useState(false);
  const extra = people.length - max;

  return (
    <div className="d:f ai:c">
      <ul className="d:f m:0 p:0 lst:none">
        {people.map((person, index) => {
          const hidden = index >= max && !open;
          return (
            <li
              key={person.name}
              inert={hidden}
              className={`fc:ml:0 tp:a tdu:300 ttf:eo h:tty:-1 @prm:tp:none ${hidden ? "ml:-12 o:0" : "ml:-3"}`}
            >
              {person.image ? (
                <img
                  src={person.image}
                  alt={person.name}
                  width={48}
                  height={48}
                  className={`${CIRCLE} of:c`}
                />
              ) : (
                <span role="img" aria-label={person.name} className={CIRCLE}>
                  {person.name[0]}
                </span>
              )}
            </li>
          );
        })}
      </ul>
      {extra > 0 && (
        <button
          type="button"
          aria-expanded={open}
          aria-label={open ? "Show fewer people" : `Show ${extra} more people`}
          onClick={() => setOpen(!open)}
          className={`${CIRCLE} p:r ml:-3 c:p h:c:accent fv:os:s fv:ow:2 fv:oc:accent`}
        >
          {open ? "−" : `+${extra}`}
        </button>
      )}
    </div>
  );
}
