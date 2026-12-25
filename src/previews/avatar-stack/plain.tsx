// <AvatarStack people={[{ name: "Ana", image: "/ana.jpg" }]} max={4} />
//
// Dark mode follows `color-scheme: light dark` on your page.
"use client";

import { useState } from "react";

type Person = { name: string; image?: string };

const css = /* css */ `
.avatar-stack {
  --surface: light-dark(#ffffff, #1a1d2e);
  --surface-2: light-dark(#eef0fb, #1f2237);
  --text: light-dark(#1b1e33, #e7e9f6);
  --accent: light-dark(#5d68cc, #bec6f2);
  display: flex;
  align-items: center;
}
.avatar-stack ul {
  display: flex;
  margin: 0;
  padding: 0;
  list-style: none;
}
.avatar-stack li {
  margin-left: -0.75rem;
  transition: all 300ms ease-out;
}
.avatar-stack li[inert] {
  margin-left: -3rem;
  opacity: 0;
}
.avatar-stack li:first-child {
  margin-left: 0;
}
.avatar-stack li:hover {
  transform: translateY(-0.25rem);
}
.avatar-stack-circle {
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 3rem;
  height: 3rem;
  padding: 0;
  border: 3px solid var(--surface);
  border-radius: 9999px;
  background: var(--surface-2);
  color: var(--text);
  font-family: inherit;
  font-size: 0.875rem;
  font-weight: 600;
  object-fit: cover;
}
.avatar-stack button {
  position: relative;
  margin-left: -0.75rem;
  cursor: pointer;
}
.avatar-stack button:hover {
  color: var(--accent);
}
.avatar-stack button:focus-visible {
  outline: 2px solid var(--accent);
}
@media (prefers-reduced-motion: reduce) {
  .avatar-stack li {
    transition: none;
  }
}
`;

export function AvatarStack({ people, max = 4 }: { people: Person[]; max?: number }) {
  const [open, setOpen] = useState(false);
  const extra = people.length - max;

  return (
    <div className="avatar-stack">
      <style href="avatar-stack" precedence="medium">
        {css}
      </style>
      <ul>
        {people.map((person, index) => (
          <li key={person.name} inert={index >= max && !open}>
            {person.image ? (
              <img
                src={person.image}
                alt={person.name}
                width={48}
                height={48}
                className="avatar-stack-circle"
              />
            ) : (
              <span role="img" aria-label={person.name} className="avatar-stack-circle">
                {person.name[0]}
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
          className="avatar-stack-circle"
        >
          {open ? "−" : `+${extra}`}
        </button>
      )}
    </div>
  );
}
