/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './index.html'],
  theme: {
    extend: {
      colors: {
        security: {
          DEFAULT: '#1a2332', // deep blue
          accent: '#00c48c', // green accent
          surface: '#23293a', // card background
          border: '#2d3748', // border
          error: '#e53e3e',
          success: '#00c48c',
          info: '#3182ce',
        },
      },
      fontFamily: {
        security: ['Inter', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        security: '0 4px 24px 0 rgba(26,35,50,0.12)',
      },
      backgroundImage: {
        'security-gradient': 'linear-gradient(135deg, #1a2332 0%, #23293a 100%)',
      },
    },
  },
  plugins: [],
};
