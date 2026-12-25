import { defineConfig } from "stylecentcss";

export default defineConfig({
  source: ["./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  safelist: ["cs:l", "cs:d", "cs:ld"],
  theme: {
    colors: {
      accent: { light: "#5d68cc", dark: "#bec6f2" },
      "accent-dim": { light: "#8f97dd", dark: "#9aa5ef" },
      "on-accent": { light: "#ffffff", dark: "#151724" },
      border: { light: "#e2e6f7", dark: "#232741" },
      page: { light: "#f8f9fe", dark: "#151724" },
      surface: { light: "#ffffff", dark: "#1a1d2e" },
      "surface-2": { light: "#eef0fb", dark: "#1f2237" },
      text: { light: "#1b1e33", dark: "#e7e9f6" },
      "text-dim": { light: "#6b7192", dark: "#949ac0" },

      // The components' tokens, tinted with the site's indigo: the controls keep
      // their keycap shadows and borders, in the site's colors.
      raised: { light: "#ffffff", dark: "#1f2237" },
      well: { light: "#eef0fb", dark: "#171a2a" },
      field: { light: "#ffffff", dark: "#1a1d2e" },
      fill: { light: "#5d68cc", dark: "#bec6f2" },
      "on-fill": { light: "#ffffff", dark: "#151724" },
      edge: { light: "#4a54b4", dark: "#9aa5ef" },
      label: { light: "#1b1e33", dark: "#e7e9f6" },
      hint: { light: "#6b7192", dark: "#949ac0" },
      rim: { light: "#d9ddf2", dark: "#0e1019" },
      shadow: { light: "#a9afd1", dark: "#0c0e17" },
      chip: { light: "#eef0fb", dark: "#2a2e48" },
      line: { light: "#e2e6f7", dark: "#2a2e48" },
      check: { light: "#5d68cc", dark: "#bec6f2" },
      on: { light: "#5d68cc", dark: "#bec6f2" },
      knob: { light: "#ffffff", dark: "#3a3f5e" },
      focus: { light: "#8f97dd", dark: "#9aa5ef" },

      // brand guide pages: the neutral plate behind banners and specimens
      plate: { light: "#f5f6f8", dark: "#171a20" },
    },

    states: {
      closing: "[data-ending-style]",
      "from-left": "[data-activation-direction=left]",
      "from-right": "[data-activation-direction=right]",
      hovering: "[data-hovering]",
      opening: "[data-starting-style]",
      resizing: "[data-separator=active]",
      scrolling: "[data-scrolling]",
      swiping: "[data-swiping]",
      indented: "[data-active]",
      nested: "[data-nested-drawer-open]",
    },

    easings: {
      "in-out-cubic": "cubic-bezier(0.65, 0, 0.35, 1)",
      "out-back": "cubic-bezier(0.34, 1.56, 0.64, 1)",
      "out-quart": "cubic-bezier(0.25, 1, 0.5, 1)",
    },

    keyframes: {
      leave: "from { opacity: 1; scale: 1; }",
      marquee: "to { translate: calc(var(--marquee-shift) * -1) 0; }",
      blink: "0%, 45% { opacity: 1; } 55%, 100% { opacity: 0; }",
      reveal: "from { opacity: 0; filter: blur(4px); }",
      shimmer: "from { mask-position: 100% 0; } to { mask-position: 0 0; }",
      pulse: "0%, 100% { opacity: .5; } 50% { opacity: 1; }",
      shake: "20%, 60% { translate: -8px 0; } 40%, 80% { translate: 8px 0; }",
      slide: "from { translate: -100% 0; } to { translate: 100% 0; }",
      spin: "to { rotate: 360deg; }",
    },

    boxShadow: {
      // the blog's components
      raised:
        "0 1px 2px light-dark(rgb(9 9 11 / .08), rgb(0 0 0 / .4)), inset 0 1px 0 light-dark(rgb(255 255 255), rgb(255 255 255 / .06))",
      tactile:
        "0 2px 4px rgb(0 0 0 / .16), inset 0 1px 0 rgb(255 255 255 / .4), inset 0 0 6px 1px rgb(255 255 255 / .24)",
      pressed: "inset 0 1px 3px rgb(0 0 0 / .24)",

      key: "inset 0 1px 0 light-dark(oklch(1 0 0), oklch(1 0 0 / .11)), 0 1px 0 light-dark(oklch(0.18 0.008 286 / .1), oklch(0 0 0 / .45)), 0 2px 4px -1px light-dark(oklch(0.18 0.008 286 / .08), oklch(0 0 0 / .4))",
      "key-fill":
        "inset 0 1px 0 light-dark(oklch(1 0 0 / .14), oklch(1 0 0 / .7)), 0 1px 0 light-dark(oklch(0.18 0.008 286 / .25), oklch(0 0 0 / 0)), 0 2px 4px -1px light-dark(oklch(0.18 0.008 286 / .2), oklch(0 0 0 / .35))",
      sunk: "inset 0 1px 2px light-dark(oklch(0 0 0 / .05), oklch(0 0 0 / .45))",
      lift: "0 0 0 1px rgba(16, 18, 24, .04), 0 2px 6px rgba(16, 18, 24, .06)",
      "lift-dark": "0 2px 6px rgba(16, 18, 24, .08)",
      pop: "0 12px 28px -12px light-dark(oklch(0 0 0 / .16), oklch(0 0 0 / .7)), 0 2px 6px -2px light-dark(oklch(0 0 0 / .05), oklch(0 0 0 / .3))",
    },
  },
});
