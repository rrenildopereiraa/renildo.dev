import { IconPointFilled } from "@tabler/icons-react";
import type { BrandGuide } from "@/brand/types.ts";
import { MONO_STYLE } from "@/lib/fonts.ts";

const LEVELS = [
  { name: "Display", step: 4, heading: true },
  { name: "Heading 1", step: 3, heading: true },
  { name: "Heading 2", step: 2, heading: true },
  { name: "Heading 3", step: 1, heading: true },
  { name: "Body", step: 0, heading: false },
  { name: "Small", step: -1, heading: false },
];

const PANGRAM = "The quick brown fox jumps over the lazy dog.";

const DOT = 5;

function Dot() {
  return <IconPointFilled size={DOT} aria-hidden="true" />;
}

/** The brand's type scale, at the base size and ratio it uses. */
export function TypeScale({ guide }: { guide: BrandGuide }) {
  const { scale } = guide;

  return (
    <div className="d:f fd:c g:5">
      <h3 className="m:0 fs:lg fw:600">Type scale</h3>

      <ul className="m:0 p:0 lst:none btw:1 bs:s bc:border">
        {LEVELS.map((level) => {
          const role = level.heading ? scale.heading : scale.body;
          const px = Math.round(scale.base * scale.ratio ** level.step);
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
                {level.heading ? level.name : PANGRAM}
              </span>
              <span className="d:f fd:c ai:fe g:1 ta:r fs:xs c:text-dim lh:4" style={MONO_STYLE}>
                <span className="d:f ai:c g:1">
                  {level.name}
                  <Dot />
                  {role.name}
                </span>
                <span className="d:f ai:c g:1">
                  {role.weight}
                  <Dot />
                  {px} px
                  <Dot />
                  {role.tracking}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
