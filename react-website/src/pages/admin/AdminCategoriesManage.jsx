import { useState } from "react";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import Layout from "../../components/AdminLayout";

const colors = ["#e35025", "#10b981", "#f59e0b", "#2563eb", "#dc2626", "#ec4899", "#7c3aed"];
const empty = { name: "", slug: "", color: colors[0], show: true };

const data = [
  { id: 1, name: "อาหารตามสั่ง", slug: "food-to-order", color: colors[0], count: 14, show: true },
  { id: 2, name: "อาหารไทย", slug: "thai-food", color: colors[1], count: 7, show: true },
  { id: 3, name: "ก๋วยเตี๋ยว", slug: "noodle", color: colors[2], count: 6, show: true },
  { id: 4, name: "เครื่องดื่ม", slug: "drinks", color: colors[3], count: 6, show: true },
  { id: 5, name: "อาหารอีสาน", slug: "isan-food", color: colors[4], count: 5, show: true },
  { id: 6, name: "ของหวาน", slug: "dessert", color: colors[5], count: 3, show: true },
  { id: 7, name: "อาหารเช้า", slug: "breakfast", color: colors[6], count: 1, show: false },
];

export default function Categories() {
  const [list, setList] = useState(data);
  const [form, setForm] = useState(empty);

  const hidden = list.filter((c) => !c.show).length;
  const stats = [
    ["หมวดหมู่ทั้งหมด", list.length, `แสดงบนแอป ${list.length - hidden} หมวด`],
    ["หมวดที่มีร้านมากสุด", "อาหารตามสั่ง", "14 ร้าน"],
    ["ซ่อนจากลูกค้า", hidden, ""],
    ["ร้านที่ยังไม่จัดหมวด", "2", "ต้องกำหนดก่อนเปิดขาย"],
  ];

  function save(e) {
    e.preventDefault();
    if (form.id) {
      setList(list.map((c) => (c.id === form.id ? form : c)));
    } else {
      setList([...list, { ...form, id: Date.now(), count: 0 }]);
    }
    setForm(empty);
  }

  function remove(id) {
    if (window.confirm("ต้องการลบใช่ไหม?")) setList(list.filter((c) => c.id !== id));
  }

  // สลับลำดับกับรายการที่อยู่ด้านบน
  function moveUp(i) {
    const next = [...list];
    [next[i - 1], next[i]] = [next[i], next[i - 1]];
    setList(next);
  }

  return (
    <Layout title="จัดการหมวดหมู่ร้าน" subtitle="หมวดหมู่ที่ใช้กรองร้านค้าบนหน้าแอปของลูกค้า" stats={stats}>
      <div className="two-columns">
        <div className="box">
          <h3>หมวดหมู่ทั้งหมด</h3>
          <div className="table">
            <table>
              <thead>
                <tr><th>ลำดับ</th><th>ชื่อหมวดหมู่</th><th>จำนวนร้าน</th><th>การแสดงผล</th><th>จัดการ</th></tr>
              </thead>
              <tbody>
                {list.map((c, i) => (
                  <tr key={c.id}>
                    <td><button className="icon" disabled={i === 0} onClick={() => moveUp(i)} aria-label="เลื่อนขึ้น">▲</button></td>
                    <td>
                      <div className="shop">
                        <span className="color" style={{ background: c.color }} />
                        <div><b>{c.name}</b><br /><small className="gray">{c.slug}</small></div>
                      </div>
                    </td>
                    <td>{c.count} ร้าน</td>
                    <td className={c.show ? "green" : "gray"}>{c.show ? "แสดงอยู่" : "ซ่อนอยู่"}</td>
                    <td>
                      <button className="icon" aria-label="แก้ไข" onClick={() => setForm(c)}><FiEdit2 /></button>
                      <button className="icon red" aria-label="ลบ" onClick={() => remove(c.id)}><FiTrash2 /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <form className="box form" onSubmit={save}>
          <h3>{form.id ? "แก้ไขหมวดหมู่" : "เพิ่มหมวดหมู่ใหม่"}</h3>
          <label>ชื่อหมวดหมู่
            <input required value={form.name} placeholder="เช่น อาหารญี่ปุ่น" onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </label>
          <label>Slug (ใช้ใน URL)
            <input required value={form.slug} placeholder="japanese-food" onChange={(e) => setForm({ ...form, slug: e.target.value })} />
          </label>
          <b>สีประจำหมวด</b>
          <div className="filters">
            {colors.map((color) => (
              <button type="button" key={color} aria-label={color} style={{ background: color }}
                className={form.color === color ? "color selected" : "color"}
                onClick={() => setForm({ ...form, color })} />
            ))}
          </div>
          <label className="check">
            <input type="checkbox" checked={form.show} onChange={(e) => setForm({ ...form, show: e.target.checked })} />
            แสดงบนแอปลูกค้า
          </label>
          <div className="row">
            <button type="button" className="btn" onClick={() => setForm(empty)}>ล้างค่า</button>
            <button className="btn orange">บันทึกหมวดหมู่</button>
          </div>
        </form>
      </div>
    </Layout>
  );
}
