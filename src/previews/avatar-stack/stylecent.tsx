"use client";

import { useState } from "react";

// Colors to add to stylecent.config.mjs, under `theme.colors`:
//   surface:     { light: "#ffffff", dark: "#1a1d2e" }
//   "surface-2": { light: "#eef0fb", dark: "#1f2237" }
//   text:        { light: "#1b1e33", dark: "#e7e9f6" }

type Person = { name: string; image?: string };

type Ring = "line" | "color" | "inside";

const CIRCLE = "d:f ai:c jc:c w:12 h:12 p:0 br:9999 bs:s bc:surface os:s fs:xs fw:600 us:none";

const RINGS: Record<Ring, string> = {
  line: "bw:3 ow:1",
  color: "bw:2 ow:2",
  inside: "bw:2 ow:2 oo:-4",
};

const TONES = [
  { fill: "bg:indigo-7", ring: "oc:indigo-7" },
  { fill: "bg:pink-7", ring: "oc:pink-7" },
  { fill: "bg:cyan-8", ring: "oc:cyan-8" },
  { fill: "bg:violet-7", ring: "oc:violet-7" },
  { fill: "bg:orange-8", ring: "oc:orange-8" },
  { fill: "bg:sky-9", ring: "oc:sky-9" },
  { fill: "bg:green-8", ring: "oc:green-8" },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("");

/** <AvatarStack people={[{ name: "Ana Costa" }]} max={4} ring="line" /> */
export function AvatarStack({
  people,
  max = 4,
  ring = "line",
}: {
  people: Person[];
  max?: number;
  ring?: Ring;
}) {
  const [open, setOpen] = useState(false);
  const extra = people.length - max;

  return (
    <div className="d:f ai:c">
      <ul className="d:f m:0 p:0 lst:none">
        {people.map((person, index) => {
          const hidden = index >= max && !open;
          const tone = TONES[index % TONES.length];
          const outline = { line: "oc:text/20", color: tone.ring, inside: "oc:white/40" }[ring];
          const circle = `${CIRCLE} ${RINGS[ring]} ${outline}`;
          return (
            <li
              key={person.name}
              inert={hidden}
              className={`fc:ml:0 tp:a tdu:300 ttf:eo h:tty:-1 @prm:tp:none ${hidden ? "ml:-12 o:0" : "ml:-3"}`}
            >
              {person.image ? (
                <img src={person.image} alt={person.name} className={`${circle} of:c`} />
              ) : (
                <span
                  role="img"
                  aria-label={person.name}
                  className={`${circle} bi-lg:b c:white ${tone.fill}`}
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
          className={`${CIRCLE} ${RINGS[ring]} p:r ml:-3 oc:text/20 bg:surface-2 c:text c:p fv:ow:2 fv:oc:indigo`}
        >
          {open ? "−" : `+${extra}`}
        </button>
      )}
    </div>
  );
}
