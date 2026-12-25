import { AvatarStack } from "./stylecent.tsx";

const PEOPLE = [
  { name: "Ana Costa" },
  { name: "Malik Reid" },
  { name: "Inês Lopes" },
  { name: "Tiago Melo" },
  { name: "Rosa Pinto" },
  { name: "Jonas Falk" },
  { name: "Yuki Abe" },
];

export default function Preview() {
  return (
    <div className="d:g g:8 ji:c">
      <AvatarStack people={PEOPLE} max={4} ring="line" />
      <AvatarStack people={PEOPLE} max={4} ring="color" />
      <AvatarStack people={PEOPLE} max={4} ring="inside" />
    </div>
  );
}
