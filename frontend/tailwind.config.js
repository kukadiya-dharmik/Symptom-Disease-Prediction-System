/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          blue: '#0EA5E9',
          'blue-hover': '#0284C7',
          'blue-light': '#BAE6FD',
          'blue-dark': '#075985',
        },
        secondary: {
          green: '#10B981',
          'green-light': '#A7F3D0',
          'green-dark': '#059669',
        },
        accent: {
          teal: '#14B8A6',
          purple: '#8B5CF6',
          indigo: '#6366F1',
        },
        severity: {
          mild: '#10B981',
          moderate: '#F59E0B',
          severe: '#EF4444',
        },
      },
      backgroundImage: {
        'gradient-main': 'linear-gradient(135deg, #E0F2FE 0%, #D1FAE5 100%)',
        'gradient-button': 'linear-gradient(135deg, #0EA5E9 0%, #14B8A6 100%)',
        'gradient-button-hover': 'linear-gradient(135deg, #0284C7 0%, #0D9488 100%)',
        'gradient-confidence': 'linear-gradient(90deg, #10B981 0%, #14B8A6 50%, #0EA5E9 100%)',
        'gradient-confidence-low': 'linear-gradient(90deg, #EF4444 0%, #F59E0B 100%)',
        'gradient-confidence-mid': 'linear-gradient(90deg, #F59E0B 0%, #14B8A6 100%)',
        'gradient-confidence-high': 'linear-gradient(90deg, #10B981 0%, #0EA5E9 100%)',
        'gradient-card': 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.9) 100%)',
      },
      boxShadow: {
        'glow-blue': '0 0 20px rgba(14, 165, 233, 0.3)',
        'glow-green': '0 0 20px rgba(16, 185, 129, 0.3)',
        'premium': '0 20px 60px rgba(0, 0, 0, 0.12)',
        'premium-hover': '0 25px 70px rgba(0, 0, 0, 0.15)',
      },
      animation: {
        'shimmer': 'shimmer 2s ease-in-out infinite',
        'fadeInUp': 'fadeInUp 0.4s ease-out forwards',
        'fadeIn': 'fadeIn 0.3s ease-out forwards',
        'slideInLeft': 'slideInLeft 0.5s ease-out forwards',
        'slideInRight': 'slideInRight 0.5s ease-out forwards',
        'scaleIn': 'scaleIn 0.3s ease-out forwards',
        'pulse-slow': 'pulse 2s ease-in-out infinite',
        'bounce-subtle': 'bounceSubtle 0.6s ease-out',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        bounceSubtle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
