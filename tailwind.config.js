/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#FFFFFF',
        primary: '#064469',
        secondary: '#5790AB',
        accent: '#9CCDDB',
        textPrimary: '#1E293B',
        textSecondary: '#64748B', // A slightly lighter gray for secondary text
        surface: '#F8FAFC', // A very light gray for cards/sections if needed to contrast pure white
        // Dark Theme Colors
        darkBg: '#09152b',
        waveDark: '#0e2343',
        waveMedium: '#183b63',
        waveLight: '#265b92',
        neonCyan: '#00d4ff',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Inter', 'sans-serif'], // Using Inter for both for a clean SaaS look, or you can keep Outfit
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      keyframes: {
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0) translateX(0)' },
          '50%': { transform: 'translateY(-20px) translateX(10px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      },
      animation: {
        shimmer: 'shimmer 1.5s infinite',
        float: 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 3s infinite',
        marquee: 'marquee 30s linear infinite',
      }
    },
  },
  plugins: [],
}
