/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  darkMode: ["class"],
  theme: {
    extend: {
      colors: {
        night: "var(--dpl-night)",
        graphite: "var(--dpl-graphite)",
        slate: "var(--dpl-slate)",
        snow: "var(--dpl-snow)",
        mist: "var(--dpl-mist)",
        text: "var(--dpl-text)",
        textMuted: "var(--dpl-text-muted)",
        textDark: "var(--dpl-text-dark)",
        textMutedDark: "var(--dpl-text-muted-dark)",
        teal: "var(--dpl-teal)",
        aqua: "var(--dpl-aqua)",
        violet: "var(--dpl-violet)",
        violetBright: "var(--dpl-violet-bright)"
      },
      backgroundImage: {
        spectrum: "var(--dpl-spectrum)",
        hero: "var(--dpl-hero)"
      },
      boxShadow: {
        glow: "0 0 40px rgba(25, 211, 197, 0.35)",
        card: "0 24px 48px rgba(12, 18, 34, 0.35)"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"]
      }
    }
  },
  plugins: []
};
