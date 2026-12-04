import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "rgb(var(--ink) / <alpha-value>)",
        navy: "rgb(var(--navy) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        raised: "rgb(var(--raised) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        ocean: "rgb(var(--ocean) / <alpha-value>)",
        blue: { DEFAULT: "rgb(var(--blue) / <alpha-value>)", soft: "rgb(var(--blue) / .15)" },
        cyan: "rgb(var(--cyan) / <alpha-value>)",
        paper: "rgb(var(--paper) / <alpha-value>)",
        mute: "rgb(var(--mute) / <alpha-value>)",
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
