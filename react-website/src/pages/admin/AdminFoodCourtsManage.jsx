import { Link } from "react-router-dom";
import Layout from "../../components/AdminLayout";
import imgA from "../../assets/images/court-a.jpg";
import imgB from "../../assets/images/court-b.jpg";
import imgC from "../../assets/images/court-c.jpg";


const courts = [
  { name: "โรงอาหาร A", place: "อาคารเรียนรวม ชั้น 1", img: imgA, open: true, time: "08:00 - 18:00 น.", count: 18, seats: 280, zone: "A1 - A18",
    shops: ["ร้านข้าวมันไก่ เอ้กอี๋เอ้กเอ้ก", "ร้านป้าตื่น อาหารตามสั่ง", "ร้านส้มตำแซ่บ"] },
  { name: "โรงอาหาร B", place: "คณะวิศวกรรมศาสตร์ ชั้น G", img: imgB, open: true, time: "07:30 - 17:00 น.", count: 15, seats: 220, zone: "B1 - B15",
    shops: ["ร้านน้ำ by พี่เอ", "ครัวคุณแม่", "ร้านอาหารเจ"] },
  { name: "โรงอาหาร C", place: "หอพักนักศึกษา ชั้น 1", img: imgC, open: false, time: "06:30 - 20:00 น.", count: 9, seats: 120, zone: "C1 - C9",
    shops: ["ร้านก๋วยเตี๋ยวเรือ", "ร้านกาแฟเช้า", "ร้านข้าวต้มรอบดึก"] },
];

const stats = [
  ["โรงอาหารทั้งหมด", "3", "ในพื้นที่สถาบัน"],
  ["ร้านค้ารวมทุกแห่ง", "42", "เฉลี่ย 14 ร้านต่อแห่ง"],
  ["ที่นั่งรวม", "620", "รองรับช่วงพีคเที่ยง"],
  ["ปิดปรับปรุง", "1", "โรงอาหาร C ถึง 30 ก.ย."],
];

export default function FoodCourts() {
  return (
    <Layout title="จัดการโรงอาหาร" subtitle="ข้อมูลโรงอาหารทุกแห่งในสถาบัน" button="เพิ่มโรงอาหาร" stats={stats}>
      <div className="cards">
        {courts.map((c) => (
          <div className="box card" key={c.name}>
            <img src={c.img} alt={c.name} />
            <div className="row">
              <div><h3>{c.name}</h3><small className="gray">{c.place}</small></div>
              <span className={c.open ? "badge green" : "badge red"}>{c.open ? "เปิดให้บริการ" : "ปิดปรับปรุง"}</span>
            </div>
            <hr />
            <p className="row"><span className="gray">เวลาเปิด - ปิด</span><b>{c.time}</b></p>
            <p className="row"><span className="gray">จำนวนร้านค้า</span><b>{c.count} ร้าน</b></p>
            <p className="row"><span className="gray">ที่นั่งรองรับ</span><b>{c.seats} ที่นั่ง</b></p>
            <p className="row"><span className="gray">โซนร้านค้า</span><b>{c.zone}</b></p>
            <hr />
            <b>ร้านค้าในโรงอาหาร</b>
            <ul className="gray">
              {c.shops.map((s) => <li key={s}>{s}</li>)}
            </ul>
            <div className="row">
              <Link className="btn" to="/restaurants">ดูร้านค้า</Link>
              <button className="btn orange">แก้ไขข้อมูล</button>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
}
