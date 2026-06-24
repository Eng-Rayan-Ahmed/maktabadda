/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  safelist: [
    "bg-forest/10", "text-forest", "bg-maroon/10", "text-maroon",
    "bg-brass/10", "text-brass", "bg-ink/10", "text-ink",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Source Sans 3'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        paper: "#F3EEE3",
        paper2: "#EAE2D2",
        ink: "#211C14",
        forest: "#2F4734",
        forest2: "#1F3324",
        maroon: "#7C2A2A",
        brass: "#B08A3E",
        line: "#D9CDB2",
      },
      boxShadow: {
        card: "0 1px 0 #00000010, 0 8px 24px -12px #00000030",
      },
    },
  },
  plugins: [],
};
