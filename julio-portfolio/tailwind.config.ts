import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#050810",
        navy: "#061640",
        surface: "#081333",
        raised: "#0B1A44",
        line: "#16285A",
        ocean: "#1246A0",
        blue: { DEFAULT: "#1675D1", soft: "#1675D126" },
        cyan: "#32B8DC",
        paper: "#E8F4FF",
        mute: "#9AABC8",
      },
      fontFamily: {
        display: ['"Manrope Variable"', "system-ui", "sans-serif"],
        // Detalhes em kanji: usa a fonte serifada japonesa do sistema (sem baixar arquivos pesados).
        jp: ['"Noto Serif JP"', '"Hiragino Mincho ProN"', '"Yu Mincho"', "serif"],
        sans: ['"Inter Variable"', "system-ui", "sans-serif"],
      },
      maxWidth: { site: "1240px" },
      keyframes: {
        rise: { from: { opacity: "0", transform: "translateY(18px)" }, to: { opacity: "1", transform: "none" } },
        drift: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-8px)" } },
        tide: { "0%,100%": { transform: "translateX(0)" }, "50%": { transform: "translateX(-28px)" } },
        tide2: { "0%,100%": { transform: "translateX(0)" }, "50%": { transform: "translateX(22px)" } },
        rise2: { "0%": { transform: "translateY(0)", opacity: "0" }, "15%": { opacity: ".7" }, "100%": { transform: "translateY(-120px)", opacity: "0" } },
      },
      animation: {
        rise: "rise .8s cubic-bezier(.2,.7,.2,1) both",
        drift: "drift 7s ease-in-out infinite",
        tide: "tide 14s ease-in-out infinite",
        tide2: "tide2 18s ease-in-out infinite",
        bubble: "rise2 9s ease-in infinite",
      },
    },
  },
  plugins: [],
};

export default config;
