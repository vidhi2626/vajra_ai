/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          white: '#FFFFFF',
          offwhite: '#F8F9FA',
          charcoal: '#202124',
          grey: '#6B7280',
          'grey-light': '#9CA3AF',
          'grey-subtle': '#F3F4F6',
          emerald: '#16865B',
          'emerald-hover': '#13724d',
          'emerald-light': '#E8F5F0',
          'emerald-soft': '#F0F9F5',
          border: '#E5E7EB',
          'border-light': '#F1F3F5',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Oxygen',
          'Ubuntu',
          'Cantarell',
          'sans-serif',
        ],
      },
      boxShadow: {
        'subtle': '0 1px 3px 0 rgba(0, 0, 0, 0.04), 0 1px 2px 0 rgba(0, 0, 0, 0.02)',
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.03), 0 2px 4px -1px rgba(0, 0, 0, 0.02)',
        'card-hover': '0 12px 24px -4px rgba(0, 0, 0, 0.06), 0 4px 8px -2px rgba(0, 0, 0, 0.03)',
        'card-emboss': '0 20px 35px -5px rgba(0, 0, 0, 0.08), 0 10px 15px -5px rgba(0, 0, 0, 0.03)',
        'card-emboss-popular': '0 25px 45px -8px rgba(22, 134, 91, 0.22), 0 12px 20px -6px rgba(0, 0, 0, 0.05)',
        'popular-base': '0 8px 25px -4px rgba(22, 134, 91, 0.14), 0 3px 6px -2px rgba(0, 0, 0, 0.03)',
        'elevated': '0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 10px 10px -5px rgba(0, 0, 0, 0.02)',
        'emerald': '0 10px 25px -3px rgba(22, 134, 91, 0.18)',
        'mockup': '0 25px 50px -12px rgba(0, 0, 0, 0.12)',
        'btn-primary': 'inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 2px 4px rgba(22, 134, 91, 0.16), 0 1px 2px rgba(0, 0, 0, 0.06)',
        'btn-primary-hover': 'inset 0 1px 0 rgba(255, 255, 255, 0.25), 0 6px 20px rgba(22, 134, 91, 0.28), 0 2px 4px rgba(0, 0, 0, 0.08)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
        'fade-in': 'fadeIn 0.3s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.85' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
