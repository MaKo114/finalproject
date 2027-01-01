/** @type {import('tailwindcss').Config} */
module.exports = {
  // ให้ Tailwind สร้าง class เฉพาะที่ใช้ในหน้าฝั่งร้าน (Staff/Owner) และ component ของเรา
  content: [
    "./src/pages/shop/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
  ],
  // ปิด preflight (ตัวล้างสไตล์เริ่มต้นของ browser) เพื่อไม่ให้กระทบหน้า Admin ของทีม
  // ตัวล้างสไตล์ของเราอยู่ใน src/styles/tailwind.css ใช้เฉพาะในกล่อง .shop
  corePlugins: {
    preflight: false,
  },
  theme: {
    extend: {
      // สีหลักของโปรเจกต์ ใช้เป็น bg-accent, text-navy ฯลฯ
      colors: {
        accent: "#e35025",
        "accent-dark": "#c9431b",
        navy: "#111a2e",
        page: "#e9e9e9",
      },
      fontFamily: {
        sans: ["Inter", "Noto Sans Thai", "sans-serif"],
      },
    },
  },
  plugins: [],
};
