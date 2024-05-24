/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#050816",
        "navbar-border": "#515151",
      },
      boxShadow: {
        card: "0px 35px 120px -15px #211e35",
        navShadow: "0px 0px 10px 2px #fff",
      },
      screens: {
        xs: "350px",
      },
    },
  },
  plugins: [],
};
