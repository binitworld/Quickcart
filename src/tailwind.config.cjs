module.exports = {
    purge: ['./index.html', './src/**/*.{js,jsx}'],
    darkMode: false,
    theme: {
      extend: {
        colors: {
          'neon-green': '#39FF14',
          'neon-pink': '#FF10F0',
          'neon-blue': '#00FFFF',
          'neon-gold': '#FFD700',
        },
      },
    },
    variants: {
      extend: {
        backgroundColor: ['hover', 'active'],
        transform: ['hover', 'focus'],
        scale: ['hover', 'active'],
        textColor: ['hover', 'active'],
        borderColor: ['hover', 'focus'],
      },
    },
    plugins: [],
  };