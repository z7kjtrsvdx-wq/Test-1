/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Wolfa Design System — Desert Noir
        obsidian: {
          950: '#05080a',
          900: '#080d10',
          800: '#0e1519',
          700: '#141e24',
          600: '#1c2a32',
          500: '#263744',
        },
        gold: {
          50:  '#fdf9ec',
          100: '#f9f0cc',
          200: '#f2dc8a',
          300: '#e8c14d',
          400: '#d4a017',   // primary gold
          500: '#b8881a',
          600: '#946c15',
        },
        pearl: {
          50:  '#fafafa',
          100: '#f4f3f0',
          200: '#e8e6e0',
          300: '#cdc9be',
          400: '#a8a294',
        },
        jade: {
          400: '#2ecc8a',
          500: '#1aab6d',   // Emirati green
          600: '#138a54',
          700: '#0e6b40',
          800: '#0a4f2e',
          900: '#062d1a',
        },
        crimson: {
          400: '#f05c5c',
          500: '#e03a3a',
        },
      },
      fontFamily: {
        display: ['Cairo', 'sans-serif'],
        body: ['Tajawal', 'sans-serif'],
        latin: ['Inter', 'sans-serif'],
      },
      fontSize: {
        'hero':    ['clamp(2rem,5vw,4rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'section': ['clamp(1.25rem,2.5vw,1.75rem)', { lineHeight: '1.2' }],
        'card':    ['clamp(0.8rem,1.5vw,1rem)', { lineHeight: '1.4' }],
      },
      backgroundImage: {
        'gold-radial': 'radial-gradient(ellipse at top, #d4a017 0%, transparent 60%)',
        'obsidian-gradient': 'linear-gradient(180deg, #05080a 0%, #0e1519 100%)',
        'card-shimmer': 'linear-gradient(105deg, transparent 40%, rgba(212,160,23,0.08) 50%, transparent 60%)',
        'mashrabiya': "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d4a017' fill-opacity='0.04'%3E%3Cpath d='M30 0l30 30-30 30L0 30z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
      },
      boxShadow: {
        'card': '0 4px 24px rgba(0,0,0,0.4), 0 1px 4px rgba(0,0,0,0.3)',
        'card-hover': '0 16px 48px rgba(0,0,0,0.6), 0 4px 16px rgba(212,160,23,0.15)',
        'gold-glow': '0 0 40px rgba(212,160,23,0.3)',
        'inner-top': 'inset 0 2px 0 rgba(255,255,255,0.04)',
      },
      animation: {
        'shimmer': 'shimmer 2.5s infinite',
        'fade-up': 'fadeUp 0.6s ease both',
        'fade-in': 'fadeIn 0.4s ease both',
        'slide-right': 'slideRight 0.5s ease both',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
        'ticker': 'ticker 20s linear infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(212,160,23,0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(212,160,23,0.6)' },
        },
        ticker: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
    },
  },
  plugins: [],
};
