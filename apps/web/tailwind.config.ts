import type { Config } from 'tailwindcss';

/**
 * Tokens de diseño de SmartIuris.
 * Provienen del diseño original (code.html) y son la única fuente de
 * colores, tipografía, radios y espaciados del sistema.
 */
const config: Config = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'azul-marino': '#13273F',
        crema: '#E9D4C3',
        vino: '#4E0000',
        'crema-claro': '#F8F0E8',
        blanco: '#FFFFFF',
        'texto-oscuro': '#1E1E1E',
        primary: '#13273F',
        'on-primary': '#E9D4C3',
        'on-primary-bright': '#FFFFFF',
        'primary-container': '#EBF1FF',
        'on-primary-container': '#13273F',
        secondary: '#E9D4C3',
        'on-secondary': '#1E1E1E',
        accent: '#4E0000',
        'on-accent': '#FFFFFF',
        'accent-container': '#FFEDEA',
        'on-accent-container': '#4E0000',
        surface: '#F8F0E8',
        'on-surface': '#1E1E1E',
        'surface-card': '#FFFFFF',
        'on-surface-card': '#1E1E1E',
        'surface-muted': '#E9D4C3',
        'on-surface-muted': '#1E1E1E',
        'on-surface-variant': '#4A4641',
        outline: '#857466',
        'outline-variant': '#D7C3B2',
        success: '#2F6B4F',
        'on-success': '#FFFFFF',
        'success-container': '#EBF5EF',
        'on-success-container': '#105137',
        warning: '#B7791F',
        'on-warning': '#1E1E1E',
        'warning-container': '#FFEEDE',
        'on-warning-container': '#472A00',
        error: '#A32A2A',
        'on-error': '#FFFFFF',
        'error-container': '#FFEDEB',
        'on-error-container': '#68000A',
      },
      borderRadius: {
        sm: '4px',
        DEFAULT: '8px',
        md: '8px',
        lg: '8px',
        full: '9999px',
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '16px',
        'gutter-lg': '24px',
        'gutter-xl': '32px',
        section: '40px',
        'page-margin': '32px',
      },
      fontFamily: {
        headline: ['var(--font-lato)', 'Lato', 'sans-serif'],
        title: ['var(--font-lato)', 'Lato', 'sans-serif'],
        body: ['var(--font-lato)', 'Lato', 'sans-serif'],
        label: ['var(--font-lato)', 'Lato', 'sans-serif'],
      },
      fontSize: {
        'headline-lg': ['28px', { lineHeight: '36px', letterSpacing: '-0.25px', fontWeight: '700' }],
        'headline-md': ['20px', { lineHeight: '28px', letterSpacing: '0px', fontWeight: '700' }],
        'title-md': ['16px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '700' }],
        'body-lg': ['16px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '400' }],
        'body-md': ['14px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '400' }],
        'label-lg': ['14px', { lineHeight: '20px', letterSpacing: '0.1px', fontWeight: '700' }],
        'label-sm': ['12px', { lineHeight: '16px', letterSpacing: '0.2px', fontWeight: '700' }],
      },
      transitionDuration: {
        'state-change': '120ms',
        'surface-enter': '200ms',
        'surface-exit': '150ms',
      },
      transitionTimingFunction: {
        'state-change': 'ease-out',
        'surface-enter': 'cubic-bezier(0.2, 0, 0, 1)',
        'surface-exit': 'cubic-bezier(0.3, 0, 1, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
