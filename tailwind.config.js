/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"DM Serif Display"', 'serif'],
        manrope: ['"Manrope"', 'sans-serif'],
        inter: ['"Inter"', 'sans-serif'],
      },
      colors: {
        ink: '#1c516a',
        skysoft: '#f2fdff',
        skyring: '#d1e6f5',
        skyaccent: '#a1d8f5',
      },
      boxShadow: {
        frame: '0 20px 40px rgba(12, 74, 110, 0.15)',
        card: '0 10px 30px rgba(12, 74, 110, 0.12)',
      },
      backgroundImage: {
        'panel-gradient': 'radial-gradient(150% 120% at 10% 10%, rgba(225, 239, 249, 0.9), rgba(160, 216, 245, 0.9)), radial-gradient(180% 120% at 90% 10%, rgba(183, 226, 246, 0.9), rgba(201, 229, 245, 0.75)), linear-gradient(145deg, #d8e8f7 0%, #c6e5f8 35%, #b6e2f8 65%, #9dd6f1 100%)',
        'inner-gradient': 'linear-gradient(145deg, rgba(255,255,255,0.9) 0%, rgba(242,253,255,0.9) 60%, rgba(224,246,252,0.85) 100%)',
        'option-active': 'linear-gradient(135deg, rgba(160, 216, 245, 0.35), rgba(185, 225, 246, 0.45))',
      },
    },
  },
  plugins: [],
}

