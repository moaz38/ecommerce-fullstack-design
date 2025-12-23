/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    // --- YAHAN CHANGING KARNI HAI ---
    extend: {
      container: {
        center: true, // Website ko beech mein rakhega
        padding: '1rem', // Side se thodi jagah chodega
        screens: {
          '2xl': '1440px', // Yahan wo Width likhein jo aapko chahiye (Standard: 1440px)
          // Agar apko aur chora chahiye to 1600px bhi likh sakte hain
        },
      },
      colors: {
        primary: '#0D6EFD', 
        base: '#F7FAFC',
        dark: '#1C1C1C',
        grayText: '#8B96A5',
        border: '#DEE2E7'
      }
    },
  },
  plugins: [],
}