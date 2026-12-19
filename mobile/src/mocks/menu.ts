export type MenuOptionChoice = {
  id: string;
  label: string;
  priceDelta: number; // บาท
};

export type MenuOptionGroup = {
  id: string;
  name: string;
  required: boolean;
  maxSelect: number;
  choices: MenuOptionChoice[];
};

export type MenuItem = {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number; // บาท
  image: string;
  category: "recommended" | "main" | "drink" | "dessert";
  isAvailable: boolean;
  optionGroups?: MenuOptionGroup[];
};

const commonDrinkOptions: MenuOptionGroup[] = [
  {
    id: "sweetness",
    name: "ระดับความหวาน",
    required: true,
    maxSelect: 1,
    choices: [
      { id: "sweet-0", label: "ไม่หวาน", priceDelta: 0 },
      { id: "sweet-50", label: "หวานน้อย", priceDelta: 0 },
      { id: "sweet-100", label: "หวานปกติ", priceDelta: 0 },
    ],
  },
];

export const menuItems: MenuItem[] = [
  // 1: ข้าวมันไก่บ้าน
  {
    id: "m-101",
    restaurantId: "1",
    name: "ข้าวมันไก่ต้มพิเศษ",
    description: "ไก่บ้านเนื้อเด้ง ข้าวมันหุงหอม เสิร์ฟพร้อมน้ำจิ้มเต้าเจี้ยว",
    price: 75,
    image: "https://picsum.photos/id/1060/200/200",
    category: "recommended",
    isAvailable: true,
    optionGroups: [
      {
        id: "part-1",
        name: "ส่วนเนื้อไก่",
        required: true,
        maxSelect: 1,
        choices: [
          { id: "mixed", label: "ผสม", priceDelta: 0 },
          { id: "thigh", label: "สะโพก", priceDelta: 10 },
          { id: "breast", label: "อก", priceDelta: 0 },
        ],
      },
    ],
  },
  {
    id: "m-102",
    restaurantId: "1",
    name: "ข้าวมันไก่ทอดกรอบ",
    description: "หนังกรอบไม่อมน้ำมัน กินคู่ซอสพริกสูตรทางร้าน",
    price: 70,
    image: "https://picsum.photos/id/1080/200/200",
    category: "main",
    isAvailable: true,
  },

  // 2: พี่ชายคนกลาง
  {
    id: "m-201",
    restaurantId: "2",
    name: "กะเพราหมูสับไข่ดาว",
    description: "ผัดไฟแรงถึงเครื่อง ราดข้าวหอมมะลิ",
    price: 65,
    image: "https://picsum.photos/id/292/200/200",
    category: "recommended",
    isAvailable: true,
    optionGroups: [
      {
        id: "spicy-2",
        name: "ระดับความเผ็ด",
        required: true,
        maxSelect: 1,
        choices: [
          { id: "mild", label: "เผ็ดน้อย", priceDelta: 0 },
          { id: "med", label: "เผ็ดกลาง", priceDelta: 0 },
          { id: "hot", label: "เผ็ดมาก", priceDelta: 0 },
        ],
      },
      {
        id: "addon-2",
        name: "เพิ่มท็อปปิ้ง",
        required: false,
        maxSelect: 2,
        choices: [
          { id: "fried-egg", label: "ไข่ดาวกรอบ", priceDelta: 10 },
          { id: "crispy-pork", label: "หมูกรอบเพิ่ม", priceDelta: 25 },
        ],
      },
    ],
  },
  {
    id: "m-202",
    restaurantId: "2",
    name: "ข้าวผัดต้มยำกุ้ง",
    description: "หอมสมุนไพร เปรี้ยวเผ็ดกลมกล่อม",
    price: 85,
    image: "https://picsum.photos/id/488/200/200",
    category: "main",
    isAvailable: true,
  },

  // 3: โคโดโมะพิซซ่า
  {
    id: "m-301",
    restaurantId: "3",
    name: "มาร์เกริตาแป้งบางกรอบ",
    description: "ซอสมะเขือเทศโฮมเมด ชีสมอซซาเรลลา และใบโหระพาอิตาเลียน",
    price: 229,
    image: "https://picsum.photos/id/292/200/200",
    category: "recommended",
    isAvailable: true,
  },
  {
    id: "m-302",
    restaurantId: "3",
    name: "สปาเกตตีคาโบนารา",
    description: "ซอสครีมชีสเข้มข้น เบคอนรมควัน พริกไทยดำ",
    price: 189,
    image: "https://picsum.photos/id/312/200/200",
    category: "main",
    isAvailable: true,
  },

  // 4: ก๋วยเตี๋ยวเรือท่าสยาม
  {
    id: "m-401",
    restaurantId: "4",
    name: "เส้นเล็กน้ำตกหมูตุ๋น",
    description: "ซุปข้นหอมเครื่องเทศ หมูนุ่มละลาย",
    price: 60,
    image: "https://picsum.photos/id/488/200/200",
    category: "recommended",
    isAvailable: true,
  },

  // 5: บ้านหมูกรอบ 1998
  {
    id: "m-501",
    restaurantId: "5",
    name: "ข้าวหมูกรอบคั่วพริกเกลือ",
    description: "หนังฟูกรอบ ผัดกระเทียมพริกไทยหอม ๆ",
    price: 95,
    image: "https://picsum.photos/id/312/200/200",
    category: "recommended",
    isAvailable: true,
  },

  // 6: ราเมงลุงเคน
  {
    id: "m-601",
    restaurantId: "6",
    name: "ทงคตสึราเมงไข่ยางมะตูม",
    description: "ซุปกระดูกหมูเคี่ยว 12 ชั่วโมง หมูชาชูเบิร์นไฟ",
    price: 195,
    image: "https://picsum.photos/id/429/200/200",
    category: "recommended",
    isAvailable: true,
  },

  // 7: ส้มตำป้าแจ๋ว
  {
    id: "m-701",
    restaurantId: "7",
    name: "ตำหลวงพระบางปลาร้านัว",
    description: "เส้นมะละกอกรอบ กะปิหอม ปลาร้าต้มสุก",
    price: 70,
    image: "https://picsum.photos/id/493/200/200",
    category: "recommended",
    isAvailable: true,
  },

  // 8: ข้าวหน้าเป็ดย่างฮ่องกง
  {
    id: "m-801",
    restaurantId: "8",
    name: "ข้าวหน้าเป็ดย่าง + หมูแดง",
    description: "เป็ดหนังกรอบ เนื้อนุ่ม ราดซอสสูตรพิเศษ",
    price: 110,
    image: "https://picsum.photos/id/674/200/200",
    category: "recommended",
    isAvailable: true,
  },

  // 9: ซูชิบาร์ซากุระ
  {
    id: "m-901",
    restaurantId: "9",
    name: "ข้าวหน้าแซลมอนเบิร์นไฟ",
    description: "แซลมอนแล่หนา ราดซอสเมนไทโกะ",
    price: 240,
    image: "https://picsum.photos/id/755/200/200",
    category: "recommended",
    isAvailable: true,
  },

  // 10: ผัดไทยเตาถ่านยายน้อย
  {
    id: "m-1001",
    restaurantId: "10",
    name: "ผัดไทยกุ้งสดห่อไข่",
    description: "เส้นเหนียวนุ่ม กุ้งตัวโต ซอสมะขามเปียก",
    price: 90,
    image: "https://picsum.photos/id/835/200/200",
    category: "recommended",
    isAvailable: true,
  },

  // 11: ข้าวกะเพราไฟลุก
  {
    id: "m-1101",
    restaurantId: "11",
    name: "กะเพราเนื้อสับพริกแห้ง",
    description: "เนื้อบดผัดแห้งหอมกะเพราแท้",
    price: 105,
    image: "https://picsum.photos/id/999/200/200",
    category: "recommended",
    isAvailable: true,
  },

  // 12: บะหมี่เกี๊ยวกุ้งจักรพรรดิ
  {
    id: "m-1201",
    restaurantId: "12",
    name: "บะหมี่ไข่เกี๊ยวกุ้งหมูแดง",
    description: "เส้นบะหมี่ลวกพอดี เกี๊ยวกุ้งเต็มคำ",
    price: 85,
    image: "https://picsum.photos/id/102/200/200",
    category: "recommended",
    isAvailable: true,
  },

  // 13: ชาบูหม้อเดี่ยวซันเดย์
  {
    id: "m-1301",
    restaurantId: "13",
    name: "เซ็ตหมูสไลซ์ + น้ำซุปคู่",
    description: "เลือกน้ำซุปได้ 2 แบบ เสิร์ฟพร้อมผักสดและวุ้นเส้น",
    price: 169,
    image: "https://picsum.photos/id/225/200/200",
    category: "recommended",
    isAvailable: true,
  },

  // 14: ข้าวแกงปักษ์ใต้เมืองคอน
  {
    id: "m-1401",
    restaurantId: "14",
    name: "ข้าวราดแกงไตปลา + หมูหวาน",
    description: "เครื่องแกงใต้เข้มข้น กินแกล้มผักสด",
    price: 65,
    image: "https://picsum.photos/id/326/200/200",
    category: "recommended",
    isAvailable: true,
  },

  // 15: ปังเย็น & เครื่องดื่มนมสด
  {
    id: "m-1501",
    restaurantId: "15",
    name: "ปังเย็นชาไทยภูเขาไฟ",
    description: "เกล็ดน้ำแข็งนุ่ม ราดซอสชาไทยและวิปครีม",
    price: 89,
    image: "https://picsum.photos/id/431/200/200",
    category: "dessert",
    isAvailable: true,
    optionGroups: commonDrinkOptions,
  },
  {
    id: "m-1502",
    restaurantId: "15",
    name: "นมสดคาราเมลเย็น",
    description: "นมสดพาสเจอร์ไรส์หอมคาราเมล",
    price: 55,
    image: "https://picsum.photos/id/431/200/200",
    category: "drink",
    isAvailable: true,
    optionGroups: commonDrinkOptions,
  },
];

export const getMenuByRestaurantId = (restaurantId: string) =>
  menuItems.filter((item) => item.restaurantId === restaurantId);