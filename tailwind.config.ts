import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

const config: Config = {
  darkMode: ["class", '[data-theme="dark"]'],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.25rem",
        lg: "2rem",
        xl: "2.5rem",
        "2xl": "3rem",
      },
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      // ─── Typography ─────────────────────────────────────
      fontFamily: {
        sans: ["var(--font-sans)", ...defaultTheme.fontFamily.sans],
        display: ["var(--font-sans)", ...defaultTheme.fontFamily.sans],
      },
      fontSize: {
        xs: ["0.75rem", { lineHeight: "1.25rem", letterSpacing: "0.01em" }],
        sm: ["0.875rem", { lineHeight: "1.375rem", letterSpacing: "0.01em" }],
        base: ["1rem", { lineHeight: "1.625rem", letterSpacing: "0.005em" }],
        lg: ["1.125rem", { lineHeight: "1.75rem", letterSpacing: "0.005em" }],
        xl: ["1.25rem", { lineHeight: "1.875rem", letterSpacing: "0em" }],
        "2xl": ["1.5rem", { lineHeight: "2rem", letterSpacing: "-0.01em" }],
        "3xl": ["1.875rem", { lineHeight: "2.25rem", letterSpacing: "-0.015em" }],
        "4xl": ["2.25rem", { lineHeight: "2.5rem", letterSpacing: "-0.02em" }],
        "5xl": ["3rem", { lineHeight: "1.15", letterSpacing: "-0.025em" }],
        "6xl": ["3.75rem", { lineHeight: "1.1", letterSpacing: "-0.03em" }],
        "7xl": ["4.5rem", { lineHeight: "1.05", letterSpacing: "-0.035em" }],
        "8xl": ["6rem", { lineHeight: "1", letterSpacing: "-0.04em" }],
        "9xl": ["8rem", { lineHeight: "1", letterSpacing: "-0.045em" }],
      },

      // ─── Colors (mapped from CSS variables) ──────────────
      colors: {
        brand: {
          50: "var(--brand-50)",
          100: "var(--brand-100)",
          200: "var(--brand-200)",
          300: "var(--brand-300)",
          400: "var(--brand-400)",
          500: "var(--brand-500)",
          600: "var(--brand-600)",
          700: "var(--brand-700)",
          800: "var(--brand-800)",
          900: "var(--brand-900)",
        },
        health: {
          50: "var(--health-50)",
          100: "var(--health-100)",
          200: "var(--health-200)",
          300: "var(--health-300)",
          400: "var(--health-400)",
          500: "var(--health-500)",
          600: "var(--health-600)",
          700: "var(--health-700)",
          800: "var(--health-800)",
          900: "var(--health-900)",
        },
        action: {
          50: "var(--action-50)",
          100: "var(--action-100)",
          200: "var(--action-200)",
          300: "var(--action-300)",
          400: "var(--action-400)",
          500: "var(--action-500)",
          600: "var(--action-600)",
          700: "var(--action-700)",
          800: "var(--action-800)",
          900: "var(--action-900)",
        },
        neutral: {
          0: "var(--neutral-0)",
          50: "var(--neutral-50)",
          100: "var(--neutral-100)",
          200: "var(--neutral-200)",
          300: "var(--neutral-300)",
          400: "var(--neutral-400)",
          500: "var(--neutral-500)",
          600: "var(--neutral-600)",
          700: "var(--neutral-700)",
          800: "var(--neutral-800)",
          900: "var(--neutral-900)",
          950: "var(--neutral-950)",
        },
        bg: {
          DEFAULT: "var(--bg)",
          subtle: "var(--bg-subtle)",
          elevated: "var(--bg-elevated)",
        },
        text: {
          DEFAULT: "var(--text)",
          muted: "var(--text-muted)",
          inverse: "var(--text-inverse)",
        },
        border: {
          DEFAULT: "var(--border)",
          strong: "var(--border-strong)",
        },
        ring: "var(--ring)",
        success: "var(--success)",
        warning: "var(--warning)",
        error: "var(--error)",
        info: "var(--info)",
      },

      // ─── Spacing (extends default) ───────────────────────
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
        26: "6.5rem",
        30: "7.5rem",
        34: "8.5rem",
        38: "9.5rem",
        42: "10.5rem",
        46: "11.5rem",
        50: "12.5rem",
        54: "13.5rem",
        58: "14.5rem",
        62: "15.5rem",
        66: "16.5rem",
        70: "17.5rem",
        74: "18.5rem",
        78: "19.5rem",
        82: "20.5rem",
        86: "21.5rem",
        90: "22.5rem",
        94: "23.5rem",
        98: "24.5rem",
      },

      // ─── Border Radius ───────────────────────────────────
      borderRadius: {
        xs: "var(--radius-xs)",
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
        xl: "var(--radius-xl)",
        "2xl": "var(--radius-2xl)",
      },

      // ─── Shadows ─────────────────────────────────────────
      boxShadow: {
        xs: "0 1px 1px rgba(15, 23, 42, 0.04)",
        sm: "var(--shadow-sm)",
        md: "var(--shadow-md)",
        lg: "var(--shadow-lg)",
        xl: "var(--shadow-xl)",
        "2xl": "0 30px 80px rgba(15, 23, 42, 0.22)",
        inner: "inset 0 2px 4px rgba(15, 23, 42, 0.06)",
        none: "none",
      },

      // ─── Animation + Transitions ─────────────────────────
      transitionTimingFunction: {
        "ease-out": "var(--ease-out)",
        "ease-in": "var(--ease-in)",
        "ease-in-out": "var(--ease-in-out)",
      },
      transitionDuration: {
        fast: "var(--duration-fast)",
        DEFAULT: "var(--duration)",
        slow: "var(--duration-slow)",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-down": {
          "0%": { opacity: "0", transform: "translateY(-12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.96)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "slide-in-right": {
          "0%": { opacity: "0", transform: "translateX(16px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "slide-in-left": {
          "0%": { opacity: "0", transform: "translateX(-16px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.85" },
        },
      },
      animation: {
        "fade-in": "fade-in var(--duration) var(--ease-out) both",
        "fade-up": "fade-up var(--duration) var(--ease-out) both",
        "fade-down": "fade-down var(--duration) var(--ease-out) both",
        "scale-in": "scale-in var(--duration) var(--ease-out) both",
        "slide-in-right": "slide-in-right var(--duration) var(--ease-out) both",
        "slide-in-left": "slide-in-left var(--duration) var(--ease-out) both",
        "pulse-soft": "pulse-soft 2.4s var(--ease-in-out) infinite",
      },

      // ─── Backdrop / Blur ─────────────────────────────────
      backdropBlur: {
        xs: "2px",
        sm: "4px",
        md: "8px",
        lg: "12px",
        xl: "16px",
        "2xl": "24px",
        "3xl": "32px",
      },

      // ─── Gradients (utility presets) ─────────────────────
      backgroundImage: {
        "gradient-brand": "linear-gradient(135deg, var(--brand-500), var(--health-500))",
        "gradient-hope": "linear-gradient(135deg, var(--action-400), var(--action-600))",
        "gradient-subtle": "linear-gradient(180deg, var(--bg), var(--bg-subtle))",
        "gradient-elevated": "linear-gradient(180deg, var(--bg-elevated), var(--bg-subtle))",
      },
    },
  },
  plugins: [],
};

export default config;