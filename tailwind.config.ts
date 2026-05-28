import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        neonPurple: '#b14aed',
        neonPink: '#ff4ecd',
        bgDark: '#0a0613',
        bgPanel: '#140a24',
      },
      boxShadow: {
        glow: '0 0 20px rgba(177,74,237,0.5), 0 0 40px rgba(255,78,205,0.3)',
        glowPink: '0 0 25px rgba(255,78,205,0.7)',
      },
      fontFamily: {
        display: ['"Orbitron"', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite',
        'float': 'float 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
