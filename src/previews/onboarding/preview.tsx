import { Onboarding } from "./stylecent.tsx";

export default function Preview() {
  return (
    <div className="w:min(22rem,calc(100vw-4.75rem))">
      <Onboarding
        steps={[
          {
            title: "What brings you here?",
            text: "We use it to set up your first page.",
            choices: ["A personal site", "A shop", "Just looking"],
          },
          {
            title: "Who will use it?",
            text: "You can invite people later.",
            choices: ["Only me", "A small team", "A whole company"],
          },
        ]}
        end={{ title: "You're all set", text: "Your first page is ready." }}
      />
    </div>
  );
}
