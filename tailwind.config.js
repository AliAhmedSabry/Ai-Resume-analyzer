/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {},
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
      extend: {
        colors: {
          primary: "#6366f1",
          darkbg: "#0f172a",
          cardbg: "#1e293b",
        },
      },
    }
  },
  plugins: [],
};
