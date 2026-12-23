import type { Config } from 'tailwindcss'
const config: Config = { content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'], theme: { extend: { colors: { forest: '#10382B', deep: '#08251C', ivory: '#FAF8F2', brass: '#C5A46D', ink: '#172820' }, fontFamily: { serif: ['var(--font-serif)'], sans: ['var(--font-sans)'] } } }, plugins: [] }
export default config
