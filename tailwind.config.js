/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'dashboard-bg': '#0f1729',
        'dashboard-surface': '#111c32',
        'dashboard-surface-light': '#1a2642',
        'dashboard-accent': '#16a34a',
        'dashboard-accent-soft': '#22c55e',
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft-card': '0 24px 40px -24px rgba(15, 23, 42, 0.6)',
      },
    },
  },
  plugins: [],
}

