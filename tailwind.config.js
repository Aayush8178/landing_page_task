export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#1D4ED8',
          deep: '#4338CA',
          soft: '#0EA5E9'
        }
      },
      boxShadow: {
        soft: '0 24px 80px rgba(15, 23, 42, 0.08)'
      },
      backgroundImage: {
        'hero-radial': "radial-gradient(circle at 10% 10%, rgba(67,56,202,0.18), transparent 30%), radial-gradient(circle at 90% 30%, rgba(14,165,233,0.12), transparent 24%), linear-gradient(180deg,#EEF2FF 0%, #F8F5FF 60%)"
      }
    }
  },
  plugins: []
};
