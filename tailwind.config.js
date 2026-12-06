/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)', ink: 'var(--ink)', card: 'var(--card)', line: 'var(--line)',
        mute: 'var(--mute)', accent: 'var(--accent)', accentsoft: 'var(--accentsoft)', onaccent: 'var(--onaccent)',
        hl: 'var(--hl)', soft: 'var(--soft)', ok: 'var(--ok)', oksoft: 'var(--oksoft)', bad: 'var(--bad)', badsoft: 'var(--badsoft)'
      },
      fontFamily: {
        display: ['"Sofia Sans Condensed"', 'Arial Narrow', 'sans-serif'],
        sans: ['"Instrument Sans"', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};
