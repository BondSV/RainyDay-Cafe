import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: 'var(--bg-primary)',
          surface: 'var(--bg-surface)',
          alt: 'var(--bg-surface-alt)',
          hover: 'var(--bg-hover)',
        },
        border: {
          DEFAULT: 'var(--border-default)',
          focus: 'var(--border-focus)',
        },
        text: {
          primary: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          muted: 'var(--text-muted)',
        },
        accent: {
          green: 'var(--accent-green)',
          amber: 'var(--accent-amber)',
          red: 'var(--accent-red)',
          blue: 'var(--accent-blue)',
        },
      },
      fontFamily: {
        sans: ['"DM Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        panel: '0 1px 2px rgba(0, 0, 0, 0.35)',
        blue: '0 4px 12px rgba(59, 130, 246, 0.12)',
      },
      borderRadius: {
        panel: '10px',
      },
      keyframes: {
        'node-shake': {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%': { transform: 'translateX(-3px)' },
          '40%': { transform: 'translateX(3px)' },
          '60%': { transform: 'translateX(-2px)' },
          '80%': { transform: 'translateX(2px)' },
        },
        'node-glow': {
          '0%': { filter: 'drop-shadow(0 0 10px var(--green-glow))' },
          '50%': { filter: 'drop-shadow(0 0 18px var(--green-glow))' },
          '100%': { filter: 'drop-shadow(0 0 10px var(--green-glow))' },
        },
        'connection-pulse': {
          '0%': { stroke: 'var(--border-default)', strokeOpacity: '1', strokeWidth: '1.5' },
          '50%': { stroke: 'var(--accent-blue)', strokeOpacity: '0.8', strokeWidth: '3' },
          '100%': { stroke: 'var(--border-default)', strokeOpacity: '1', strokeWidth: '1.5' },
        },
        'fade-scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.97)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'node-shake': 'node-shake 250ms ease-in-out',
        'node-glow': 'node-glow 600ms ease',
        'connection-pulse': 'connection-pulse 600ms ease-in-out',
        'fade-scale-in': 'fade-scale-in 300ms ease',
        'slide-up': 'slide-up 300ms ease-out',
      },
    },
  },
  plugins: [],
} satisfies Config;
