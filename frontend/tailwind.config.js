/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{svelte,js,ts}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B2545',
          light: '#16324f',
          900: '#081a33'
        },
        teal: {
          DEFAULT: '#13A89E',
          dark: '#0f8a82',
          light: '#2ec9bd'
        },
        slate2: '#5B6B7F'
      },
      fontFamily: {
        sans: ['Inter Variable', 'Inter', 'system-ui', 'Arial', 'sans-serif']
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      },
      animation: {
        'fade-up': 'fade-up 0.3s ease-out both'
      }
    }
  },
  plugins: []
}
