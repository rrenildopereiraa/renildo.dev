// Add these colors to your stylecent.config.mjs.
import { defineConfig } from "stylecentcss";

export default defineConfig({
  theme: {
    colors: {
      surface: { light: "#ffffff", dark: "#1a1d2e" },
      text: { light: "#1b1e33", dark: "#e7e9f6" },
      "text-dim": { light: "#6b7192", dark: "#949ac0" },
      accent: { light: "#5d68cc", dark: "#bec6f2" },
    },
  },
});
