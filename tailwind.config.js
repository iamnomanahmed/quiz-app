/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      colors: {
        brand: {
          50:  "#f0f4ff",
          100: "#dce8ff",
          200: "#b9d1ff",
          400: "#6b9eff",
          500: "#4477f5",
          600: "#2d5ee0",
          700: "#2148c5",
          800: "#1a3a9e",
          900: "#122878",
        },
        teal: {
          50:  "#e5f9f4",
          100: "#b3f0e1",
          400: "#2ec8a0",
          600: "#0d9471",
          800: "#065e49",
        },
        amber: {
          50:  "#fffbeb",
          100: "#fef3c7",
          400: "#f59e0b",
          600: "#d97706",
          800: "#92400e",
        },
        rose: {
          50:  "#fff1f2",
          100: "#ffe4e6",
          400: "#fb7185",
          600: "#e11d48",
          800: "#9f1239",
        },
      },
      animation: {
        "fade-in": "fadeIn 0.3s ease-out",
        "slide-up": "slideUp 0.4s ease-out",
        "pop":      "pop 0.2s ease-out",
      },
      keyframes: {
        fadeIn:  { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        slideUp: { "0%": { opacity: "0", transform: "translateY(12px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
        pop:     { "0%": { transform: "scale(0.95)" }, "60%": { transform: "scale(1.03)" }, "100%": { transform: "scale(1)" } },
      },
    },
  },
  plugins: [],
};
