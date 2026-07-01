/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0A0A0C',
        panel: '#13131A',
        panel2: '#1B1B24',
        hairline: '#2A2A35',
        signal: '#E8B23D',
        amber: '#F4A21E',
        bone: '#F4F1E8',
        smoke: '#9A98A8',
      },
      fontFamily: {
        display: ['Anton', 'sans-serif'],
        body: ['Work Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'signal-gradient': 'linear-gradient(120deg, #E8B23D 0%, #F4A21E 50%, #E8B23D 100%)',
      },
      keyframes: {
        drift: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.9)', opacity: '0.7' },
          '70%': { transform: 'scale(1.6)', opacity: '0' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
      },
      animation: {
        drift: 'drift 28s linear infinite',
        pulseRing: 'pulseRing 2.2s cubic-bezier(0.4,0,0.6,1) infinite',
      },
    },
  },
  plugins: [],
}
