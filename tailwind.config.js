/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.html"],
  theme: {
    extend: {
      fontFamily: {
        ubuntuRegular: ['UbuntuRegular', 'sans-serif'],
        ubuntuMedium: ['UbuntuMedium', 'sans-serif'],
        ubuntuBold: ['UbuntuBold', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
