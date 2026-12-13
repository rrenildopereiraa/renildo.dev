import { defineConfig } from "vite-plus";

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  fmt: {
    // Written by tools/swipe/build.mjs, or copied from node_modules.
    ignorePatterns: ["swipe/assets/**", "swipe/**/index.html"],
  },
  lint: {
    ignorePatterns: ["swipe/assets/**"],
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
  },
});
