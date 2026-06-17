/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "media",
  theme: {
    extend: {
      colors: {
        bms: {
          red:    "#F84464",
          nav:    "#333333",
          // CSS-variable-driven — auto-switch with theme
          bg:     "var(--color-bg)",
          card:   "var(--color-card)",
          border: "var(--color-border)",
          text:   "var(--color-text)",
          muted:  "var(--color-muted)",
          subtle: "var(--color-subtle)",
          // fixed dark values (for nav, always-dark elements)
          dark:   "#1a1a1a",
        },
      },
    },
  },
  plugins: [],
}
