/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#EFEBDE",
        paper2: "#E6E0CE",
        card: "#FBF9F2",
        ink: "#2B2A25",
        muted: "#6B6858",
        forest: "#2F5C46",
        forest2: "#25493A",
        gold: "#B8892B",
        rust: "#9C4A32",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
      },
    },
  },
  plugins: [],
};
