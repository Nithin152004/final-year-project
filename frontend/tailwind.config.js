/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#166534"
        },
        accent: {
          DEFAULT: "#facc15"
        }
      }
    }
  },
  plugins: []
};


