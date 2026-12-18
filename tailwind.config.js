/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B1830',
          950: '#060E1E',
          900: '#0B1830',
          800: '#12223F',
          700: '#1B2F52',
          600: '#2A4270',
        },
        // Brändiroheline (OK Keskuse logo järgi)
        brand: {
          DEFAULT: '#1E8753',
          300: '#8EDDB5',
          400: '#4CC48A',
          500: '#2FA86F',
          600: '#1E8753',
          700: '#176B42',
        },
        // Logo „Keskus“ sõna sügavam lehtroheline
        leaf: {
          DEFAULT: '#3F8F2A',
          400: '#7CC243',
        },
        mist: '#F4F7FA',
        safe: {
          DEFAULT: '#22C55E',
          400: '#4ADE80',
          600: '#16A34A',
        },
        ink: {
          DEFAULT: '#0B1830',
          soft: '#4A5A75',
          mute: '#7A879C',
        },
      },
      fontFamily: {
        sans: ['"Manrope Variable"', 'Manrope', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(11,24,48,0.04), 0 8px 24px -8px rgba(11,24,48,0.10)',
        lift: '0 2px 4px rgba(11,24,48,0.05), 0 24px 48px -16px rgba(11,24,48,0.22)',
        glow: '0 0 0 1px rgba(47,168,111,0.35), 0 12px 40px -8px rgba(47,168,111,0.45)',
      },
      letterSpacing: {
        tightest: '-0.045em',
      },
      maxWidth: {
        site: '1240px',
      },
    },
  },
  plugins: [],
};
