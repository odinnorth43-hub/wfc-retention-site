import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#0F172A",
        "navy-light": "#1E293B",
        "navy-lighter": "#334155",
        blue: {
          500: "#3B82F6",
          600: "#2563EB",
        },
        emerald: {
          500: "#10B981",
          600: "#059669",
        },
        orange: {
          500: "#F97316",
          600: "#EA580C",
        },
        slate: {
          100: "#F1F5F9",
          200: "#E2E8F0",
          400: "#94A3B8",
          500: "#64748B",
          600: "#475569",
          800: "#1E293B",
        },
        gray: {
          50: "#F8FAFC",
        },
        amber: {
          400: "#FBBF24",
          500: "#F59E0B",
        },
        red: {
          500: "#EF4444",
        },
      },
      fontFamily: {
        sans: ["Inter", "DM Sans", "system-ui", "sans-serif"],
      },
      fontSize: {
        "hero": ["clamp(2.5rem,5vw,4rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "h2": ["clamp(2rem,3.5vw,2.625rem)", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        "h3": ["clamp(1.25rem,2vw,1.75rem)", { lineHeight: "1.3" }],
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "fade-in-delay-1": "fadeIn 0.6s ease-out 0.1s forwards",
        "fade-in-delay-2": "fadeIn 0.6s ease-out 0.2s forwards",
        "fade-in-delay-3": "fadeIn 0.6s ease-out 0.3s forwards",
        "slide-in-right": "slideInRight 0.8s ease-out forwards",
        "bounce-gentle": "bounceGentle 2s ease-in-out infinite",
        "pulse-ring": "pulseRing 2s ease-out infinite",
        "check-draw": "checkDraw 0.6s ease-out forwards",
        "float": "float 3s ease-in-out infinite",
        "ping-slow": "pingSlow 2s cubic-bezier(0, 0, 0.2, 1) infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(40px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        bounceGentle: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        pulseRing: {
          "0%": { transform: "scale(0.95)", boxShadow: "0 0 0 0 rgba(249,115,22,0.7)" },
          "70%": { transform: "scale(1)", boxShadow: "0 0 0 10px rgba(249,115,22,0)" },
          "100%": { transform: "scale(0.95)", boxShadow: "0 0 0 0 rgba(249,115,22,0)" },
        },
        checkDraw: {
          "0%": { strokeDashoffset: "100" },
          "100%": { strokeDashoffset: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pingSlow: {
          "75%, 100%": { transform: "scale(2)", opacity: "0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
