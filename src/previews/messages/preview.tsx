import { useTick } from "../demo.tsx";
import { Messages } from "./stylecent.tsx";

// the last line leads back to the first, so the chat never ends
const CHAT = [
  { text: "Are you free on Saturday?" },
  { text: "I am! What's the plan?", mine: true },
  { text: "A walk by the river, then lunch." },
  { text: "Perfect. What time?", mine: true },
  { text: "How about 11?" },
  { text: "See you there. I'll bring Malik.", mine: true },
  { text: "That was so much fun!" },
  { text: "It really was. We should do it again.", mine: true },
  { text: "Same time next week?" },
  { text: "Yes, let's.", mine: true },
];

export default function Preview() {
  // one tick to type a message, one to read it
  const tick = useTick(1300);
  const sent = 9 + Math.floor(tick / 2);
  const typing = tick % 2 === 1 && !CHAT[sent % CHAT.length].mine;

  const messages = Array.from({ length: Math.min(sent, 9) }, (_, index) => {
    const id = sent - Math.min(sent, 9) + index;
    return { id: id + 1, ...CHAT[id % CHAT.length] };
  });

  return (
    <div className="w:min(22rem,calc(100vw-4.75rem))">
      <Messages messages={messages} typing={typing} live={false} />
    </div>
  );
}
