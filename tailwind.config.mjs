/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx}'],
  theme: {
    fontFamily: {
      display: ['"Fraunces"', 'Georgia', 'serif'],
      body: ['"Karla"', 'system-ui', 'sans-serif'],
      hand: ['"Caveat"', 'cursive'],
    },
    extend: {
      colors: {
        paper: '#FCFAF8',
        encre: '#26221F',
        muted: '#7A726B',
        line: '#E9E2DA',
        framboise: {
          DEFAULT: '#A93358',
          dark: '#7E2342',
          light: '#C74D75',
        },
        wash: {
          rose: '#FAEDF2',
          violet: '#EFECF8',
          ocre: '#FAF1E2',
          vert: '#EBF4EC',
        },
      },
      borderRadius: {
        card: '14px',
        'card-lg': '18px',
      },
      maxWidth: {
        site: '1280px',
        content: '960px',
      },
      fontSize: {
        // Type scale: Fraunces display
        'display-xl': ['3.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '400' }],
        'display-lg': ['2.75rem', { lineHeight: '1.15', letterSpacing: '-0.015em', fontWeight: '400' }],
        'display-md': ['2rem', { lineHeight: '1.2', letterSpacing: '-0.01em', fontWeight: '400' }],
        'display-sm': ['1.5rem', { lineHeight: '1.25', letterSpacing: '-0.005em', fontWeight: '400' }],
        // Karla body
        'body-lg': ['1.125rem', { lineHeight: '1.65' }],
        'body': ['1rem', { lineHeight: '1.65' }],
        'body-sm': ['0.875rem', { lineHeight: '1.6' }],
        'body-xs': ['0.75rem', { lineHeight: '1.5' }],
        // Caveat hand
        'hand-lg': ['1.5rem', { lineHeight: '1.3' }],
        'hand': ['1.25rem', { lineHeight: '1.3' }],
        'hand-sm': ['1rem', { lineHeight: '1.3' }],
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
