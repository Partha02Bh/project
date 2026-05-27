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
          purple: '#8B5CF6',
          pink: '#EC4899',
          blue: '#3B82F6',
          gold: '#F59E0B',
          rose: '#F43F5E',
          violet: '#7C3AED',
          fuchsia: '#D946EF',
          indigo: '#6366F1',
        }
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Inter', 'sans-serif'],
        accent: ['Dancing Script', 'cursive'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'float-fast': 'float 4s ease-in-out infinite',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite',
        'bounce-slow': 'bounce 3s infinite',
        'gradient-shift': 'gradientShift 8s ease infinite',
        'sparkle': 'sparkle 1.5s ease-in-out infinite',
        'typing': 'typing 3.5s steps(40, end), blink-caret 0.75s step-end infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'particle': 'particle 4s ease-in-out infinite',
        'candle-flicker': 'candleFlicker 0.5s ease-in-out infinite alternate',
        'balloon-rise': 'balloonRise 8s ease-in-out infinite',
        'firework': 'firework 1s ease-out forwards',
        'wish-float': 'wishFloat 20s linear infinite',
        'vinyl-spin': 'spin 3s linear infinite',
        'vinyl-slow': 'spin 6s linear infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'scale-in': 'scaleIn 0.5s ease-out forwards',
        'waveform': 'waveform 1.2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '33%': { transform: 'translateY(-20px) rotate(3deg)' },
          '66%': { transform: 'translateY(-10px) rotate(-3deg)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(139,92,246,0.5), 0 0 40px rgba(236,72,153,0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(139,92,246,0.8), 0 0 80px rgba(236,72,153,0.6)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        sparkle: {
          '0%, 100%': { opacity: 0, transform: 'scale(0) rotate(0deg)' },
          '50%': { opacity: 1, transform: 'scale(1) rotate(180deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        particle: {
          '0%': { transform: 'translateY(100vh) rotate(0deg)', opacity: 1 },
          '100%': { transform: 'translateY(-100px) rotate(720deg)', opacity: 0 },
        },
        candleFlicker: {
          '0%': { transform: 'scaleX(1) scaleY(1)', opacity: 1 },
          '100%': { transform: 'scaleX(0.85) scaleY(1.1)', opacity: 0.8 },
        },
        balloonRise: {
          '0%': { transform: 'translateY(0) translateX(0) rotate(-5deg)' },
          '25%': { transform: 'translateY(-25vh) translateX(10px) rotate(5deg)' },
          '50%': { transform: 'translateY(-50vh) translateX(-10px) rotate(-5deg)' },
          '75%': { transform: 'translateY(-75vh) translateX(15px) rotate(5deg)' },
          '100%': { transform: 'translateY(-110vh) translateX(0) rotate(-5deg)', opacity: 0 },
        },
        firework: {
          '0%': { transform: 'scale(0)', opacity: 1 },
          '100%': { transform: 'scale(1)', opacity: 0 },
        },
        wishFloat: {
          '0%': { transform: 'translateX(100vw) translateY(0)' },
          '100%': { transform: 'translateX(-100vw) translateY(-50px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: 0.6 },
          '50%': { opacity: 1 },
        },
        slideUp: {
          '0%': { transform: 'translateY(50px)', opacity: 0 },
          '100%': { transform: 'translateY(0)', opacity: 1 },
        },
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.8)', opacity: 0 },
          '100%': { transform: 'scale(1)', opacity: 1 },
        },
        waveform: {
          '0%, 100%': { transform: 'scaleY(1)' },
          '50%': { transform: 'scaleY(2)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      backgroundSize: {
        '300%': '300%',
      },
    },
  },
  plugins: [],
}
