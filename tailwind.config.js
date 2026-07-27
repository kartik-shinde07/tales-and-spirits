module.exports = {
  /** @type {import('tailwindcss').Config} */
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ts: {
          primary: '#3FBFBF',
          'primary-dark': '#2EA8A8',
          'primary-light': '#7AD4D4',
          'primary-pale': '#B8E8E8',
          bg: '#F5EDDA',
          'bg-secondary': '#FAF6EC',
          'bg-tertiary': '#EDE5D0',
          'text-heading': '#1A1A17',
          'text-body': '#3D3D38',
          'text-muted': '#6B6B63',
          border: '#D9D2C1',
          'border-subtle': '#E8E2D4',
          'accent-rose': '#E8A0B4',
          'accent-rose-soft': '#F0C4D0',
        },
      },
      fontFamily: {
        barlow: ['Barlow Condensed', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'smooth-flip': 'smoothFlip 1s ease-in-out forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(50px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        smoothFlip: {
          '0%': { transform: 'rotateY(0deg)' },
          '50%': { transform: 'rotateY(90deg)' },
          '100%': { transform: 'rotateY(180deg)' },
        },
      },
    },
  },
  plugins: [],
};
