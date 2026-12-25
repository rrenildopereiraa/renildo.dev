"use client";

import { Avatar as Base } from "@base-ui/react/avatar";
import { useState } from "react";

// Colors to add to stylecent.config.mjs, under `theme.colors`:
//   surface:     { light: "#ffffff", dark: "#1a1d2e" }
//   "surface-2": { light: "#eef0fb", dark: "#1f2237" }
//   text:        { light: "#1b1e33", dark: "#e7e9f6" }
//   accent:      { light: "#5d68cc", dark: "#bec6f2" }

type Size = "sm" | "md" | "lg";
type Status = "online" | "away" | "busy";
type Ring = "line" | "color" | "inside";
type Person = { name: string; image?: string };

const SIZES: Record<Size, string> = {
  sm: "w:8 h:8 fs:xs",
  md: "w:12 h:12 fs:sm",
  lg: "w:16 h:16 fs:lg",
};

const STATUSES: Record<Status, string> = {
  online: "bg:green-6",
  away: "bg:yellow-6",
  busy: "bg:red-6",
};

const RINGS: Record<Ring, string> = {
  line: "bw:3 ow:1 oc:text/20",
  color: "bw:2 ow:2",
  inside: "bw:2 ow:2 oo:-4 oc:white/40",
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

/** The same name always gets the same color. */
const toneOf = (name: string) => {
  const sum = name.split("").reduce((total, letter) => total + letter.charCodeAt(0), 0);
  return TONES[sum % TONES.length];
};

/** A photo, or the initials when there is none or it does not load. */
function Face({ name, image, tone = toneOf(name) }: Person & { tone?: (typeof TONES)[number] }) {
  return (
    <Base.Root className="d:b w:100% h:100%">
      {image && <Base.Image src={image} alt="" className="d:b w:100% h:100% br:9999 of:c" />}
      <Base.Fallback
        className={`d:f ai:c jc:c w:100% h:100% br:9999 bi-lg:b c:white fw:600 ${tone.fill}`}
      >
        {initials(name)}
      </Base.Fallback>
    </Base.Root>
  );
}

/** <Avatar name="Ana Costa" image="/ana.jpg" size="md" status="online" /> */
export function Avatar({
  name,
  image,
  size = "md",
  status,
}: Person & { size?: Size; status?: Status }) {
  return (
    <span
      role="img"
      aria-label={status ? `${name}, ${status}` : name}
      className={`p:r d:if fs:0 br:9999 us:none ${SIZES[size]} os:s ow:1 oo:2 oc:text/20`}
    >
      <Face name={name} image={image} />
      {status && (
        <span
          className={`p:a b:0 r:0 w:calc(25%+2px) h:calc(25%+2px) br:9999 bw:2 bc:surface tp:c tdu:300 @prm:tp:none ${STATUSES[status]}`}
        />
      )}
    </span>
  );
}

type AvatarStackProps = { people: Person[]; max?: number; ring?: Ring };

/** <AvatarStack people={[{ name: "Ana Costa" }]} max={4} ring="line" /> */
export function AvatarStack({ people, max = 4, ring = "line" }: AvatarStackProps) {
  const [open, setOpen] = useState(false);
  const extra = people.length - max;

  return (
    <div className="d:f ai:c us:none">
      <ul className="d:f">
        {people.map((person, index) => {
          const hidden = index >= max && !open;
          const tone = TONES[index % TONES.length];
          return (
            <li
              key={person.name}
              role="img"
              aria-label={person.name}
              aria-hidden={hidden}
              className={`w:12 h:12 br:9999 bs:s bc:surface os:s fs:xs tp:a tdu:300 ttf:eo h:tty:-1 @prm:tp:none ${RINGS[ring]} ${ring === "color" ? tone.ring : ""} ${hidden ? "ml:-12 o:0" : "ml:-3 fc:ml:0"}`}
            >
              <Face {...person} tone={tone} />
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
          className="p:r d:f ai:c jc:c w:12 h:12 ml:-3 br:9999 bw:3 bc:surface os:s ow:1 oc:text/20 bg:surface-2 c:text fs:xs fw:600 fv:ow:2 fv:oc:accent"
        >
          {open ? "−" : `+${extra}`}
        </button>
      )}
    </div>
  );
}
