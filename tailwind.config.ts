import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#00D9A5',
          dark: '#00B894',
        },
        background: {
          DEFAULT: '#0A0A0A',
          secondary: '#111111',
          tertiary: '#1A1A1A',
          light: '#FFFFFF',
          'light-secondary': '#F5F5F5',
          'light-tertiary': '#E5E5E5',
        },
        text: {
          primary: '#FFFFFF',
          secondary: '#A0A0A0',
          tertiary: '#666666',
          'dark-primary': '#0A0A0A',
          'dark-secondary': '#4A4A4A',
          'dark-tertiary': '#6A6A6A',
        },
        border: {
          DEFAULT: '#2A2A2A',
          hover: '#3A3A3A',
          light: '#E5E5E5',
          'light-hover': '#D5D5D5',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;

