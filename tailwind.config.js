/** Keep in sync with the inline tailwind.config in src/index.html. Colours read CSS variables so light/dark themes switch. */
const v = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;
module.exports = {
  content: ['./src/index.html'],
  theme: {
    extend: {
      colors: {
        paper: v('paper'),
        surface: { DEFAULT: v('surface'), 2: v('surface-2') },
        sunk: v('sunk'),
        ink: v('ink'),
        muted: v('muted'),
        line: v('line'),
        green: { DEFAULT: v('green'), dark: v('green-d'), tint: v('tint') },
        led: '#2BE07A',
        night: { DEFAULT: v('night'), 2: v('night-2'), 3: v('night-3') },
        rx: v('rx')
      },
      fontFamily: {
        sans: ['Figtree', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['Anek Latin', 'Figtree', 'system-ui', 'sans-serif']
      }
    }
  }
};
