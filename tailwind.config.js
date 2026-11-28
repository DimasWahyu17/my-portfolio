const c = (v) => `rgb(var(--${v}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { bg: c('bg'), fg: c('fg'), muted: c('muted'), card: c('card'), line: c('line'), accent: c('accent'), accent2: c('accent2'), sec: c('c') },
      fontFamily: {
        sans: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', 'ui-monospace', 'monospace'],
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-14px)' } },
        marquee: { to: { transform: 'translateX(-50%)' } },
      },
      animation: { float: 'float 6s ease-in-out infinite', marquee: 'marquee 32s linear infinite' },
    },
  },
};
