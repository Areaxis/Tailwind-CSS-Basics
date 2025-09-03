/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,js}",
  ],
  theme: {
    extend: {
      spacing : {
        13: '3.25rem'
      },
      screens : {
        xsm: '500px'
      },
  },
  plugins: [],
  }
}