import { AvatarStack } from "./stylecent.tsx";

const PEOPLE = [
  { name: "Ana", image: "/previews/ana.svg" },
  { name: "Malik", image: "/previews/malik.svg" },
  { name: "Inês", image: "/previews/ines.svg" },
  { name: "Tiago", image: "/previews/tiago.svg" },
  { name: "Rosa", image: "/previews/rosa.svg" },
  { name: "Jonas" },
  { name: "Yuki", image: "/previews/yuki.svg" },
];

export default function Preview() {
  return <AvatarStack people={PEOPLE} max={4} />;
}
