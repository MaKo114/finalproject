const orders = [
  {
    id: "A-042",
    customer: "คุณอนุวัฒน์ ส.",
    time: "12:32",
    waitMinutes: 13,
    status: "new",
    items: [
      { name: "ข้าวมันไก่ต้ม", qty: 1 },
      { name: "ข้าวหมกไก่ทอด", qty: 1, note: "ไม่ใส่ผัก" },
    ],
  },
  {
    id: "A-043",
    customer: "คุณปวีณา ก.",
    time: "12:35",
    waitMinutes: 10,
    status: "cooking",
    items: [
      { name: "ข้าวมันไก่ทอด", qty: 1 },
      { name: "ไข่ดาว", qty: 1 },
    ],
  },
  {
    id: "A-044",
    customer: "คุณศุภชัย ม.",
    time: "12:37",
    waitMinutes: 8,
    status: "cooking",
    items: [{ name: "ข้าวมันไก่ผสม", qty: 2, note: "แยกน้ำจิ้ม" }],
  },
  {
    id: "A-045",
    customer: "คุณพิมพ์ชนก ว.",
    time: "12:39",
    waitMinutes: 6,
    status: "cooking",
    items: [
      { name: "ข้าวกะเพราไข่ดาว", qty: 1, note: "เผ็ดน้อย" },
      { name: "ชานมไข่มุก", qty: 1 },
    ],
  },
  {
    id: "A-046",
    customer: "คุณกฤษดา น.",
    time: "12:40",
    waitMinutes: 5,
    status: "new",
    items: [{ name: "ข้าวมันไก่ต้ม", qty: 3 }],
  },
  {
    id: "A-047",
    customer: "คุณจิราพร ท.",
    time: "12:42",
    waitMinutes: 3,
    status: "new",
    items: [
      { name: "ข้าวมันไก่ทอด", qty: 1 },
      { name: "น้ำเปล่า", qty: 1 },
    ],
  },
];

export default orders;
