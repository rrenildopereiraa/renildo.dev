import { AvatarStack } from "./stylecent.tsx";

const PEOPLE = [
  { name: "Ana Costa", status: "online" },
  { name: "Malik Reid", status: "away" },
  { name: "Inês Lopes", status: "online" },
  { name: "Tiago Melo", status: "busy" },
  { name: "Rosa Pinto" },
  { name: "Jonas Falk", status: "online" },
  { name: "Yuki Abe", status: "away" },
] as const;

export default function Preview() {
  return (
    <div className="d:g g:8">
      <AvatarStack people={PEOPLE} ring="line" />
      <AvatarStack people={PEOPLE} ring="color" />
      <AvatarStack people={PEOPLE} ring="inside" />
    </div>
  );
}
