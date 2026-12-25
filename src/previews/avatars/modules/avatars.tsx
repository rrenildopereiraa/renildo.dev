"use client";

import { Avatar as Base } from "@base-ui/react/avatar";
import { useState } from "react";
import styles from "./avatars.module.css";

type Size = "sm" | "md" | "lg";
type Status = "online" | "away" | "busy";
type Ring = "line" | "color" | "inside";
type Person = { name: string; image?: string };

const SIZES: Record<Size, string> = { sm: styles.sm, md: styles.md, lg: styles.lg };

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

/** The same name always gets the same color. */
const toneOf = (name: string) => {
  const sum = name.split("").reduce((total, letter) => total + letter.charCodeAt(0), 0);
  return TONES[sum % TONES.length];
};

/** A photo, or the initials when there is none or it does not load. */
function Face({ name, image, tone = toneOf(name) }: Person & { tone?: (typeof TONES)[number] }) {
  return (
    <Base.Root className={styles.face}>
      {image && <Base.Image src={image} alt="" className={styles.photo} />}
      <Base.Fallback className={`${styles.circle} ${tone.fill}`}>{initials(name)}</Base.Fallback>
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
      className={`${styles.root} ${SIZES[size]} ${styles.rim}`}
    >
      <Face name={name} image={image} />
      {status && <span className={`${styles.dot} ${STATUSES[status]}`} />}
    </span>
  );
}

type AvatarStackProps = { people: Person[]; max?: number; ring?: Ring };

/** <AvatarStack people={[{ name: "Ana Costa" }]} max={4} ring="line" /> */
export function AvatarStack({ people, max = 4, ring = "line" }: AvatarStackProps) {
  const [open, setOpen] = useState(false);
  const extra = people.length - max;

  return (
    <div className={styles.stack}>
      <ul className={styles.people}>
        {people.map((person, index) => {
          const hidden = index >= max && !open;
          const tone = TONES[index % TONES.length];
          return (
            <li
              key={person.name}
              role="img"
              aria-label={person.name}
              aria-hidden={hidden}
              className={`${styles.person} ${RINGS[ring]} ${ring === "color" ? tone.ring : ""} ${hidden ? styles.hidden : styles.shown}`}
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
          className={styles.more}
        >
          {open ? "−" : `+${extra}`}
        </button>
      )}
    </div>
  );
}
