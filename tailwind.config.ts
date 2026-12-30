import type { Config } from 'tailwindcss'
import plugin from 'tailwindcss/plugin'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        darkSkyBlue: '#0f3654',
        // Public site tokens. See DESIGN_SYSTEM.md.
        ink: {
          950: '#0E1013',
          900: '#14171B',
          800: '#1C2025',
          700: '#292E35',
          600: '#3B424B',
          500: '#5A626D',
          400: '#868E99',
          300: '#B3B9C1',
        },
        paper: { DEFAULT: '#F3F1EC', bright: '#FCFBF9', deep: '#E8E5DD' },
        volt: { DEFAULT: '#1B55FF', deep: '#0E3BC4', light: '#8FB0FF' },
        fg: 'var(--fg)',
        muted: 'var(--muted)',
        line: 'var(--line)',
        surface: 'var(--surface)',
        accent: 'var(--accent)',
        // Premium brand colors matching the sky/blue gradient theme
        brand: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9', // Primary accent
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
          950: '#082f49',
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
         
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [
    // Container queries, used by the responsive demonstration.
    plugin(({ addUtilities, addVariant }) => {
      addUtilities({ '.\\@container': { 'container-type': 'inline-size' } })
      const sizes = { lg: '32rem', xl: '36rem', '2xl': '42rem', '5xl': '64rem' }
      Object.entries(sizes).forEach(([name, width]) =>
        addVariant(`@${name}`, `@container (min-width: ${width})`),
      )
    }),
  ],
}
export default config