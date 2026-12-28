import { useState } from "react";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import Layout from "../../components/AdminLayout";
import Modal from "../../components/Modal";

// mock up ข้อมูล 
const data = [
  { id: 1, name: "นาย อ.", email: "xxx@kmitl.ac.th", role: "ลูกค้า", date: "12 ก.ย. 2568" },
  { id: 2, name: "นาง ส.", email: "xxx@kmitl.ac.th", role: "เจ้าของร้าน", date: "5 ม.ค. 2567" },
  { id: 3, name: "นาง ว.", email: "xxx@kmitl.ac.th", role: "พนักงาน", date: "18 มี.ค. 2567" },
  { id: 4, name: "นาย ป.", email: "xxx@kmitl.ac.th", role: "ลูกค้า", date: "2 ส.ค. 2568" },
  { id: 5, name: "admin", email: "admin@kmitl.ac.th", role: "ผู้ดูแลระบบ", date: "1 ม.ค. 2567" },
];

const stats = [
  ["ผู้ใช้ทั้งหมด", "1,248", "+36 ในเดือนนี้"],
  ["ลูกค้า", "1,180", "94.6% ของทั้งหมด"],
  ["เจ้าของร้าน / พนักงาน", "66", "42 ร้าน · 24 พนักงาน"],
  ["ถูกระงับการใช้งาน", "3", "รอตรวจสอบ 1 บัญชี"],
];

export default function Users() {
  const [users, setUsers] = useState(data);
  const [role, setRole] = useState("ทั้งหมด");
  const [search, setSearch] = useState("");

  const list = users.filter(
    (u) => (role === "ทั้งหมด" || u.role === role) && (u.name + u.email).includes(search)
  );

  function remove(id) {
    if (window.confirm("ต้องการลบใช่ไหม?")) setUsers(users.filter((u) => u.id !== id));
  }

  const [open, setOpen] = useState(false);


  /// ON CLICK Submit Function
  function addUser(e) {
      e.preventDefault();
      const form = new FormData(e.target);
      const date = new Date().toLocaleDateString("th-TH", { day: "numeric", month: "short", year: "numeric" });
      setUsers([...users, { id: Date.now(), ...Object.fromEntries(form), date }]);
      setOpen(false);
      console.log(data);
      console.log("add User");
  }

  return (
    <Layout title="จัดการบัญชีผู้ใช้งาน" subtitle="ดูแลบัญชีทุก role ในระบบ" button="เพิ่มบัญชีผู้ใช้" stats={stats} onAdd={() => setOpen(true)}>
      <div className="box">
        <div className="row">
          <div className="filters">
            {["ทั้งหมด", "ลูกค้า", "เจ้าของร้าน", "พนักงาน", "ผู้ดูแลระบบ"].map((r) => (
              <button key={r} className={role === r ? "active" : ""} onClick={() => setRole(r)}>{r}</button>
            ))}
          </div>
          <input className="search" placeholder="ค้นหาชื่อหรืออีเมล" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>

        <div className="table">
          <table>
            <thead>
              <tr><th>ผู้ใช้งาน</th><th>Role</th><th>เบอร์โทร</th><th>วันที่สมัคร</th><th>สถานะ</th><th>จัดการ</th></tr>
            </thead>
            <tbody>
              {list.map((u) => (
                <tr key={u.id}>
                  <td><b>{u.name}</b><br /><small className="gray">{u.email}</small></td>
                  <td><span className="badge">{u.role}</span></td>
                  <td>XXX-XXX-XXXX</td>
                  <td>{u.date}</td>
                  <td className="green">ใช้งานปกติ</td>
                  <td>
                    <button className="icon" aria-label="แก้ไข"><FiEdit2 /></button>
                    <button className="icon red" aria-label="ลบ" onClick={() => remove(u.id)}><FiTrash2 /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {open && (
        <Modal title="เพิ่มบัญชีผู้ใช้" onClose={() => setOpen(false)}>
          <form className="form" onSubmit={addUser}>
            <label>ชื่อ<input name="name" required /></label>
            <label>อีเมล<input name="email" type="email" required /></label>
            <label>รหัสผ่าน<input name="password" type="password" required /></label>
            <label>เบอร์โทร<input name="phonenumber" type="tel" required /></label>
            <label>Role
              <select name="role">
                <option>ลูกค้า</option>
                <option>เจ้าของร้าน</option>
                <option>พนักงาน</option>
                <option>ผู้ดูแลระบบ</option>
              </select>
            </label>
            <div className="row">
              <button type="button" className="btn" onClick={() => setOpen(false)}>ยกเลิก</button>
              <button className="btn orange">บันทึก</button>
            </div>
          </form>
        </Modal>
      )}
    </Layout>
  );
}
