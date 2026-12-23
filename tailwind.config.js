/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: {
          950: '#070B16',
          900: '#0B1020',
          800: '#121931',
          700: '#1B2547',
        },
        charcoal: {
          950: '#0F1117',
          900: '#151821',
          800: '#1E2230',
        },
        paper: {
          50: '#FCF9F3',
          100: '#F6F0E4',
          200: '#EBE0CC',
          300: '#D8C9AE',
        },
        bt: {
          orange: '#FF6B2C',
          amber: '#FF9A3D',
          blue: '#38BDF8',
          violet: '#8B5CF6',
          yellow: '#FACC15',
          ink: '#171923',
        },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', '"Space Grotesk"', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        panel: '0 24px 60px rgba(4, 7, 18, 0.45)',
        ink: '6px 6px 0px #0B1020',
        'ink-orange': '6px 6px 0px #FF6B2C',
      },
    },
  },
  plugins: [],
};
