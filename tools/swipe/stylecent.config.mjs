import site from "../../stylecent.config.mjs";

// The site's colors, so swipe.renildo.dev reads as part of renildo.dev.
export default {
  source: ["./build.mjs", "./client.js"],
  output: "../../swipe/assets/swipe.css",
  safelist: ["cs:ld"],
  theme: {
    colors: site.theme.colors,
    states: { pressed: "[aria-pressed=true]", current: "[aria-current=true]" },
    easings: site.theme.easings,
    boxShadow: site.theme.boxShadow,
    keyframes: { reveal: site.theme.keyframes.reveal },
  },
};
