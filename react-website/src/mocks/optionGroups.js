const optionGroups = [
  {
    id: 1, name: "ท็อปปิ้งเพิ่ม", type: "multi", min: 0, max: 5, required: false,
    options: [
      { id: 11, name: "ไข่ดาว", price: 10, isDefault: false, available: true },
      { id: 12, name: "ไก่เพิ่ม", price: 20, isDefault: false, available: true },
      { id: 13, name: "ข้าวเพิ่ม", price: 10, isDefault: false, available: true },
      { id: 14, name: "ไม่ใส่ผัก", price: 0, isDefault: true, available: true },
      { id: 15, name: "ลดข้าว (ครึ่งจาน)", price: -5, isDefault: false, available: false },
    ],
  },
  {
    id: 2, name: "ระดับความเผ็ด", type: "single", min: 1, max: 1, required: true,
    options: [
      { id: 21, name: "ไม่เผ็ด", price: 0, isDefault: true, available: true },
      { id: 22, name: "เผ็ดน้อย", price: 0, isDefault: false, available: true },
      { id: 23, name: "เผ็ดกลาง", price: 0, isDefault: false, available: true },
      { id: 24, name: "เผ็ดมาก", price: 0, isDefault: false, available: true },
    ],
  },
  {
    id: 3, name: "ขนาด", type: "single", min: 1, max: 1, required: true,
    options: [
      { id: 31, name: "ธรรมดา", price: 0, isDefault: true, available: true },
      { id: 32, name: "พิเศษ", price: 10, isDefault: false, available: true },
      { id: 33, name: "จัมโบ้", price: 20, isDefault: false, available: true },
    ],
  },
  {
    id: 4, name: "ระดับน้ำตาล", type: "single", min: 1, max: 1, required: false,
    options: [
      { id: 41, name: "หวานปกติ", price: 0, isDefault: true, available: true },
      { id: 42, name: "หวานน้อย", price: 0, isDefault: false, available: true },
      { id: 43, name: "ไม่หวาน", price: 0, isDefault: false, available: true },
      { id: 44, name: "หวานมาก", price: 0, isDefault: false, available: true },
    ],
  },
];

export default optionGroups;
