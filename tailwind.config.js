const config = {
  plugins: [require("tailwindcss-animate")],
};
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        creator: {
          dark: "#050505",
          cardDark: "#0c0d0e",
          lime: "#ccff00",
          limeHover: "#b8e600",
          limeLight: "#f4fce3",
          softBg: "#f5f7eb",
          cardLight: "#ffffff",
          textDark: "#0f172a",
          borderLight: "#e2e8f0",
          borderDark: "#27272a"
        }
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      animation: {
        "pulse-subtle": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "bounce-slow": "bounce 2s infinite",
      },
    },
  },
  plugins: [],
};
