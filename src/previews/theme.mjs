// Every component on the page uses these. Add them to your stylecent.config.mjs.
import { defineConfig } from "stylecentcss";

export default defineConfig({
  theme: {
    colors: {
      surface: { light: "#ffffff", dark: "#1a1d2e" },
      "surface-2": { light: "#eef0fb", dark: "#1f2237" },
      border: { light: "#e2e6f7", dark: "#232741" },
      text: { light: "#1b1e33", dark: "#e7e9f6" },
      "text-dim": { light: "#6b7192", dark: "#949ac0" },
      accent: { light: "#5d68cc", dark: "#bec6f2" },
      "on-accent": { light: "#ffffff", dark: "#151724" },
    },
    easings: {
      "out-quart": "cubic-bezier(0.25, 1, 0.5, 1)",
    },
    boxShadow: {
      raised:
        "0 1px 2px light-dark(rgb(9 9 11 / .08), rgb(0 0 0 / .4)), inset 0 1px 0 light-dark(rgb(255 255 255), rgb(255 255 255 / .06))",
      tactile:
        "0 2px 4px rgb(0 0 0 / .16), inset 0 1px 0 rgb(255 255 255 / .4), inset 0 0 6px 1px rgb(255 255 255 / .24)",
      pressed: "inset 0 1px 3px rgb(0 0 0 / .24)",
    },
  },
});
