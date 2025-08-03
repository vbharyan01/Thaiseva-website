/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        text: {
          '0%, 100%': {
            'background-size': '200% 100%',
            'background-position': 'left center',
          },
          '50%': {
            'background-position': 'right center',
          },
        },
      },
      animation: {
        'text-shine': 'text 5s ease-in-out infinite',
      },
    },
  },
  plugins: [require("daisyui")],
}
