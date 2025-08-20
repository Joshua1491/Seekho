import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";
import lineClamp from "@tailwindcss/line-clamp";

const config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui"],
      },
    },
  },
  safelist: [
    "dark",
    "bg-gradient-to-br",
    // Top10
    "from-red-600",
    "to-red-400",
    "from-orange-600",
    "to-amber-400",
    "from-zinc-900",
    "to-zinc-800",
    "from-sky-700",
    "to-sky-400",
    "from-rose-700",
    "to-rose-500",
    "from-purple-700",
    "to-fuchsia-500",
    "from-emerald-700",
    "to-lime-500",
    "from-indigo-700",
    "to-indigo-500",
    "from-cyan-700",
    "to-cyan-500",
    "from-pink-700",
    "to-pink-500",
    // Youtube row
    "from-red-700",
    "to-red-500",
    "from-rose-700",
    "to-rose-500",
    "from-blue-700",
    "to-blue-500",
    "from-stone-700",
    "to-stone-500",
    "from-sky-700",
    "to-sky-500",
    // Sarkari row
    "from-amber-700",
    "to-yellow-500",
    "from-lime-700",
    "to-emerald-500",
    "from-slate-700",
    "to-slate-500",
    "from-emerald-700",
    "to-teal-500",
  ],
  plugins: [typography(), lineClamp()],
} satisfies Config;

export default config;
