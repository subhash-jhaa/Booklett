/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Nunito', 'system-ui', 'sans-serif'],
        body: ['Nunito', 'system-ui', 'sans-serif'],
        display: ['Nunito', 'system-ui', 'sans-serif'],
      },
      colors: {
        bg:    '#EDEAE4',
        paper: '#FFFFFF',
        dark: {
          DEFAULT: '#1A1E26',
          soft:    '#2E3240',
        },
        lime: {
          DEFAULT: '#C2E000',
          dark:    '#A8C400',
          soft:    '#EEF9A0',
          pale:    '#F6FCD0',
        },
        muted: {
          DEFAULT: '#767B8A',
          light:   '#B0B5C3',
        },
        bdr: {
          DEFAULT: '#E2DED8',
          light:   '#EDEBE6',
        },
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        card:       '0 2px 8px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
        'card-hover':'0 8px 28px rgba(0,0,0,0.12), 0 2px 6px rgba(0,0,0,0.06)',
        nav:        '0 1px 0 rgba(0,0,0,0.07)',
        modal:      '0 24px 80px rgba(0,0,0,0.20)',
      },
      animation: {
        'fade-in':  'fadeIn 0.3s ease forwards',
        'slide-up': 'slideUp 0.3s ease forwards',
        'spin-slow':'spin 0.8s linear infinite',
      },
      keyframes: {
        fadeIn:   { from: { opacity: 0 },                                to: { opacity: 1 } },
        slideUp:  { from: { opacity: 0, transform: 'translateY(14px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
}
