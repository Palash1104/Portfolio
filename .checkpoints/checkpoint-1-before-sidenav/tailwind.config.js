/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  // hover styles apply only on devices with a mouse, so taps on phones
  // don't leave things stuck in their hover state
  future: {
    hoverOnlyWhenSupported: true,
  },
  theme: {
    extend: {
      colors: {
        // the page itself
        ink: "#000000",
        // raised cards and panels
        panel: "#0b0b0d",
        // body copy and captions
        muted: "#a1a1aa",
        faint: "#8b8b93",
        // the one colour: section labels, highlights, focus rings
        accent: "#ff8ca9",
      },
      fontFamily: {
        sans: [
          "Instrument Sans",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "sans-serif",
        ],
        display: ["Bricolage Grotesque", "Instrument Sans", "sans-serif"],
      },
      screens: {
        xs: "350px",
      },
    },
  },
  plugins: [],
};
