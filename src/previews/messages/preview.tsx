import { useContext } from "react";
import { Playing, useTick } from "../demo.tsx";
import { Messages, Phone } from "./component.tsx";

// the last line leads back to the first, so the chat never ends
const CHAT = [
  { text: "Are you free on Saturday?", day: "Thursday", time: "18:02" },
  { text: "I am! What's the plan?", mine: true, time: "18:04" },
  { text: "A walk by the river, then lunch.", time: "18:05", reaction: "❤️" },
  { text: "Perfect. What time?", mine: true, time: "18:05" },
  { text: "How about 11?", time: "18:07" },
  { text: "See you there. I'll bring Malik.", mine: true, time: "18:09", reaction: "🎉" },
  { text: "That was so much fun!", day: "Saturday", time: "16:40", reaction: "😄" },
  { text: "It really was. We should do it again.", mine: true, time: "16:42", reaction: "👍" },
  { text: "Same time next week?", time: "16:43" },
  { text: "Yes, let's.", mine: true, time: "16:45" },
];

const SHOWN = 9;

export default function Preview() {
  const playing = useContext(Playing);
  // a message arrives on one tick, and gets read, liked and answered on the next
  const tick = useTick(1400);
  const sent = SHOWN + Math.floor(tick / 2);
  const settled = tick % 2 === 1;

  const messages = Array.from({ length: SHOWN }, (_, index) => {
    const id = sent - SHOWN + index;
    const { reaction, ...message } = CHAT[id % CHAT.length];
    const done = settled || index < SHOWN - 1;
    return { id: id + 1, ...message, read: done, reaction: done ? reaction : undefined };
  });

  return (
    <Phone title="Ana Costa" time={messages[SHOWN - 1].time}>
      <Messages
        messages={messages}
        typing={playing && settled && !CHAT[sent % CHAT.length].mine}
        live={false}
      />
    </Phone>
  );
}
