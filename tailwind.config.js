module.exports = {
  darkMode: "class", // 👈 Enable class-based dark mode
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}", // 👈 Tell Tailwind where to scan for class names
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
