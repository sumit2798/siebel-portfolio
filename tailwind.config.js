/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0a0f1d", // deeper slate
        surface: "#111827", // gray-900
        surfaceHover: "#1f2937", // gray-800
        primary: "#3b82f6", // blue-500
        accent: "#f59e0b", // amber-500 for Oracle vibe
        textMain: "#f3f4f6",
        textMuted: "#9ca3af",
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
