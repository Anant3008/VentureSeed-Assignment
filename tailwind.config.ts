import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/**/*.{vue,js,ts}',
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.{vue,js,ts}',
    './pages/**/*.{vue,js,ts}',
    './plugins/**/*.{js,ts}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#42389E',
        'primary-dark': '#3a2f87',
        'primary-light': '#5a4fa3',
        accent: '#F9A71E',
        'accent-hover': '#e89615',
      },
      fontFamily: {
        sans: [
          '"DM Sans"',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'Oxygen',
          'Ubuntu',
          'Cantarell',
          'sans-serif',
        ],
      },
      spacing: {
        '120px': '120px',
        '133px': '133px',
      },
      height: {
        '133px': '133px',
      },
    },
  },
  plugins: [],
} satisfies Config
