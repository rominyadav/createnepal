import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1d4ed8', // Blue for trust
        secondary: '#10b981', // Green for growth
        accent: '#f97316', // Orange for CTAs
      },
      fontFamily: {
        sans: ['Inter', 'Arial', 'Helvetica', 'sans-serif'],
      },
    },
  },
  plugins: [
    function ({ addUtilities, addBase }: {
      addUtilities: (utilities: Record<string, any>, variants?: string[]) => void;
      addBase: (base: Record<string, any>) => void;
    }) {
      addUtilities({
        '.border-spin': {
          'animation': 'border-spin 7s linear infinite',
        },
      });

      addBase({
        '@keyframes border-spin': {
          '100%': {
            transform: 'rotate(-360deg)',
          },
        },
      });
    },
  ],
};

export default config;