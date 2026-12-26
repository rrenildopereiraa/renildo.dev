"use client";

import { Avatar } from "@base-ui/react/avatar";

type Ring = "inside" | "line" | "color";
type Person = { name: string; image?: string };

const RINGS: Record<Ring, string> = {
  inside: "ow:2 oo:-4 oc:white/40",
  line: "ow:1 oc:text/15",
  color: "ow:2",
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

type AvatarStackProps = { people: readonly Person[]; ring?: Ring };

/** <AvatarStack people={[{ name: "Ana Costa", image: "/ana.jpg" }]} ring="inside" /> */
export function AvatarStack({ people, ring = "inside" }: AvatarStackProps) {
  return (
    <div role="img" aria-label={people.map(({ name }) => name).join(", ")} className="d:f us:none">
      {people.map(({ name, image }, index) => {
        const tone = TONES[index % TONES.length];
        return (
          // the border is the gap between two faces, so give it the color behind them
          <span
            key={name}
            className={`p:r w:12 h:12 ml:-3 fc:ml:0 br:9999 bw:2 bs:s bc:surface-2 os:s ${RINGS[ring]} ${ring === "color" ? tone.ring : ""}`}
          >
            {/* a photo, or the initials when there is none or it does not load */}
            <Avatar.Root className="d:b w:100% h:100%">
              {image && (
                <Avatar.Image src={image} alt="" className="d:b w:100% h:100% br:9999 of:c" />
              )}
              <Avatar.Fallback
                className={`d:f ai:c jc:c w:100% h:100% br:9999 bi-lg:b c:white fs:xs fw:600 ${tone.fill}`}
              >
                {initials(name)}
              </Avatar.Fallback>
            </Avatar.Root>
          </span>
        );
      })}
    </div>
  );
}
