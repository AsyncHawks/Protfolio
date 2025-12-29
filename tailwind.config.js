export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg1: '#000000',
        bg2: '#0a0a0a',
        primary: '#38a3ff',      // site primary (buttons)
        primary_2: '#60b8ff',
        whatsapp: '#25D366',
        linkedin: '#0077B5',
        github: '#6e6e6e',
        email: '#ff3b30'
      },
      borderRadius: {
        'xl-2': '1rem',
      },
    },
  },
  plugins: [],
}