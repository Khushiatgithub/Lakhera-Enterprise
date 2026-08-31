/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#EDE7C7',
          50: '#FAF8F0',
          100: '#F5F1E1',
          200: '#EDE7C7',
          300: '#E0D6A7',
          400: '#D1C284',
          500: '#C2AE61',
        },
        'deep-red': {
          DEFAULT: '#8B0000',
          hover: '#A30000',
          light: '#AB1E1E',
          dark: '#690000',
        },
        burgundy: {
          DEFAULT: '#5B0202',
          light: '#780C0C',
          dark: '#3E0101',
          glow: 'rgba(91, 2, 2, 0.4)',
        },
        'dark-brown': {
          DEFAULT: '#200E01',
          surface: '#2A1303',
          card: '#1B0C01',
          border: '#3D1C05',
          light: '#422008',
        },
        gold: {
          DEFAULT: '#C5A059',
          light: '#E2C485',
          dark: '#9A7730',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'luxury': '0 20px 40px -15px rgba(32, 14, 1, 0.08)',
        'luxury-dark': '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
        'red-glow': '0 10px 30px -5px rgba(139, 0, 0, 0.35)',
        'gold-glow': '0 10px 30px -5px rgba(197, 160, 89, 0.3)',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.25rem',
        '3xl': '1.5rem',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
