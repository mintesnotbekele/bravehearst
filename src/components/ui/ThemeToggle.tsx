"use client";

import { Moon, Sun, Monitor } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";

export function ThemeToggle() {
  const { theme, changeTheme } = useTheme();

  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-border bg-bg-elevated p-1 shadow-sm">
      <button
        type="button"
        aria-label="Light mode"
        onClick={() => changeTheme("light")}
        className={cn(
          "rounded-full p-2 transition-colors",
          theme === "light"
            ? "bg-brand-500 text-white"
            : "text-text-muted hover:bg-neutral-100 dark:hover:bg-neutral-200/10"
        )}
      >
        <Sun className="h-4 w-4" />
      </button>
      <button
        type="button"
        aria-label="Dark mode"
        onClick={() => changeTheme("dark")}
        className={cn(
          "rounded-full p-2 transition-colors",
          theme === "dark"
            ? "bg-brand-500 text-white"
            : "text-text-muted hover:bg-neutral-100 dark:hover:bg-neutral-200/10"
        )}
      >
        <Moon className="h-4 w-4" />
      </button>
      <button
        type="button"
        aria-label="System theme"
        onClick={() => changeTheme("system")}
        className={cn(
          "rounded-full p-2 transition-colors",
          theme === "system"
            ? "bg-brand-500 text-white"
            : "text-text-muted hover:bg-neutral-100 dark:hover:bg-neutral-200/10"
        )}
      >
        <Monitor className="h-4 w-4" />
      </button>
    </div>
  );
}