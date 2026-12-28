import { useState } from "react";
import { useNavigate } from "react-router-dom";
import './style.css'; // นำเข้าไฟล์ CSS

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    // TODO: ตรวจสอบอีเมลและรหัสผ่านกับ API ก่อนเข้าระบบ
    navigate("/users");
  }

  return (
    <div className="login">
      <div className="login-left">
        <div className="logo">K</div>
        <h1>KMITL Food Court</h1>
        <h3>ระบบผู้ดูแลแพลตฟอร์ม</h3>
        <p>จัดการบัญชีผู้ใช้ ร้านค้า หมวดหมู่ร้าน และข้อมูลโรงอาหารทั้งหมดในระบบจากที่เดียว</p>
        <ul>
          <li>ดูแลบัญชีทุก role ในระบบ</li>
          <li>เพิ่มและตรวจสอบร้านค้าใหม่</li>
          <li>จัดการหมวดหมู่และโรงอาหาร</li>
        </ul>
      </div>

      <form className="login-form" onSubmit={handleSubmit}>
        <h1>เข้าสู่ระบบผู้ดูแล</h1>
        <p className="gray">ใช้บัญชีผู้ดูแลระบบที่ได้รับอนุมัติเท่านั้น</p>

        <label>อีเมล
          <input type="email" placeholder="admin@kmitl.ac.th" required />
        </label>
        <label>รหัสผ่าน
          <input type={showPassword ? "text" : "password"} required />
        </label>
        <label className="check">
          <input type="checkbox" onChange={(e) => setShowPassword(e.target.checked)} /> แสดงรหัสผ่าน
        </label>
        <div className="row">
          <label className="check"><input type="checkbox" /> จดจำการเข้าสู่ระบบ</label>
          <a href="#forgot">ลืมรหัสผ่าน?</a>
        </div>

        <button className="btn orange">เข้าสู่ระบบ</button>
        <small className="gray">หากเข้าใช้งานไม่ได้ กรุณาติดต่อฝ่ายเทคโนโลยีสารสนเทศของสถาบัน</small>
      </form>
    </div>
  );
}
