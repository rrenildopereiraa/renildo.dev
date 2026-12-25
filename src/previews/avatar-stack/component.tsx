"use client";

import { Avatar } from "@base-ui/react/avatar";
import { useState } from "react";

type Status = "online" | "away" | "busy";
type Person = { name: string; image?: string; status?: Status };

const STATUSES: Record<Status, string> = {
  online: "bg:green-6",
  away: "bg:yellow-6",
  busy: "bg:red-6",
};

const TONES = [
  { fill: "bg:indigo-7", ring: "oc:indigo-7" },
  { fill: "bg:violet-7", ring: "oc:violet-7" },
  { fill: "bg:blue-7", ring: "oc:blue-7" },
  { fill: "bg:indigo-9", ring: "oc:indigo-9" },
  { fill: "bg:sky-8", ring: "oc:sky-8" },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("");

const label = ({ name, status }: Person) => (status ? `${name} (${status})` : name);

type AvatarStackProps = { people: readonly Person[]; max?: number; ring?: "line" | "color" };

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
        className={`p:r w:12 h:12 ml:-3 fc:ml:0 br:9999 bw:2 bs:s bc:surface os:s fs:xs ${ring === "color" ? `ow:2 ${tone.ring}` : "ow:1 oc:text/15"} ${index < max || open ? "" : "v:h"}`}
        // over the next one, which would cover the status
        style={{ zIndex: people.length - index }}
      >
        {/* a photo, or the initials when there is none or it does not load */}
        <Avatar.Root className="d:b w:100% h:100%">
          {image && <Avatar.Image src={image} alt="" className="d:b w:100% h:100% br:9999 of:c" />}
          <Avatar.Fallback
            className={`d:f ai:c jc:c w:100% h:100% br:9999 bi-lg:b c:white fw:500 ${tone.fill}`}
          >
            {initials(name)}
          </Avatar.Fallback>
        </Avatar.Root>
        {status && (
          <span
            className={`p:a b:-1 r:-1 w:3 h:3 br:9999 bw:2 bs:s bc:surface ${STATUSES[status]}`}
          />
        )}
      </span>
    );
  });

  if (extra <= 0) {
    return (
      <div role="img" aria-label={names.join(", ")} className="p:r is:i d:f us:none">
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
      className="p:r is:i d:f br:9999 us:none fv:os:s fv:ow:2 fv:oo:4 fv:oc:accent"
    >
      {faces}
      {!open && (
        // each face is 3rem wide and covers 0.75rem of the one before
        <span
          aria-hidden
          className="p:a t:0 d:f ai:c jc:c w:12 h:12 br:9999 bw:2 bs:s bc:surface os:s ow:1 oc:text/15 bg:surface-2 c:text-dim fs:xs fw:500"
          style={{ left: `${max * 2.25}rem` }}
        >
          +{extra}
        </span>
      )}
    </button>
  );
}
