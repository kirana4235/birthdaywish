/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#090909',
        charcoal: '#171717',
        champagne: '#D6B879',
        'champagne-light': '#E8D3A2',
        'champagne-dim': '#9A814E',
        ivory: '#F4EFE6',
        muted: '#A8A29E',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        gold: '0 0 40px rgba(214, 184, 121, 0.14)',
        'gold-lg': '0 10px 60px rgba(214, 184, 121, 0.22)',
      },
      backgroundImage: {
        'gold-radial':
          'radial-gradient(circle at center, rgba(214, 184, 121, 0.14) 0%, rgba(214, 184, 121, 0.04) 40%, transparent 72%)',
      },
    },
  },
  plugins: [],
};
