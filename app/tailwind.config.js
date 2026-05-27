/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive) / <alpha-value>)",
          foreground: "hsl(var(--destructive-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Ana Agro custom colors
        dark: "#0a0a0a",
        "near-black": "#111111",
        "card-dark": "#1c1c1c",
        "mid-gray": "#2d2d2d",
        "muted-text": "#6e6e6e",
        "light-text": "#f6f6f6",
        "body-text": "#e6e6e6",
        green: {
          brand: "#2cc97a",
          light: "#35e88d",
          dark: "#22a865",
          glow: "rgba(44, 201, 122, 0.15)",
          deep: "#1a3c2a",
          "deep-alt": "#1a4d3a",
          forest: "#2d5a3d",
          "forest-alt": "#2d6b4a",
        },
        whatsapp: {
          bg: "#0b141a",
          bar: "#1f2c34",
          bubble: {
            me: "#005c4b",
            other: "#202c33",
          },
          text: "#e9edef",
          meta: "#8696a0",
          check: "#53bdeb",
          input: "#1f2c34",
          green: "#00a884",
        },
      },
      fontFamily: {
        display: ['"Instrument Serif"', 'serif'],
        sans: ['"Geist Sans"', 'sans-serif'],
        whatsapp: ['"Inter"', 'sans-serif'],
      },
      borderRadius: {
        xl: "calc(var(--radius) + 4px)",
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xs: "calc(var(--radius) - 6px)",
        "2xl": "1.25rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        glow: "0 0 20px rgba(44, 201, 122, 0.3)",
        "glow-lg": "0 0 40px rgba(44, 201, 122, 0.3)",
        "card-hover": "0 8px 32px rgba(44, 201, 122, 0.1)",
        whatsapp: "0 20px 60px rgba(0, 0, 0, 0.5), 0 0 40px rgba(44, 201, 122, 0.08)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "caret-blink": {
          "0%,70%,100%": { opacity: "1" },
          "20%,50%": { opacity: "0" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(-5px)" },
          "50%": { transform: "translateY(5px)" },
        },
        "glow-pulse": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(44, 201, 122, 0.15)" },
          "50%": { boxShadow: "0 0 40px rgba(44, 201, 122, 0.3)" },
        },
        "orb-pulse": {
          "0%, 100%": { opacity: "0.08" },
          "50%": { opacity: "0.15" },
        },
        "typing-dot": {
          "0%, 60%, 100%": { transform: "scale(1)" },
          "30%": { transform: "scale(1.3)" },
        },
        "carousel-spin": {
          "0%": { transform: "rotateY(0deg)" },
          "100%": { transform: "rotateY(360deg)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "caret-blink": "caret-blink 1.25s ease-out infinite",
        float: "float 4s ease-in-out infinite",
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
        "orb-pulse": "orb-pulse 6s ease-in-out infinite",
        "typing-dot": "typing-dot 0.6s ease-in-out infinite",
        "carousel-spin": "carousel-spin 40s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}