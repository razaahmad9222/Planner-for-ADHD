/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#4ECDC4',
        success: '#FFD93D',
        neutral: '#F8F9FA',
        danger: '#FFB84D',
        'text-primary': '#2D3436',
        teal: {
          50: '#E6F9F7',
          100: '#B3EDE8',
          200: '#80E1D9',
          300: '#4ECDC4',
          400: '#3CB8B0',
          500: '#2A9D96',
          600: '#22847D',
          700: '#1A6A64',
        },
        gold: {
          50: '#FFF9E6',
          100: '#FFEEB3',
          200: '#FFE380',
          300: '#FFD93D',
          400: '#F5CC2B',
          500: '#E0BA1A',
          600: '#CCA815',
        },
        amber: {
          50: '#FFF4E6',
          100: '#FFE4B3',
          200: '#FFD480',
          300: '#FFB84D',
          400: '#FFA733',
          500: '#FF961A',
          600: '#E68500',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        base: ['18px', { lineHeight: '1.7' }],
        lg: ['20px', { lineHeight: '1.7' }],
        xl: ['24px', { lineHeight: '1.6' }],
        '2xl': ['28px', { lineHeight: '1.5' }],
        '3xl': ['32px', { lineHeight: '1.4' }],
      },
      fontWeight: {
        normal: '500',
        medium: '600',
        bold: '700',
      },
      animation: {
        'pulse-gentle': 'pulse-gentle 2s ease-in-out infinite',
        'slide-up': 'slide-up 0.5s ease-out',
        'fade-in': 'fade-in 0.3s ease-out',
        'scale-in': 'scale-in 0.3s ease-out',
        'confetti': 'confetti 0.5s ease-out',
      },
      keyframes: {
        'pulse-gentle': {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.8 },
        },
        'slide-up': {
          '0%': { transform: 'translateY(100%)', opacity: 0 },
          '100%': { transform: 'translateY(0)', opacity: 1 },
        },
        'fade-in': {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        'scale-in': {
          '0%': { transform: 'scale(0.9)', opacity: 0 },
          '100%': { transform: 'scale(1)', opacity: 1 },
        },
        'confetti': {
          '0%': { transform: 'scale(0) rotate(0deg)', opacity: 1 },
          '100%': { transform: 'scale(1.5) rotate(360deg)', opacity: 0 },
        },
      },
      transitionDuration: {
        350: '350ms',
      },
    },
  },
  plugins: [],
}
