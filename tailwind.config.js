/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 珊瑚橙主色色板 (50-900)
        coral: {
          50:  '#FFF5F5',
          100: '#FFE3E3',
          200: '#FFC9C9',
          300: '#FFA8A8',
          400: '#FF8787',
          500: '#FF6B6B',  // 品牌主色
          600: '#FA5252',
          700: '#F03E3E',
          800: '#E03131',
          900: '#C92A2A',
        },
        // 柔和粉辅助色
        pink: {
          50:  '#FFF0F6',
          100: '#FFDEEB',
          200: '#FFB6C1',  // 品牌辅助色
          300: '#FC8FAC',
          400: '#F56991',
          500: '#E64980',
          600: '#D6336C',
          700: '#C2255C',
          800: '#A61E4D',
          900: '#862E9C',
        },
        // 天空蓝
        sky: {
          50:  '#F0F9FF',
          100: '#E0F2FE',
          200: '#BAE6FD',
          300: '#87CEEB',  // 品牌天空蓝
          400: '#38BDF8',
          500: '#0EA5E9',
          600: '#0284C7',
          700: '#0369A1',
          800: '#075985',
          900: '#0C4A6E',
        },
        // 阳光黄
        sun: {
          50:  '#FFFEF5',
          100: '#FFF9DB',
          200: '#FFF3BF',
          300: '#FFD93D',  // 品牌阳光黄
          400: '#FCC419',
          500: '#FAB005',
          600: '#F59F00',
          700: '#F08C00',
          800: '#E67700',
          900: '#D9480F',
        },
        // 草地绿
        grass: {
          50:  '#F3FDF9',
          100: '#E0FAF0',
          200: '#95E1D3',  // 品牌草地绿
          300: '#5CDBB3',
          400: '#38C99A',
          500: '#12B886',
          600: '#0CA678',
          700: '#099268',
          800: '#087F5B',
          900: '#066645',
        },
        // 语义化颜色
        warm: '#FFF8F0',         // 米白背景
        text: '#2D3436',         // 深灰文字
        'text-light': '#636E72', // 浅灰文字
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'celebrate': 'celebrate 0.6s ease-out',
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        celebrate: {
          '0%': { transform: 'scale(0)', opacity: '0' },
          '50%': { transform: 'scale(1.2)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      boxShadow: {
        'soft': '0 2px 15px rgba(0, 0, 0, 0.08)',
        'card': '0 4px 20px rgba(0, 0, 0, 0.1)',
        'glow': '0 0 20px rgba(255, 107, 107, 0.4)',
      },
      borderRadius: {
        'card': '16px',
        'large': '24px',
      },
      // 响应式内容宽度
      maxWidth: {
        'content': '960px',
        'content-wide': '1200px',
        'gallery-img': '300px',
        'detail-img': '800px',
        'preview-img': '600px',
      },
    },
  },
  plugins: [],
}
