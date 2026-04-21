/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: '#0a0a0f',
        surface: 'rgba(255,255,255,0.05)',
        stroke: 'rgba(255,255,255,0.1)',
        cyan: '#06b6d4',
        blue: '#3b82f6',
        violet: '#8b5cf6',
        primary: {
          DEFAULT: '#6366F1',
          dark: '#4F46E5',
          light: '#818CF8',
          tint: '#A5B4FC',
        },
        secondary: {
          DEFAULT: '#7C3AED',
          light: '#8B5CF6',
          tint: '#C4B5FD',
        },
        accent: {
          DEFAULT: '#EC4899',
          tint: '#F9A8D4',
          surface: '#FDF2F8',
        },
        page: {
          DEFAULT: '#F8F7FF',
          accent: '#F0EDFF',
          hero: '#EEF2FF',
        },
        text: {
          heading: '#0F0F1A',
          body: '#374151',
          muted: '#6B7280',
        },
        border: {
          DEFAULT: '#E5E7EB',
          accent: '#DDD6FE',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px rgba(59, 130, 246, 0.18)',
        cyan: '0 0 35px rgba(6, 182, 212, 0.22)',
        card: '0 18px 40px rgba(0, 0, 0, 0.25)',
      },
      backgroundImage: {
        'hero-radial':
          'radial-gradient(circle at top left, rgba(6, 182, 212, 0.16), transparent 32%), radial-gradient(circle at 85% 15%, rgba(139, 92, 246, 0.16), transparent 28%), radial-gradient(circle at 50% 85%, rgba(59, 130, 246, 0.14), transparent 35%)',
        'accent-gradient': 'linear-gradient(90deg, #06b6d4 0%, #3b82f6 55%, #8b5cf6 100%)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        pulseSoft: 'pulseSoft 8s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '0.9', transform: 'scale(1.08)' },
        },
      },
    },
  },
  plugins: [],
};
