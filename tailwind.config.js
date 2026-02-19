/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#0D0D0D',
        card: '#151515',
        accent: '#1E1E1E',
        primary: '#F5B400',
        text: '#FFFFFF',
        textSecondary: '#A0A0A0'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        glow: '0 0 40px rgba(245,180,0,0.25)'
      }
    }
  },
  plugins: []
};



