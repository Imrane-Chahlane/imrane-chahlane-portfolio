/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        ink: "#07111f",
        ocean: "#0b2a4d",
        cyber: "#22d3ee",
        iris: "#7c3aed",
        mint: "#34d399",
        coral: "#fb7185",
      },
      boxShadow: {
        glow: "0 0 45px rgba(34, 211, 238, 0.22)",
        violet: "0 20px 70px rgba(124, 58, 237, 0.28)",
      },
      backgroundImage: {
        "panel-grid":
          "linear-gradient(rgba(255,255,255,.055) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.055) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
