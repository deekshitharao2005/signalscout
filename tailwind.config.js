/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#F6F5F1',
        surface: '#FFFFFF',
        border: '#E3E1DA',
        ink: {
          DEFAULT: '#1C2333',
          soft: '#5B6472',
          faint: '#8A8F9A',
        },
        navy: {
          900: '#11172A',
          800: '#1A2236',
          700: '#222B42',
          600: '#2D3852',
        },
        accent: {
          DEFAULT: '#2D5FE0',
          dark: '#2348B3',
          soft: '#E7EDFC',
        },
        success: {
          DEFAULT: '#2F9E63',
          soft: '#E4F4EC',
          dark: '#1E7A4C',
        },
        warning: {
          DEFAULT: '#C2740B',
          soft: '#FBF0DE',
          dark: '#9C5B07',
        },
        danger: {
          DEFAULT: '#C0392B',
          soft: '#FAE7E4',
          dark: '#9C2E22',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      borderRadius: {
        sm: '4px',
        DEFAULT: '6px',
        md: '8px',
        lg: '10px',
      },
      boxShadow: {
        card: '0 1px 2px 0 rgba(28, 35, 51, 0.04), 0 1px 1px 0 rgba(28,35,51,0.03)',
        panel: '-4px 0 24px rgba(17, 23, 42, 0.10)',
      },
    },
  },
  plugins: [],
}
