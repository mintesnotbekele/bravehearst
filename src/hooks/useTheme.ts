"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark" | "system";

export function useTheme() {
  const [theme, setTheme] = useState<Theme>("system");
  const [resolvedTheme, setResolvedTheme] = useState<"light" | "dark">("light");

  // Initialize theme from localStorage or system
  useEffect(() => {
    const stored = localStorage.getItem("theme") as Theme | null;
    const initial = stored ?? "system";
    setTheme(initial);

    const applyTheme = (t: Theme) => {
      const root = document.documentElement;
      if (t === "system") {
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        const mode = prefersDark ? "dark" : "light";
        root.setAttribute("data-theme", mode);
        setResolvedTheme(mode);
      } else {
        root.setAttribute("data-theme", t);
        setResolvedTheme(t);
      }
    };

    applyTheme(initial);

    // Listen to system changes if system theme selected
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const listener = () => {
      if (theme === "system") {
        applyTheme("system");
      }
    };
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, [theme]);

  const changeTheme = (t: Theme) => {
    setTheme(t);
    localStorage.setItem("theme", t);
    const root = document.documentElement;
    if (t === "system") {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      const mode = prefersDark ? "dark" : "light";
      root.setAttribute("data-theme", mode);
      setResolvedTheme(mode);
    } else {
      root.setAttribute("data-theme", t);
      setResolvedTheme(t);
    }
  };

  return { theme, resolvedTheme, changeTheme };
}