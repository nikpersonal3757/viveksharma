import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        gold: "#D4AF37",
        "gold-light": "#F5D76E",
        "royal-blue": "#1A2744",
        cream: "#FDF5E6",
        parchment: "#FFF8E7",
        saffron: "#E36B10",
        "saffron-light": "#F47920",
        "saffron-deep": "#C45A0A",
        "deep-navy": "#001F3F",
        "temple-brown": "#5C3D2E",
      },
      fontFamily: {
        sans: ["var(--font-noto-sans)", "var(--font-outfit)", "system-ui", "sans-serif"],
        serif: ["var(--font-noto-serif)", "var(--font-outfit)", "Georgia", "serif"],
        hindi: ["var(--font-noto-serif)", "serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "hero-glow":
          "radial-gradient(ellipse 80% 60% at 30% 40%, rgba(227,107,16,0.25) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 70% 60%, rgba(212,175,55,0.15) 0%, transparent 50%)",
        parchment:
          "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d4af37' fill-opacity='0.04'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
      },
      boxShadow: {
        saffron: "0 8px 32px rgba(227, 107, 16, 0.25)",
        gold: "0 4px 20px rgba(212, 175, 55, 0.3)",
        card: "0 4px 24px rgba(92, 61, 46, 0.08)",
      },
      animation: {
        shimmer: "shimmer 2s infinite",
        marquee: "marquee 25s linear infinite",
        "float-slow": "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
      },
      keyframes: {
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
