module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#0b0b0d',
          accent: '#9ca3af', // neutral accent
          accent2: '#6b7280'
        },
        neutral: {
          900: '#0b0b0d',
          800: '#111115',
          700: '#1f2933',
          600: '#374151',
          500: '#6b7280',
          400: '#9ca3af',
          300: '#d1d5db',
          200: '#e5e7eb',
          100: '#f3f4f6'
        }
        ,
        cream: {
          DEFAULT: '#f5f1e6',
          100: '#fffaf5',
          200: '#fdf6ec'
        }
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        space: ['"Space Grotesk"', 'sans-serif']
      }
    }
  },
  plugins: [],
}
