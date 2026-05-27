/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        discord: {
          bg: '#36393f',
          dark: '#2f3136',
          darker: '#202225',
          light: '#40444b',
          text: '#dcddde',
          muted: '#72767d',
          green: '#3ba55c',
          red: '#ed4245',
          blurple: '#5865F2',
          gray: '#4f545c',
        }
      },
      fontFamily: {
        sans: ['gg sans', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
