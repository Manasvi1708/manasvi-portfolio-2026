const c = (n) => `rgb(var(--${n}) / <alpha-value>)`
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { bg: c('bg'), fg: c('fg'), muted: c('muted'), surface: c('surface'), wine: c('wine'), gold: c('gold'), chrome: c('chrome') },
    fontFamily: { display: ['"Space Grotesk"', 'sans-serif'], sans: ['Inter', 'sans-serif'], serif: ['"Cormorant Garamond"', 'serif'] },
  } },
}
