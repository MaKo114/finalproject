const ownerDashboard = {
  date: "อังคาร 18 ก.ย. 2568",

  waiting: { count: 5 },
  cooking: { count: 3 },
  done: { count: 115 },
  avgWait: { minutes: 7 },
  sales: { total: 6360 },

  salesByHour: [
    { hour: "09:00", amount: 320 },
    { hour: "10:00", amount: 540 },
    { hour: "11:00", amount: 980 },
    { hour: "12:00", amount: 1860 },
    { hour: "13:00", amount: 1240 },
    { hour: "14:00", amount: 620 },
    { hour: "15:00", amount: 460 },
    { hour: "16:00", amount: 340 },
  ],

  topMenus: [
    { name: "ข้าวมันไก่ต้ม", qty: 72, unit: "จาน", amount: 3720 },
    { name: "ข้าวหมกไก่ทอด", qty: 48, unit: "จาน", amount: 2640 },
    { name: "ข้าวมันไก่ทอด", qty: 31, unit: "จาน", amount: 1705 },
    { name: "ชานมไข่มุก", qty: 24, unit: "แก้ว", amount: 840 },
    { name: "น้ำซุปเพิ่ม", qty: 18, unit: "ถ้วย", amount: 90 },
  ],
};

export default ownerDashboard;
