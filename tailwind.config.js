/** Keep in sync with the inline tailwind.config in src/index.html */
module.exports = {
  content: ['./src/index.html'],
  theme: {
    extend: {
      colors: {
        paper: '#F4F6F1',
        ink: '#142219',
        muted: '#5B6A60',
        line: '#DCE2D9',
        green: { DEFAULT: '#0A7A45', dark: '#075E35', tint: '#E9F5EE' },
        led: '#2BE07A',
        night: { DEFAULT: '#0E1D15', 2: '#16291F', 3: '#1F3829' },
        rx: '#2A3BB7'
      },
      fontFamily: {
        sans: ['Figtree', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['Anek Latin', 'Figtree', 'system-ui', 'sans-serif']
      }
    }
  }
};
