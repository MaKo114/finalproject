import { useState } from "react";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import Layout from "../../components/AdminLayout";
import img1 from "../../assets/images/shop1.png";
import img2 from "../../assets/images/shop2.png";
import img3 from "../../assets/images/shop3.png";
import img4 from "../../assets/images/shop4.png";
import img5 from "../../assets/images/shop5.png";
import img6 from "../../assets/images/shop6.png";

const data = [
  { id: 1, img: img1, name: "ร้านข้าวมันไก่ เอ้กอี๋เอ้กเอ้ก", owner: "สมชาย ใจดี", type: "อาหารตามสั่ง", court: "A", menu: 12, score: "4.8", status: "เปิดให้บริการ" },
  { id: 2, img: img2, name: "ร้านป้าตื่น อาหารตามสั่ง", owner: "ปรีชา มั่นคง", type: "อาหารตามสั่ง", court: "A", menu: 24, score: "4.6", status: "เปิดให้บริการ" },
  { id: 3, img: img3, name: "ร้านน้ำ by พี่เอ", owner: "อรุณ เบิกฟ้า", type: "เครื่องดื่ม", court: "B", menu: 18, score: "4.8", status: "เปิดให้บริการ" },
  { id: 4, img: img4, name: "ครัวคุณแม่", owner: "นภา ศรีสวัสดิ์", type: "อาหารไทย", court: "B", menu: 15, score: "4.9", status: "เปิดให้บริการ" },
  { id: 5, img: img5, name: "ร้านส้มตำแซ่บ", owner: "ธนกร รักงาน", type: "อาหารอีสาน", court: "A", menu: 9, score: "-", status: "รออนุมัติ" },
  { id: 6, img: img6, name: "ร้านก๋วยเตี๋ยวเรือ", owner: "กิตติ รุ่งเรือง", type: "ก๋วยเตี๋ยว", court: "C", menu: 7, score: "4.3", status: "ปิดชั่วคราว" },
];

const stats = [
  ["ร้านค้าทั้งหมด", "42", "ใน 3 โรงอาหาร"],
  ["เปิดให้บริการ", "38", "90.5% ของร้านทั้งหมด"],
  ["รออนุมัติ", "3", "ยื่นคำขอใหม่สัปดาห์นี้"],
  ["ปิดชั่วคราว", "1", "ร้านก๋วยเตี๋ยวเรือ"],
];

const colors = { "เปิดให้บริการ": "green", "รออนุมัติ": "orange-text", "ปิดชั่วคราว": "red" };

export default function Restaurants() {
  const [shops, setShops] = useState(data);
  const [status, setStatus] = useState("ทั้งหมด");
  const [search, setSearch] = useState("");

  const list = shops.filter(
    (s) => (status === "ทั้งหมด" || s.status === status) && (s.name + s.owner).includes(search)
  );

  function remove(id) {
    if (window.confirm("ต้องการลบใช่ไหม?")) setShops(shops.filter((s) => s.id !== id));
  }

  return (
    <Layout title="จัดการร้านค้า" subtitle="เพิ่ม แก้ไข และอนุมัติร้านค้าในโรงอาหาร" button="เพิ่มร้านค้า" stats={stats}>
      <div className="box">
        <div className="row">
          <div className="filters">
            {["ทั้งหมด", "เปิดให้บริการ", "รออนุมัติ", "ปิดชั่วคราว"].map((s) => (
              <button key={s} className={status === s ? "active" : ""} onClick={() => setStatus(s)}>{s}</button>
            ))}
          </div>
          <input className="search" placeholder="ค้นหาชื่อร้านหรือเจ้าของ" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>

        <div className="table">
          <table>
            <thead>
              <tr><th>ร้านค้า</th><th>หมวดหมู่</th><th>โรงอาหาร</th><th>เมนู</th><th>คะแนน</th><th>สถานะ</th><th>จัดการ</th></tr>
            </thead>
            <tbody>
              {list.map((s) => (
                <tr key={s.id}>
                  <td>
                    <div className="shop">
                      <img src={s.img} alt="" />
                      <div><b>{s.name}</b><br /><small className="gray">เจ้าของ: {s.owner}</small></div>
                    </div>
                  </td>
                  <td>{s.type}</td>
                  <td>โรงอาหาร {s.court}</td>
                  <td>{s.menu} เมนู</td>
                  <td>★ {s.score}</td>
                  <td className={colors[s.status]}>{s.status}</td>
                  <td>
                    <button className="icon" aria-label="แก้ไข"><FiEdit2 /></button>
                    <button className="icon red" aria-label="ลบ" onClick={() => remove(s.id)}><FiTrash2 /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
