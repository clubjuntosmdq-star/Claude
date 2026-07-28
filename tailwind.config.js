/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Paleta oscura (primaria)
        'dark-bg': '#0a0e27',      // Azul-marino casi negro
        'dark-bg-secondary': '#141829',
        'dark-border': '#1f2340',
        'dark-text': '#e4e6eb',

        // Acentos
        'primary': '#3b82f6',       // Azul
        'success': '#10b981',       // Verde
        'warning': '#f97316',       // Naranja
        'danger': '#ef4444',        // Rojo
        'info': '#06b6d4',          // Cian
      },
      spacing: {
        'sidebar-width': '280px',
        'sidebar-width-collapsed': '80px',
      },
      boxShadow: {
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.3)',
        'card-hover': '0 10px 15px -3px rgba(0, 0, 0, 0.4)',
      },
      borderRadius: {
        'card': '12px',
      },
      fontSize: {
        'xs': ['12px', { lineHeight: '16px' }],
        'sm': ['14px', { lineHeight: '20px' }],
        'base': ['16px', { lineHeight: '24px' }],
        'lg': ['18px', { lineHeight: '28px' }],
        'xl': ['20px', { lineHeight: '28px' }],
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
};
