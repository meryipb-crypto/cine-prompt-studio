/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0A0A0A',
          card: '#131313',
          line: '#262626',
          soft: '#191919',
        },
        neon: {
          DEFAULT: '#FF5A1F',
          dim: '#E04A12',
        },
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Space Grotesk"', 'ui-monospace', 'monospace'],
        sans: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        neon: '0 0 0 1px #FF5A1F, 0 0 18px rgba(255, 90, 31, 0.25)',
      },
    },
  },
  plugins: [],
};
