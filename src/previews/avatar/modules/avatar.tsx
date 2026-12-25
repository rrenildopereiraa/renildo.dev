"use client";

import { useState } from "react";
import styles from "./avatar.module.css";

type Size = "sm" | "md" | "lg";
type Status = "online" | "away" | "busy";

const SIZES: Record<Size, string> = { sm: styles.sm, md: styles.md, lg: styles.lg };

const TONES = [
  styles.indigo,
  styles.pink,
  styles.cyan,
  styles.violet,
  styles.orange,
  styles.sky,
  styles.green,
];

const STATUSES: Record<Status, string> = {
  online: styles.online,
  away: styles.away,
  busy: styles.busy,
};

const initials = (name: string) =>
  name
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("");

/** The same name always gets the same color. */
const toneOf = (name: string) =>
  TONES[name.split("").reduce((sum, letter) => sum + letter.charCodeAt(0), 0) % TONES.length];

type AvatarProps = { name: string; image?: string; size?: Size; status?: Status };

/** <Avatar name="Ana Costa" image="/ana.jpg" size="md" status="online" /> */
export function Avatar({ name, image, size = "md", status }: AvatarProps) {
  const [failed, setFailed] = useState(false);

  return (
    <span
      role="img"
      aria-label={status ? `${name}, ${status}` : name}
      className={`${styles.root} ${SIZES[size]}`}
    >
      {image && !failed ? (
        <img src={image} alt="" onError={() => setFailed(true)} className={styles.photo} />
      ) : (
        <span className={`${styles.circle} ${toneOf(name)}`}>{initials(name)}</span>
      )}
      {status && <span className={`${styles.dot} ${STATUSES[status]}`} />}
    </span>
  );
}
