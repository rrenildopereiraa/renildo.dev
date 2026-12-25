import { Demo, type Move, useTick } from "../demo.tsx";
import { Avatar, AvatarStack } from "./stylecent.tsx";

const PEOPLE = [
  { name: "Ana Costa" },
  { name: "Malik Reid" },
  { name: "Inês Lopes" },
  { name: "Tiago Melo" },
  { name: "Rosa Pinto" },
  { name: "Jonas Falk" },
  { name: "Yuki Abe" },
];

const STATUSES = ["online", "away", "busy"] as const;

// opens each stack, then closes it
const SCRIPT: Move[] = [0, 1, 2].flatMap((at) => [
  { to: "button", at, press: true, wait: 900 },
  { to: "button", at, press: true, wait: 600 },
]);

export default function Preview() {
  const tick = useTick(2400);

  return (
    <Demo script={SCRIPT} hint="Tap to open">
      <div className="d:g g:8 ji:c w:72">
        <div className="d:f ai:c g:5">
          {["Jonas Falk", "Inês Lopes", "Yuki Abe"].map((name, index) => (
            <Avatar key={name} name={name} size="lg" status={STATUSES[(tick + index) % 3]} />
          ))}
        </div>
        <AvatarStack people={PEOPLE} ring="line" />
        <AvatarStack people={PEOPLE} ring="color" />
        <AvatarStack people={PEOPLE} ring="inside" />
      </div>
    </Demo>
  );
}
