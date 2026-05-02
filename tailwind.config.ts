import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Newsreader', 'Lyon Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        paper: 'var(--paper)',
        'paper-deep': 'var(--paper-deep)',
        sheet: 'var(--sheet)',
        'sheet-edge': 'var(--sheet-edge)',
        ink: {
          DEFAULT: 'var(--ink)',
          2: 'var(--ink-2)',
          3: 'var(--ink-3)',
          4: 'var(--ink-4)',
        },
        hair: {
          DEFAULT: 'var(--hair)',
          soft: 'var(--hair-soft)',
        },
        green: {
          50: 'var(--green-50)',
          200: 'var(--green-200)',
          300: 'var(--green-300)',
          700: 'var(--green-700)',
          800: 'var(--green-800)',
        },
        crit: 'var(--crit)',
        'crit-bg': 'var(--crit-bg)',
        warn: 'var(--warn)',
        'warn-bg': 'var(--warn-bg)',
      },
      borderRadius: {
        paper: '2px',
        card: '4px',
        control: '6px',
        soft: '8px',
        modal: '12px',
      },
      letterSpacing: {
        display: '-0.025em',
        h: '-0.012em',
        overline: '0.18em',
      },
      animation: {
        'paper-rise': 'paperRise 700ms cubic-bezier(0.18,0.8,0.34,1) both',
        'paper-fade': 'paperFade 800ms ease-out both',
        'rule-grow': 'ruleGrow 900ms cubic-bezier(0.22,1,0.36,1) both',
      },
      keyframes: {
        paperRise: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        paperFade: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        ruleGrow: {
          '0%': { transform: 'scaleX(0)', transformOrigin: 'left' },
          '100%': { transform: 'scaleX(1)', transformOrigin: 'left' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
