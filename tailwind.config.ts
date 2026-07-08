import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        // Primary brand: electric violet
        primary: {
          50: '#f3f0ff',
          100: '#e9e3ff',
          200: '#d4caff',
          300: '#b4a4ff',
          400: '#9174ff',
          500: '#7c3aed',
          600: '#6d28d9',
          700: '#5b21b6',
          800: '#4c1d95',
          900: '#3b1677',
        },
        // Accent: cyan
        accent: {
          50: '#ecfeff',
          100: '#cffafe',
          200: '#a5f3fc',
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
          700: '#0e7490',
        },
        // Surface grays (dark mode oriented)
        surface: {
          50: '#f8fafc',
          100: '#f1f5f9',
          900: '#0f1117',
          950: '#090b0f',
        },
        // Semantic colors for algorithm states
        algo: {
          default: '#6366f1',
          comparing: '#f59e0b',
          swapping: '#ef4444',
          sorted: '#10b981',
          pivot: '#ec4899',
          visited: '#8b5cf6',
          current: '#06b6d4',
          path: '#22c55e',
          highlight: '#f97316',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'mesh-gradient':
          'radial-gradient(at 40% 20%, hsla(263,70%,50%,0.3) 0px, transparent 50%), radial-gradient(at 80% 0%, hsla(197,80%,50%,0.25) 0px, transparent 50%), radial-gradient(at 0% 50%, hsla(280,60%,40%,0.2) 0px, transparent 50%)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(124, 58, 237, 0.3)' },
          '100%': { boxShadow: '0 0 20px rgba(124, 58, 237, 0.8)' },
        },
      },
      boxShadow: {
        'glow-primary': '0 0 20px rgba(124, 58, 237, 0.4)',
        'glow-accent': '0 0 20px rgba(6, 182, 212, 0.4)',
        'inner-glow': 'inset 0 0 20px rgba(124, 58, 237, 0.1)',
      },
    },
  },
  plugins: [],
}

export default config
