import { ROLES } from "./roles.mjs";

// the components' theme: roles, shadows, easings and springs
export default {
  source: ["./scenes/**/*.html"],
  output: "./scenes/stylecent.css",
  theme: {
    colors: {
      ...ROLES,
      page: { light: "oklch(0.982 0.002 286)", dark: "oklch(0.165 0.006 290)" },
      surface: { light: "oklch(1 0 none)", dark: "oklch(0.215 0.007 290)" },
      border: { light: "oklch(0.905 0.006 286)", dark: "oklch(0.3 0.008 290)" },
    },
    easings: {
      "in-out-cubic": "cubic-bezier(0.65, 0, 0.35, 1)",
      "out-back": "cubic-bezier(0.34, 1.56, 0.64, 1)",
      "out-quart": "cubic-bezier(0.25, 1, 0.5, 1)",
    },
    boxShadow: {
      key: "inset 0 1px 0 light-dark(oklch(1 0 0), oklch(1 0 0 / .11)), 0 1px 0 light-dark(oklch(0.18 0.008 286 / .1), oklch(0 0 0 / .45)), 0 2px 4px -1px light-dark(oklch(0.18 0.008 286 / .08), oklch(0 0 0 / .4))",
      "key-fill":
        "inset 0 1px 0 light-dark(oklch(1 0 0 / .14), oklch(1 0 0 / .7)), 0 1px 0 light-dark(oklch(0.18 0.008 286 / .25), oklch(0 0 0 / 0)), 0 2px 4px -1px light-dark(oklch(0.18 0.008 286 / .2), oklch(0 0 0 / .35))",
      sunk: "inset 0 1px 2px light-dark(oklch(0 0 0 / .05), oklch(0 0 0 / .45))",
      pop: "0 12px 28px -12px light-dark(oklch(0 0 0 / .16), oklch(0 0 0 / .7)), 0 2px 6px -2px light-dark(oklch(0 0 0 / .05), oklch(0 0 0 / .3))",
    },
    keyframes: {
      // a full turn, for spinners
      spin: "0% { rotate: 0deg; } 100% { rotate: 360deg; }",
      // a damped spring, 460ms, each slot 18ms behind the last, in a 550ms run
      "shake-0":
        "0% { translate: 0 0; } 0.00% { translate: 0.00px 0; } 2.79% { translate: 4.73px 0; } 5.58% { translate: 6.90px 0; } 8.36% { translate: 6.49px 0; } 11.15% { translate: 4.24px 0; } 13.94% { translate: 1.29px 0; } 16.73% { translate: -1.33px 0; } 19.52% { translate: -2.92px 0; } 22.30% { translate: -3.24px 0; } 25.09% { translate: -2.53px 0; } 27.88% { translate: -1.23px 0; } 30.67% { translate: 0.11px 0; } 33.45% { translate: 1.10px 0; } 36.24% { translate: 1.51px 0; } 39.03% { translate: 1.38px 0; } 41.82% { translate: 0.87px 0; } 44.61% { translate: 0.22px 0; } 47.39% { translate: -0.33px 0; } 50.18% { translate: -0.65px 0; } 52.97% { translate: -0.70px 0; } 55.76% { translate: -0.53px 0; } 58.55% { translate: -0.24px 0; } 61.33% { translate: 0.05px 0; } 64.12% { translate: 0.25px 0; } 66.91% { translate: 0.33px 0; } 69.70% { translate: 0.29px 0; } 72.48% { translate: 0.18px 0; } 75.27% { translate: 0.04px 0; } 78.06% { translate: -0.08px 0; } 80.85% { translate: -0.14px 0; } 83.64% { translate: -0.15px 0; } 100% { translate: 0 0; }",
      "shake-1":
        "0% { translate: 0 0; } 3.27% { translate: 0.00px 0; } 6.06% { translate: 4.73px 0; } 8.85% { translate: 6.90px 0; } 11.64% { translate: 6.49px 0; } 14.42% { translate: 4.24px 0; } 17.21% { translate: 1.29px 0; } 20.00% { translate: -1.33px 0; } 22.79% { translate: -2.92px 0; } 25.58% { translate: -3.24px 0; } 28.36% { translate: -2.53px 0; } 31.15% { translate: -1.23px 0; } 33.94% { translate: 0.11px 0; } 36.73% { translate: 1.10px 0; } 39.52% { translate: 1.51px 0; } 42.30% { translate: 1.38px 0; } 45.09% { translate: 0.87px 0; } 47.88% { translate: 0.22px 0; } 50.67% { translate: -0.33px 0; } 53.45% { translate: -0.65px 0; } 56.24% { translate: -0.70px 0; } 59.03% { translate: -0.53px 0; } 61.82% { translate: -0.24px 0; } 64.61% { translate: 0.05px 0; } 67.39% { translate: 0.25px 0; } 70.18% { translate: 0.33px 0; } 72.97% { translate: 0.29px 0; } 75.76% { translate: 0.18px 0; } 78.55% { translate: 0.04px 0; } 81.33% { translate: -0.08px 0; } 84.12% { translate: -0.14px 0; } 86.91% { translate: -0.15px 0; } 100% { translate: 0 0; }",
      "shake-2":
        "0% { translate: 0 0; } 6.55% { translate: 0.00px 0; } 9.33% { translate: 4.73px 0; } 12.12% { translate: 6.90px 0; } 14.91% { translate: 6.49px 0; } 17.70% { translate: 4.24px 0; } 20.48% { translate: 1.29px 0; } 23.27% { translate: -1.33px 0; } 26.06% { translate: -2.92px 0; } 28.85% { translate: -3.24px 0; } 31.64% { translate: -2.53px 0; } 34.42% { translate: -1.23px 0; } 37.21% { translate: 0.11px 0; } 40.00% { translate: 1.10px 0; } 42.79% { translate: 1.51px 0; } 45.58% { translate: 1.38px 0; } 48.36% { translate: 0.87px 0; } 51.15% { translate: 0.22px 0; } 53.94% { translate: -0.33px 0; } 56.73% { translate: -0.65px 0; } 59.52% { translate: -0.70px 0; } 62.30% { translate: -0.53px 0; } 65.09% { translate: -0.24px 0; } 67.88% { translate: 0.05px 0; } 70.67% { translate: 0.25px 0; } 73.45% { translate: 0.33px 0; } 76.24% { translate: 0.29px 0; } 79.03% { translate: 0.18px 0; } 81.82% { translate: 0.04px 0; } 84.61% { translate: -0.08px 0; } 87.39% { translate: -0.14px 0; } 90.18% { translate: -0.15px 0; } 100% { translate: 0 0; }",
      "shake-3":
        "0% { translate: 0 0; } 9.82% { translate: 0.00px 0; } 12.61% { translate: 4.73px 0; } 15.39% { translate: 6.90px 0; } 18.18% { translate: 6.49px 0; } 20.97% { translate: 4.24px 0; } 23.76% { translate: 1.29px 0; } 26.55% { translate: -1.33px 0; } 29.33% { translate: -2.92px 0; } 32.12% { translate: -3.24px 0; } 34.91% { translate: -2.53px 0; } 37.70% { translate: -1.23px 0; } 40.48% { translate: 0.11px 0; } 43.27% { translate: 1.10px 0; } 46.06% { translate: 1.51px 0; } 48.85% { translate: 1.38px 0; } 51.64% { translate: 0.87px 0; } 54.42% { translate: 0.22px 0; } 57.21% { translate: -0.33px 0; } 60.00% { translate: -0.65px 0; } 62.79% { translate: -0.70px 0; } 65.58% { translate: -0.53px 0; } 68.36% { translate: -0.24px 0; } 71.15% { translate: 0.05px 0; } 73.94% { translate: 0.25px 0; } 76.73% { translate: 0.33px 0; } 79.52% { translate: 0.29px 0; } 82.30% { translate: 0.18px 0; } 85.09% { translate: 0.04px 0; } 87.88% { translate: -0.08px 0; } 90.67% { translate: -0.14px 0; } 93.45% { translate: -0.15px 0; } 100% { translate: 0 0; }",
      "shake-4":
        "0% { translate: 0 0; } 13.09% { translate: 0.00px 0; } 15.88% { translate: 4.73px 0; } 18.67% { translate: 6.90px 0; } 21.45% { translate: 6.49px 0; } 24.24% { translate: 4.24px 0; } 27.03% { translate: 1.29px 0; } 29.82% { translate: -1.33px 0; } 32.61% { translate: -2.92px 0; } 35.39% { translate: -3.24px 0; } 38.18% { translate: -2.53px 0; } 40.97% { translate: -1.23px 0; } 43.76% { translate: 0.11px 0; } 46.55% { translate: 1.10px 0; } 49.33% { translate: 1.51px 0; } 52.12% { translate: 1.38px 0; } 54.91% { translate: 0.87px 0; } 57.70% { translate: 0.22px 0; } 60.48% { translate: -0.33px 0; } 63.27% { translate: -0.65px 0; } 66.06% { translate: -0.70px 0; } 68.85% { translate: -0.53px 0; } 71.64% { translate: -0.24px 0; } 74.42% { translate: 0.05px 0; } 77.21% { translate: 0.25px 0; } 80.00% { translate: 0.33px 0; } 82.79% { translate: 0.29px 0; } 85.58% { translate: 0.18px 0; } 88.36% { translate: 0.04px 0; } 91.15% { translate: -0.08px 0; } 93.94% { translate: -0.14px 0; } 96.73% { translate: -0.15px 0; } 100% { translate: 0 0; }",
      "shake-5":
        "0% { translate: 0 0; } 16.36% { translate: 0.00px 0; } 19.15% { translate: 4.73px 0; } 21.94% { translate: 6.90px 0; } 24.73% { translate: 6.49px 0; } 27.52% { translate: 4.24px 0; } 30.30% { translate: 1.29px 0; } 33.09% { translate: -1.33px 0; } 35.88% { translate: -2.92px 0; } 38.67% { translate: -3.24px 0; } 41.45% { translate: -2.53px 0; } 44.24% { translate: -1.23px 0; } 47.03% { translate: 0.11px 0; } 49.82% { translate: 1.10px 0; } 52.61% { translate: 1.51px 0; } 55.39% { translate: 1.38px 0; } 58.18% { translate: 0.87px 0; } 60.97% { translate: 0.22px 0; } 63.76% { translate: -0.33px 0; } 66.55% { translate: -0.65px 0; } 69.33% { translate: -0.70px 0; } 72.12% { translate: -0.53px 0; } 74.91% { translate: -0.24px 0; } 77.70% { translate: 0.05px 0; } 80.48% { translate: 0.25px 0; } 83.27% { translate: 0.33px 0; } 86.06% { translate: 0.29px 0; } 88.85% { translate: 0.18px 0; } 91.64% { translate: 0.04px 0; } 94.42% { translate: -0.08px 0; } 97.21% { translate: -0.14px 0; } 100.00% { translate: -0.15px 0; } 100% { translate: 0 0; }",
      reveal: "from { opacity: 0; filter: blur(4px); }",
    },
  },
};
