import { AvatarStack } from "./component.tsx";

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
    <div className="d:g g:5 w:80 max-w:100% p:5 br:xl bw:1 bs:s bc:border bg:surface bs-o:raised">
      <AvatarStack people={PEOPLE} ring="line" />
      <AvatarStack people={PEOPLE} ring="color" />
    </div>
  );
}
