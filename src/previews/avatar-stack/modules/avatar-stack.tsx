"use client";

import { Avatar as Base } from "@base-ui/react/avatar";
import { useState } from "react";
import styles from "./avatar-stack.module.css";

type Status = "online" | "away" | "busy";
type Ring = "line" | "color" | "inside";
type Person = { name: string; image?: string; status?: Status };

const STATUSES: Record<Status, string> = {
  online: styles.online,
  away: styles.away,
  busy: styles.busy,
};

const RINGS: Record<Ring, string> = {
  line: styles.line,
  color: styles.color,
  inside: styles.inside,
};

const TONES = [
  { fill: styles.indigo, ring: styles.indigoRing },
  { fill: styles.pink, ring: styles.pinkRing },
  { fill: styles.cyan, ring: styles.cyanRing },
  { fill: styles.violet, ring: styles.violetRing },
  { fill: styles.orange, ring: styles.orangeRing },
  { fill: styles.sky, ring: styles.skyRing },
  { fill: styles.green, ring: styles.greenRing },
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
        className={`${styles.person} ${RINGS[ring]} ${ring === "color" ? tone.ring : ""} ${index < max || open ? "" : styles.hidden}`}
        // over the next one, which would cover the status
        style={{ zIndex: people.length - index }}
      >
        {/* a photo, or the initials when there is none or it does not load */}
        <Base.Root className={styles.face}>
          {image && <Base.Image src={image} alt="" className={styles.photo} />}
          <Base.Fallback className={`${styles.circle} ${tone.fill}`}>
            {initials(name)}
          </Base.Fallback>
        </Base.Root>
        {status && <span className={`${styles.dot} ${STATUSES[status]}`} />}
      </span>
    );
  });

  if (extra <= 0) {
    return (
      <div role="img" aria-label={names.join(", ")} className={styles.root}>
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
      className={`${styles.root} ${styles.toggle}`}
    >
      {faces}
      {!open && (
        // each face is 3rem wide and covers 0.75rem of the one before
        <span aria-hidden className={styles.more} style={{ left: `${max * 2.25}rem` }}>
          +{extra}
        </span>
      )}
    </button>
  );
}
