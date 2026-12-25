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
  return <AvatarStack people={PEOPLE} max={4} />;
}
