"use client";

import { useState } from "react";
import styles from "./avatar-stack.module.css";

type Person = { name: string; image?: string };

type Ring = "line" | "color" | "inside";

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
    <div className={styles.root} data-ring={ring}>
      <ul className={styles.list}>
        {people.map((person, index) => (
          <li key={person.name} inert={index >= max && !open} className={styles.person}>
            {person.image ? (
              <img src={person.image} alt={person.name} className={styles.circle} />
            ) : (
              <span role="img" aria-label={person.name} className={styles.circle}>
                {initials(person.name)}
              </span>
            )}
          </li>
        ))}
      </ul>
      {extra > 0 && (
        <button
          type="button"
          aria-expanded={open}
          aria-label={open ? "Show fewer people" : `Show ${extra} more people`}
          onClick={() => setOpen(!open)}
          className={`${styles.circle} ${styles.more}`}
        >
          {open ? "−" : `+${extra}`}
        </button>
      )}
    </div>
  );
}
