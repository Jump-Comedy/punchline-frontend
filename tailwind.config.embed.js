/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "../punchline-backend/src/templates/**/*.{hbs}",
  ],
  prefix: 'jc-',
  theme: {
    extend: {
      colors:{
        okdopebg: "#FBD515",
        okdopebtn: "#008986",
        okdopebg2: "#FF7F7F",
        snowedin: '#132B4A'
      }
    },
  },
  plugins: [
    // ...
    require('@tailwindcss/forms'),
    require('@tailwindcss/aspect-ratio'),
    require('@tailwindcss/typography'),
    require("daisyui"),
  ],
  daisyui: {
    styled: true,
    themes: true,
    base: true,
    utils: true,
    logs: true,
    rtl: false,
    prefix: "",
    darkTheme: "light",
  },

}
