"use client";

import { Avatar as Base } from "@base-ui/react/avatar";
import { useState } from "react";

const ROOT = "p:r is:i d:f br:9999 us:none";

type Status = "online" | "away" | "busy";
type Ring = "line" | "color" | "inside";
type Person = { name: string; image?: string; status?: Status };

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

const label = ({ name, status }: Person) => (status ? `${name} (${status})` : name);

type AvatarStackProps = { people: readonly Person[]; max?: number; ring?: Ring };

/**
 * Press it to see everyone. It keeps room for them all, so nothing moves:
 * <AvatarStack people={[{ name: "Ana Costa", status: "online" }]} max={4} ring="line" />
 */
export function AvatarStack({ people, max = 4, ring = "line" }: AvatarStackProps) {
  const [open, setOpen] = useState(false);
  const extra = people.length - max;
  const names = people.map(label);

  const faces = people.map(({ name, image, status }, index) => {
    const tone = TONES[index % TONES.length];
    return (
      <span
        key={name}
        aria-hidden
        className={`p:r w:12 h:12 ml:-3 fc:ml:0 br:9999 bs:s bc:surface os:s fs:xs ${RINGS[ring]} ${ring === "color" ? tone.ring : ""} ${index < max || open ? "" : "v:h"}`}
        // over the next one, which would cover the status
        style={{ zIndex: people.length - index }}
      >
        {/* a photo, or the initials when there is none or it does not load */}
        <Base.Root className="d:b w:100% h:100%">
          {image && <Base.Image src={image} alt="" className="d:b w:100% h:100% br:9999 of:c" />}
          <Base.Fallback
            className={`d:f ai:c jc:c w:100% h:100% br:9999 bi-lg:b c:white fw:600 ${tone.fill}`}
          >
            {initials(name)}
          </Base.Fallback>
        </Base.Root>
        {status && (
          <span className={`p:a b:-1 r:-1 w:4 h:4 br:9999 bw:2 bc:surface ${STATUSES[status]}`} />
        )}
      </span>
    );
  });

  if (extra <= 0) {
    return (
      <div role="img" aria-label={names.join(", ")} className={ROOT}>
        {faces}
      </div>
    );
  }

  return (
    <button
      type="button"
      aria-expanded={open}
      aria-label={open ? names.join(", ") : `${names.slice(0, max).join(", ")} and ${extra} more`}
      onClick={() => setOpen(!open)}
      className={`${ROOT} fv:os:s fv:ow:2 fv:oo:4 fv:oc:accent`}
    >
      {faces}
      {!open && (
        // each face is 3rem wide and covers 0.75rem of the one before
        <span
          aria-hidden
          className="p:a t:0 d:f ai:c jc:c w:12 h:12 br:9999 bw:3 bs:s bc:surface os:s ow:1 oc:text/20 bg:surface-2 c:text fs:xs fw:600"
          style={{ left: `${max * 2.25}rem` }}
        >
          +{extra}
        </span>
      )}
    </button>
  );
}
