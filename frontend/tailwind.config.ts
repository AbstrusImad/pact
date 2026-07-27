import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        abyss: {
          950: '#050816',
          900: '#070b1a',
          800: '#0a1024',
          700: '#0f1832',
          600: '#152040',
        },
        bio: {
          teal: '#00d4aa',
          violet: '#7c5cfc',
          cyan: '#00e5ff',
          rose: '#ff6eb4',
          amber: '#ffb547',
        },
        glass: {
          surface: 'rgba(15, 24, 50, 0.55)',
          border: 'rgba(0, 212, 170, 0.12)',
          glow: 'rgba(0, 212, 170, 0.06)',
        },
      },
      fontFamily: {
        display: ['var(--font-space)', 'system-ui', 'sans-serif'],
        body: ['var(--font-outfit)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist)', 'monospace'],
      },
      borderRadius: {
        glass: '20px',
      },
      boxShadow: {
        glass: '0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255,255,255,0.05)',
        'glass-hover': '0 12px 48px rgba(0, 212, 170, 0.12), inset 0 1px 0 rgba(255,255,255,0.08)',
        glow: '0 0 30px rgba(0, 212, 170, 0.15)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse-slow 4s ease-in-out infinite',
        'mesh': 'mesh-drift 20s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-slow': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        'mesh-drift': {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(30px, -20px) scale(1.05)' },
          '66%': { transform: 'translate(-20px, 15px) scale(0.95)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
