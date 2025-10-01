import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: 'var(--color-bg)',
        fg: 'var(--color-fg)',
        accent: 'var(--color-accent)',
        surface: 'var(--color-surface)',
        border: 'var(--color-border)',
        'text-secondary': 'var(--color-text-secondary)',
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
        lg: '16px',
        xl: '24px',
      },
      boxShadow: {
        card: '0 4px 16px hsla(210, 10%, 15%, 0.08)',
        dropdown: '0 8px 24px hsla(210, 10%, 15%, 0.12)',
        modal: '0 12px 36px hsla(210, 10%, 15%, 0.16)',
      },
    },
  },
  plugins: [],
};

export default config;
