/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        espresso: '#2A1B18',
        cocoa: '#5B3B34',
        'cocoa-light': '#7A5048',
        champagne: '#E6D7CE',
        'champagne-dim': '#B8A99F',
        gold: '#C5A997',
        'gold-bright': '#D4BBA8',
        'gold-dim': '#8A7468',
        border: '#3D2820',
        'panel': '#221411',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        display: ['"Playfair Display"', 'serif'],
        sans: ['"Manrope"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
