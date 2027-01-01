const menus = [
  {
    id: 1, name: "ข้าวมันไก่ต้ม", category: "ข้าวมันไก่", price: 45, available: true,
    description: "ข้าวหอมมะลิหุงด้วยน้ำซุปไก่ เสิร์ฟพร้อมไก่ต้มเนื้อนุ่ม น้ำจิ้มเต้าเจี้ยวสูตรเด็ด และน้ำซุปร้อน ๆ",
    options: [
      { id: 101, name: "ไก่ต้ม", price: 0, available: true },
      { id: 102, name: "พิเศษ (เพิ่มไก่)", price: 10, available: true },
    ],
  },
  {
    id: 2, name: "ข้าวมันไก่ทอด", category: "ข้าวมันไก่", price: 50, available: true,
    options: [
      { id: 201, name: "ไก่ทอด", price: 10, available: true },
      { id: 202, name: "ไก่ย่าง", price: 10, available: true },
      { id: 203, name: "พิเศษ (เพิ่มไก่)", price: 10, available: true },
      { id: 204, name: "ไข่ดาว", price: 10, available: false },
    ],
  },
  {
    id: 3, name: "ข้าวมันไก่ผสม", category: "ข้าวมันไก่", price: 55, available: true,
    options: [
      { id: 301, name: "พิเศษ (เพิ่มไก่)", price: 10, available: true },
    ],
  },
  { id: 4, name: "ข้าวหมกไก่ทอด", category: "เมนูข้าว", price: 60, available: true, options: [] },
  {
    id: 5, name: "ข้าวกะเพราไข่ดาว", category: "เมนูข้าว", price: 50, available: true,
    options: [
      { id: 501, name: "ไม่เผ็ด", price: 0, available: true },
      { id: 502, name: "เผ็ดมาก", price: 0, available: true },
    ],
  },
  { id: 6, name: "ไข่ดาว", category: "ของทานเล่น", price: 10, available: true, options: [] },
  { id: 7, name: "ซุปไก่", category: "ของทานเล่น", price: 15, available: false, options: [] },
  {
    id: 8, name: "ชานมไข่มุก", category: "เครื่องดื่ม", price: 35, available: true,
    options: [
      { id: 801, name: "หวานน้อย", price: 0, available: false },
      { id: 802, name: "ไข่มุกเพิ่ม", price: 10, available: false },
      { id: 803, name: "หวานปกติ", price: 0, available: true },
    ],
  },
  { id: 9, name: "น้ำเปล่า", category: "เครื่องดื่ม", price: 10, available: true, options: [] },
];

export default menus;
