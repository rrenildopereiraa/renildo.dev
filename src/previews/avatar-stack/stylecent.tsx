"use client";

import { useState } from "react";

// Colors to add to stylecent.config.mjs, under `theme.colors`:
//   surface:     { light: "#ffffff", dark: "#1a1d2e" }
//   "surface-2": { light: "#eef0fb", dark: "#1f2237" }
//   text:        { light: "#1b1e33", dark: "#e7e9f6" }

type Person = { name: string; image?: string };

const CIRCLE = "d:f ai:c jc:c w:12 h:12 p:0 br:9999 bw:3 bs:s bc:surface fs:xs fw:600 us:none";

const TONES = [
  "bg:indigo-7",
  "bg:pink-7",
  "bg:cyan-8",
  "bg:violet-7",
  "bg:orange-8",
  "bg:sky-9",
  "bg:green-8",
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("");

/** <AvatarStack people={[{ name: "Ana Costa" }]} max={4} /> */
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
                <img src={person.image} alt={person.name} className={`${CIRCLE} of:c`} />
              ) : (
                <span
                  role="img"
                  aria-label={person.name}
                  className={`${CIRCLE} bi-lg:b c:white ${TONES[index % TONES.length]}`}
                >
                  {initials(person.name)}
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
          className={`${CIRCLE} p:r ml:-3 bg:surface-2 c:text c:p fv:os:s fv:ow:2 fv:oc:indigo`}
        >
          {open ? "−" : `+${extra}`}
        </button>
      )}
    </div>
  );
}
