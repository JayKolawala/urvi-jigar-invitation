/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Indian Heritage Palette Tokens
        ih: {
          maroon: '#702632',
          velvet: '#4F1721',
          red: '#A83D3D',
          gold: '#D5A642',
          'gold-bright': '#E8BF63',
          'gold-deep': '#8F6419',
          ivory: '#F9EED8',
          'ivory-card': '#FFFAF0',
          'ivory-alt': '#F1DFB9',
          green: '#3D684A',
          terracotta: '#C77752',
          ink: '#2A1414',
          'ink-muted': '#5D3A35',
          'on-maroon': '#FFF8E9',
          'on-gold': '#2A1414',
        },
        // Warm Ivory & Card Surfaces (mapped for compatibility)
        pearl: {
          DEFAULT: '#F9EED8',     // Ivory canvas
          light: '#FFFAF0',       // Ivory card surface
          dark: '#4F1721',        // Velvet maroon contrast surface
          muted: '#F1DFB9',       // Ivory alt pill & inset surface
        },
        // Burnished Gold Accents & Foil
        gold: {
          DEFAULT: '#D5A642',     // Primary burnished gold
          light: '#E8BF63',       // Luminous gold highlight
          lighter: '#FFF8E9',     // Soft ivory-gold glow
          dark: '#702632',        // Maroon contrast accent on light surfaces
          deep: '#8F6419',        // Deep antique gold readable on ivory
        },
        // Festive Terracotta & Crimson Rose
        rose: {
          DEFAULT: '#C77752',     // Terracotta
          light: '#F1DFB9',       // Warm ivory alt glow
          dark: '#A83D3D',        // Festive red
        },
        'dusty-pink': {
          DEFAULT: '#C77752',
          light: '#F9EED8',
        },
        // Heritage Leaf Green
        sage: {
          DEFAULT: '#3D684A',
          light: '#528562',
          muted: '#E8EFE6',
        },
        'deep-olive': {
          DEFAULT: '#702632',
          dark: '#4F1721',
          light: '#A83D3D',
        },
        // High-Contrast Deep Ink Typography
        charcoal: {
          DEFAULT: '#2A1414',     // Primary ink
          light: '#472824',       // Body ink
          muted: '#5D3A35',       // Muted ink
        },
      },
      fontFamily: {
        editorial: ['"Bodoni Moda"', 'serif'],
        cormorant: ['"Cormorant Garamond"', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        sans: ['"DM Sans"', 'sans-serif'],
      },
      boxShadow: {
        'luxury': '0 18px 40px -14px rgba(79, 23, 33, 0.16), 0 0 0 1px rgba(112, 38, 50, 0.14)',
        'luxury-hover': '0 24px 50px -12px rgba(79, 23, 33, 0.24), 0 0 0 1px rgba(213, 166, 66, 0.72)',
        'envelope': '0 25px 60px -15px rgba(79, 23, 33, 0.35), 0 0 0 1px rgba(213, 166, 66, 0.55)',
        'card': '0 10px 28px -6px rgba(79, 23, 33, 0.12)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(2deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseSlow: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.03)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-delayed': 'float 7s ease-in-out 2s infinite',
        shimmer: 'shimmer 4s linear infinite',
        'pulse-slow': 'pulseSlow 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
