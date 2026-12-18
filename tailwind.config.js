/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      screens: {
        short: { raw: "(max-height: 520px)" },
      },
      // Los colores salen de variables CSS (ver globals.css): así el tema claro de la página
      // y el tema nocturno de la pantalla del árbol comparten los mismos nombres.
      colors: {
        paper: "rgb(var(--c-paper) / <alpha-value>)", // fondo de la página
        card: "rgb(var(--c-card) / <alpha-value>)", // tarjetas y fichas
        "card-tint": "rgb(var(--c-card-tint) / <alpha-value>)",
        ink: "rgb(var(--c-ink) / <alpha-value>)", // texto
        accent: "rgb(var(--c-accent) / <alpha-value>)", // acento principal (títulos, botones)
        holly: "rgb(var(--c-holly) / <alpha-value>)", // acento secundario (verde acebo)
        ice: "rgb(var(--c-ice) / <alpha-value>)",
        surface: "var(--surface)", // paneles translúcidos
      },
      fontFamily: {
        display: ['"Playfair Display Variable"', "Georgia", "serif"],
        body: ['"Nunito Variable"', "system-ui", "sans-serif"],
        script: ['"Dancing Script Variable"', "cursive"],
      },
    },
  },
  plugins: [],
};
