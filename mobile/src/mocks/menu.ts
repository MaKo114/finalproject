export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  recommended?: boolean;
  isAvailable?: boolean;
};


export const menu: MenuItem[] = [
  {
    id: "m1",
    name: "ข้าวมันไก่ต้ม",
    description:
      "ข้าวมันหอมนุ่ม เสิร์ฟพร้อมไก่ต้มเนื้อฉ่ำ น้ำจิ้มเต้าเจี้ยวสูตรเด็ด และน้ำซุปร้อนๆ",
    price: 50,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtsH1dzimdiXeCSe8bsT3xNz1ZiyBrCFdc3IIEIFy2Fg&s=10",
    category: "ข้าวมันไก่ต้ม",
    recommended: true,
    isAvailable: true,
  },
  {
    id: "m2",
    name: "ข้าวหมกไก่ทอด",
    description: "ข้าวมันหอมนุ่ม ท็อปด้วยไก่ทอดกรอบนอกนุ่มใน พร้อมน้ำจิ้มรสเด็ด",
    price: 50,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtsH1dzimdiXeCSe8bsT3xNz1ZiyBrCFdc3IIEIFy2Fg&s=10",
    category: "ข้าวหมกไก่ทอด",
    recommended: true,
    isAvailable: true,
  },
  {
    id: "m3",
    name: "ข้าวมันไก่ทอด",
    description: "ไก่ทอดกรอบชิ้นโต ราดซอสหวานเผ็ดกำลังดี",
    price: 55,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtsH1dzimdiXeCSe8bsT3xNz1ZiyBrCFdc3IIEIFy2Fg&s=10",
    category: "ข้าวมันไก่ทอด",
    isAvailable: true,
  },
  {
    id: "m4",
    name: "ข้าวหมกไก่",
    description: "เครื่องเทศหอมละมุน เสิร์ฟพร้อมหอมเจียวและอาจาด",
    price: 55,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtsH1dzimdiXeCSe8bsT3xNz1ZiyBrCFdc3IIEIFy2Fg&s=10",
    category: "ข้าวหมกไก่",
    isAvailable: true,
  },
];


export default menu;