import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-atkinson)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
      colors: {
        brand: {
          navy: '#0B1829',
          blue: '#1B6CA8',
          amber: '#F59E0B',
        },
        tier: {
          required: '#EF4444',
          recommended: '#3B82F6',
          advanced: '#8B5CF6',
          gateway: '#10B981',
        },
      },
    },
  },
  plugins: [],
}

export default config
