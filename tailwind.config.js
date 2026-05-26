/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#050508',
        ink: '#0a0a0f',
        surface: '#12121a',
        muted: '#6b6b7b',
        cream: '#f5f0e8',
        gold: '#c9a962',
        'gold-light': '#e8d5a3',
        accent: '#8b7cf6',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'hero-glow':
          'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(201, 169, 98, 0.15), transparent)',
        'btn-gradient':
          'linear-gradient(135deg, #e8d5a3 0%, #c9a962 50%, #a68b4b 100%)',
      },
      boxShadow: {
        glow: '0 0 60px -12px rgba(201, 169, 98, 0.35)',
        glass: '0 8px 32px rgba(0, 0, 0, 0.4)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 35s linear infinite',
      },
    },
  },
  plugins: [],
}
