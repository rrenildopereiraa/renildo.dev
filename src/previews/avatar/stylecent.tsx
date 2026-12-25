"use client";

import { useState } from "react";

// Colors to add to stylecent.config.mjs, under `theme.colors`:
//   surface: { light: "#ffffff", dark: "#1a1d2e" }
//   text:    { light: "#1b1e33", dark: "#e7e9f6" }

type Size = "sm" | "md" | "lg";
type Status = "online" | "away" | "busy";

const SIZES: Record<Size, string> = {
  sm: "w:8 h:8 fs:xs",
  md: "w:12 h:12 fs:sm",
  lg: "w:16 h:16 fs:lg",
};

const TONES = [
  "bg:indigo-7",
  "bg:pink-7",
  "bg:cyan-8",
  "bg:violet-7",
  "bg:orange-8",
  "bg:sky-9",
  "bg:green-8",
];

const STATUSES: Record<Status, string> = {
  online: "bg:green-6",
  away: "bg:yellow-6",
  busy: "bg:red-6",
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
      className={`p:r d:if fs:0 ${SIZES[size]}`}
    >
      {image && !failed ? (
        <img
          src={image}
          alt=""
          onError={() => setFailed(true)}
          className="w:100% h:100% br:9999 of:c os:s ow:1 oo:2 oc:text/20"
        />
      ) : (
        <span
          className={`d:f ai:c jc:c w:100% h:100% br:9999 os:s ow:1 oo:2 oc:text/20 bi-lg:b c:white fw:600 us:none ${toneOf(name)}`}
        >
          {initials(name)}
        </span>
      )}
      {status && (
        <span
          className={`p:a b:0 r:0 w:calc(25%+2px) h:calc(25%+2px) br:9999 bw:2 bc:surface ${STATUSES[status]}`}
        />
      )}
    </span>
  );
}
