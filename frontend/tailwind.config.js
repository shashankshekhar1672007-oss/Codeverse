/** Colours and fonts map to CSS variables in src/styles/tokens.css. */
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        void: v("c-void"),
        cosmos: v("c-cosmos"),
        hull: { DEFAULT: v("c-hull"), light: v("c-hull-light") },
        starlight: v("c-starlight"),
        mist: v("c-mist"),
        solar: { DEFAULT: v("c-solar"), light: v("c-amber") },
        ion: v("c-ion"),
        emerald: v("c-emerald"),
        crimson: v("c-crimson"),
      },
      fontFamily: {
        display: "var(--font-display)",
        heading: "var(--font-heading)",
        body: "var(--font-body)",
        mono: "var(--font-mono)",
      },
      boxShadow: {
        hud: "var(--shadow-hud)",
        lift: "var(--shadow-lift)",
        solar: "var(--shadow-solar)",
        ion: "var(--shadow-ion)",
      },
    },
  },
  plugins: [],
};
