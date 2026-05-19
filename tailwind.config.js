/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sakin: {
          cream: "#FDFBF7", // Warmer, softer linen white
          linen: "#F6F2E9",  // Creamy soft linen
          charcoal: "#201E1B", // Soft warm black instead of harsh grey
          wheat: "#D0C0AA",
          "wheat-dark": "#9C8A70",
          clay: "#723C39", // Softer luxury terracotta/clay
          sage: "#6E7E6A"  // Calming deep sage
        }
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'serif'],
        sans: ['var(--font-jost)', 'sans-serif'],
      },
      transitionTimingFunction: {
        'sakin-fluid': 'cubic-bezier(0.16, 1, 0.3, 1)',
      }
    },
  },
  plugins: [],
}
