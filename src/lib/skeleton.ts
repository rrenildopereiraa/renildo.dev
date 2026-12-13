import type { SkulletTheme } from "skullet";

// The site's ink at low alpha, so a skeleton reads as the text it stands in for.
// light-dark() follows the scheme on <html> (cs:l, cs:d or cs:ld), which the theme
// toggle sets, so both slots carry it rather than letting skullet pick by media query.
const colors = {
  base: "light-dark(rgb(27 30 51 / 0.07), rgb(231 233 246 / 0.07))",
  highlight: "light-dark(rgb(255 255 255 / 0.65), rgb(231 233 246 / 0.06))",
};

export const SKELETON_THEME: SkulletTheme = {
  light: colors,
  dark: colors,
  animation: "shimmer",
  speed: "slow",
  radius: "0.375rem",
};
