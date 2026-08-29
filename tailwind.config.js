/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#132A38',
        canvas: '#F6F8F4',
        cobalt: '#255FF4',
        mint: '#C8F3DF',
        line: '#DFE6E2',
      },
      boxShadow: {
        soft: '0 20px 60px rgba(19, 42, 56, 0.10)',
        card: '0 12px 35px rgba(19, 42, 56, 0.08)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
