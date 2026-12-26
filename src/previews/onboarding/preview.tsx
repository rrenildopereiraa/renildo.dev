import { useState } from "react";
import { Demo, type Move } from "../demo.tsx";
import { Colors, Done, Notes, Onboarding } from "./component.tsx";

const SCRIPT: Move[] = [{ to: "section > div button", at: 1, press: true, wait: 2200 }];

export default function Preview() {
  const [step, setStep] = useState(0);

  return (
    <Demo script={SCRIPT}>
      <Onboarding
        step={step}
        onStep={setStep}
        steps={[
          {
            title: "All your notes, together",
            text: "Lists, photos and ideas in one place.",
            scene: Notes,
          },
          {
            title: "Make it yours",
            text: "Pick a color for every notebook.",
            scene: Colors,
          },
          {
            title: "You're all set",
            text: "Your first notebook is waiting.",
            scene: Done,
          },
        ]}
        onDone={() => setStep(0)}
      />
    </Demo>
  );
}
