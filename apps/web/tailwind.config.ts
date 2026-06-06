import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{ts,tsx}",
    "../../packages/ui/src/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        alabaster: "#FAF9F7",
        bone: "#F0EDE6",
        stone: "#E8E4DC",
        charcoal: "#1A1A1A",
        "charcoal-muted": "#6B6B6B",
        olive: "#5C6B58",
        cream: "#FDFBF7",
        sage: "#8B9A7D",
        "warm-gray": "#A8A29E",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Manrope", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Neue Montreal", "system-ui", "sans-serif"],
      },
      fontSize: {
        'display-xl': ['4.5rem', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        'display-lg': ['3.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-md': ['2.5rem', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
        'display-sm': ['1.75rem', { lineHeight: '1.2', letterSpacing: '0' }],
      },
      spacing: {
        '18': '4.2rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
      },
      boxShadow: {
        'quiet': '0 24px 70px rgba(23, 23, 23, 0.08)',
        'glow-soft': '0 0 40px rgba(92, 107, 88, 0.15)',
        'glow-accent': '0 0 60px rgba(201, 155, 74, 0.2)',
      },
      transitionTimingFunction: {
        'luxury-out': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'luxury-in': 'cubic-bezier(0.7, 0, 0.3, 1)',
      },
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
        '800': '800ms',
        '1200': '1200ms',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s ease-luxury-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s infinite',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};

export default config;