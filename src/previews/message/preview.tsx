import { Message } from "./stylecent.tsx";

export default function Preview() {
  return (
    <div className="d:f fd:c g:4 w:min(24rem,calc(100vw-4.75rem))">
      <Message name="Ana Costa">Are we still on for Friday?</Message>
      <Message mine time="9:41">
        Yes! Same place, at 7.
      </Message>
      <Message name="Ana Costa" time="9:42">
        Perfect. I'll bring Malik, he has been asking about it all week.
      </Message>
    </div>
  );
}
