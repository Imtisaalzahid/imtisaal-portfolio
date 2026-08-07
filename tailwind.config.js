/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: "#2563EB",
        "primary-hover": "#1D4ED8",
        secondary: "#0F172A",
        accent: "#06B6D4",
        "accent-blue": "#3B82F6",
        success: "#10B981",
        "dark-bg": "#020617",
        "card-bg": "rgba(15, 23, 42, 0.75)",
        "glass-border": "rgba(255, 255, 255, 0.1)",
        "on-surface-variant": "#94a3b8",
        "surface-container": "rgba(15, 23, 42, 0.6)",
        "surface-glass": "rgba(255,255,255,0.03)",
      },
      fontFamily: {
        headline: ["Poppins", "sans-serif"],
        body: ["Inter", "sans-serif"],
        label: ["JetBrains Mono", "monospace"],
      },
      boxShadow: {
        'blue-glow': '0 0 25px rgba(37, 99, 235, 0.35)',
        'cyan-glow': '0 0 25px rgba(6, 182, 212, 0.35)',
      }
    },
  },
  plugins: [],
}
