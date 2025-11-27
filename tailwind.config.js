// Tailwind CSS configuration with dark theme tokens
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Dark theme color palette
        dark: {
          bg: '#0a0e27',
          surface: '#151b3d',
          surfaceLight: '#1e2749',
          border: '#2d3561',
          text: '#e4e7f1',
          textMuted: '#9ca3c5',
        },
        // Neon accent colors for jars
        neon: {
          teal: '#00ffff',
          cyan: '#00d9ff',
          orange: '#ff9500',
          purple: '#b794f6',
          green: '#00ff88',
          blue: '#4d94ff',
        },
        // Jar-specific colors
        jar: {
          operating: '#00d9ff',
          growth: '#00ff88',
          emergency: '#ff9500',
          exposure: '#b794f6',
          profit: '#ffd700',
        }
      },
      boxShadow: {
        'glow-cyan': '0 0 20px rgba(0, 217, 255, 0.5)',
        'glow-teal': '0 0 20px rgba(0, 255, 255, 0.5)',
        'glow-orange': '0 0 20px rgba(255, 149, 0, 0.5)',
        'glow-purple': '0 0 20px rgba(183, 148, 246, 0.5)',
        'glow-green': '0 0 20px rgba(0, 255, 136, 0.5)',
        'glow-gold': '0 0 20px rgba(255, 215, 0, 0.5)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
    },
  },
  plugins: [],
}
