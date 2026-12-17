"use client";

import { useState } from "react";
import type { BrandGuide } from "@/brand/types.ts";
import { MONO_STYLE } from "@/lib/fonts.ts";
import Toggle from "../ui/toggle.tsx";
import ToggleGroup from "../ui/toggle-group.tsx";

const BASES = [14, 15, 16];
const RATIOS = [
  { value: 1.2, label: "Minor third 1.2" },
  { value: 1.25, label: "Major third 1.25" },
  { value: 1.333, label: "Fourth 1.333" },
];

const LEVELS = [
  { name: "Display", step: 4, heading: true },
  { name: "Heading 1", step: 3, heading: true },
  { name: "Heading 2", step: 2, heading: true },
  { name: "Heading 3", step: 1, heading: true },
  { name: "Body", step: 0, heading: false },
  { name: "Small", step: -1, heading: false },
];

/** The brand's type scale, with the base size and ratio to try. */
export function TypeScale({ guide }: { guide: BrandGuide }) {
  const { scale } = guide;
  const [base, setBase] = useState(scale.base);
  const [ratio, setRatio] = useState(scale.ratio);

  return (
    <div className="d:f fd:c g:5">
      <div className="d:f ai:c jc:sb g:4 fw:w">
        <h3 className="m:0 fs:lg fw:600">Type scale</h3>
        <div className="d:f g:2 fw:w">
          <ToggleGroup
            value={[String(base)]}
            onValueChange={(value) => value[0] && setBase(Number(value[0]))}
          >
            {BASES.map((b) => (
              <Toggle key={b} value={String(b)} label={`${b} px`} size="sm" />
            ))}
          </ToggleGroup>
          <ToggleGroup
            value={[String(ratio)]}
            onValueChange={(value) => value[0] && setRatio(Number(value[0]))}
          >
            {RATIOS.map((r) => (
              <Toggle key={r.value} value={String(r.value)} label={r.label} size="sm" />
            ))}
          </ToggleGroup>
        </div>
      </div>

      <ul className="m:0 p:0 lst:none btw:1 bs:s bc:border">
        {LEVELS.map((level) => {
          const role = level.heading ? scale.heading : scale.body;
          const px = Math.round(base * ratio ** level.step);
          return (
            <li key={level.name} className="d:f ai:c jc:sb g:6 py:4 bbw:1 bs:s bc:border">
              <span
                className="min-w:0 o:h to:e ws:nw lh:2"
                style={{
                  fontFamily: role.family,
                  fontWeight: role.weight,
                  letterSpacing: role.tracking,
                  fontSize: `${px}px`,
                }}
              >
                {level.heading ? `${guide.name} ${level.name.toLowerCase()}` : scale.sample}
              </span>
              <span className="fs:0 ta:r fs:xs c:text-dim lh:4" style={MONO_STYLE}>
                {level.name} · {role.name}
                <br />
                {role.weight} · {px} px · {role.tracking}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
