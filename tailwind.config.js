/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      // Custom color palette: deep "network-night" navy base with a
      // signal-cyan accent (packets/uptime) and a warm amber accent
      // (alerts/status) — evokes a NOC / cloud console aesthetic.
      colors: {
        base: {
          DEFAULT: "#080D17", // page background
          soft: "#0D1526",    // section alt background
        },
        surface: {
          DEFAULT: "#101B30", // card background
          light: "#16233D",   // card hover / raised surface
          border: "#22314F",  // hairline borders
        },
        signal: {
          DEFAULT: "#22D3EE", // cyan — primary accent (network signal)
          dim: "#0E7490",
          bright: "#67E8F9",
        },
        alert: {
          DEFAULT: "#F5A524", // amber — secondary accent (status/alerts)
        },
        ink: {
          DEFAULT: "#E7ECF7", // primary text
          muted: "#8B98B8",   // secondary text
          faint: "#5A6785",   // tertiary/labels
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(to right, #16233D 1px, transparent 1px), linear-gradient(to bottom, #16233D 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
      animation: {
        blink: "blink 1s steps(1) infinite",
        "pulse-slow": "pulse 3s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        blink: {
          "0%, 50%": { opacity: 1 },
          "51%, 100%": { opacity: 0 },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
}
