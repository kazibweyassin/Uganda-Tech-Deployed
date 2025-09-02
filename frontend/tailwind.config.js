/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'uganda-green': '#006600',
        'uganda-yellow': '#ffcc00',
        'uganda-black': '#000000',
      }
    },
  },
  plugins: [],
  corePlugins: {
    preflight: true,
  },
}
