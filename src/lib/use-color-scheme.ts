"use client";

import { useEffect, useState } from "react";
import {
  ALL_SCHEME_CLASSES,
  type ColorScheme,
  SCHEME_CLASS,
  SCHEME_CYCLE,
  STORAGE_KEY,
} from "./theme.ts";

function readStored(): ColorScheme {
  if (typeof window === "undefined") return "auto";
  const stored = window.localStorage.getItem(STORAGE_KEY);
  return stored === "light" || stored === "dark" ? stored : "auto";
}

function apply(scheme: ColorScheme) {
  const root = document.documentElement;
  root.classList.remove(...ALL_SCHEME_CLASSES);
  root.classList.add(SCHEME_CLASS[scheme]);
}

export function useColorScheme() {
  const [scheme, setScheme] = useState<ColorScheme>("auto");

  // Sync state only: the class is applied on click, so the inline script's
  // pre-paint choice is never overwritten by hydration.
  useEffect(() => {
    setScheme(readStored());
  }, []);

  const set = (next: ColorScheme) => {
    setScheme(next);
    window.localStorage.setItem(STORAGE_KEY, next);
    apply(next);
  };

  const cycle = () => set(SCHEME_CYCLE[(SCHEME_CYCLE.indexOf(scheme) + 1) % SCHEME_CYCLE.length]);

  return { scheme, set, cycle };
}
