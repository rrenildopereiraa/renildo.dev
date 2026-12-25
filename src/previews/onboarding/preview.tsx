import { useState } from "react";
import { Demo, type Move } from "../demo.tsx";
import { Colors, Notes, Onboarding, Party } from "./stylecent.tsx";

const SCRIPT: Move[] = [{ to: "section > div button", at: 0, press: true, wait: 2200 }];

export default function Preview() {
  const [round, setRound] = useState(0);

  return (
    <Demo script={SCRIPT} hint="Keep going">
      <Onboarding
        key={round}
        steps={[
          {
            title: "All your notes, together",
            text: "Lists, photos and ideas in one place.",
            scene: Notes,
            tone: "indigo",
          },
          {
            title: "Make it yours",
            text: "Pick a color for every notebook.",
            scene: Colors,
            tone: "pink",
          },
          {
            title: "You're all set",
            text: "Your first notebook is waiting.",
            scene: Party,
            tone: "green",
          },
        ]}
        onDone={() => setRound(round + 1)}
      />
    </Demo>
  );
}
