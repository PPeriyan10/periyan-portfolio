/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#040712',
        navy: '#070b18',
        surface: '#0d1326',
        electric: '#38bdf8',
        cobalt: '#3b82f6',
        violetGlow: '#8b5cf6',
        goldAccent: '#f59e0b',
        goldLight: '#fde68a',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        glass: '0 8px 32px rgba(2, 6, 23, 0.55)',
        electric: '0 0 24px rgba(56, 189, 248, 0.22)',
        gold: '0 0 28px rgba(245, 158, 11, 0.35)',
      },
      backgroundImage: {
        'neural-grid':
          'linear-gradient(to right, rgba(56, 189, 248, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.06) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
