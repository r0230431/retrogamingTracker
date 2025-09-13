// tailwind.config.js
const {nextui} = require('@nextui-org/react')

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    // ...
    // make sure it's pointing to the ROOT node_module
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
    './node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {},
  },
  darkMode: 'class',
  plugins: [
    nextui({
      themes: {
        'dark-theme': {
          extend: 'dark', // <- inherit default values from dark theme
          colors: {
            background: '#27272A',
            foreground: '#ffffff',
            primary: {
              DEFAULT: '#FF71D7',
            },
            secondary: {
              DEFAULT: '#06B7DB',
            },
            tertiary: {
              DEFAULT: '#FFB8EB',
            },
            focus: '#06B7DB',
          },
        },
      },
    }),
  ],
}
