/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-dark': 'oklch(var(--bg-dark) / <alpha-value>)',
        'bg-sidebar': 'oklch(var(--bg-sidebar) / <alpha-value>)',
        'accent': 'oklch(var(--accent) / <alpha-value>)',
        'text-primary': 'oklch(var(--text-primary) / <alpha-value>)',
        'text-secondary': 'oklch(var(--text-secondary) / <alpha-value>)',
        'border-custom': 'oklch(var(--border-custom) / <alpha-value>)',
        'card-bg': 'oklch(var(--card-bg) / <alpha-value>)',
      }
    },
  },
  plugins: [],
}
