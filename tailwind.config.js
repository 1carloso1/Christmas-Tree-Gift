/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      screens: {
        short: { raw: "(max-height: 520px)" },
      },
      colors: {
        night: "#08111f",
        pine: "#0d2a22",
        "pine-light": "#17503f",
        gold: "#f6c453",
        berry: "#d6404a",
        cream: "#fff4df",
        ice: "#cfe8ff",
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
