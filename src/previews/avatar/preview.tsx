import { Avatar } from "./stylecent.tsx";

export default function Preview() {
  return (
    <div className="d:g g:8 ji:c">
      <div className="d:f ai:c g:5">
        <Avatar name="Ana Costa" size="sm" />
        <Avatar name="Malik Reid" size="md" />
        <Avatar name="Rosa Pinto" size="lg" />
      </div>
      <div className="d:f ai:c g:5">
        <Avatar name="Jonas Falk" status="online" />
        <Avatar name="Inês Lopes" status="away" />
        <Avatar name="Yuki Abe" status="busy" />
      </div>
    </div>
  );
}
