/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-black': '#0A0A0A',
        'soft-white': '#F5F5F5',
        'muted-grey': '#9A9A9A',
        'gold-accent': '#C9A24D',
      },
      fontFamily: {
        'playfair': ['"Playfair Display"', 'serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slowZoom: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.05)' },
        },
        goldGlow: {
          '0%, 100%': { boxShadow: '0 0 10px rgba(201, 162, 77, 0.3)' },
          '50%': { boxShadow: '0 0 20px rgba(201, 162, 77, 0.6)' },
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'slow-zoom': 'slowZoom 10s ease-in-out infinite alternate',
        'gold-glow': 'goldGlow 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
