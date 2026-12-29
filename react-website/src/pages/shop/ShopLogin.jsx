import { useState } from "react";
import { useNavigate } from "react-router-dom";
import shopUsers from "../../mocks/shopUsers";
// ใช้ CSS ชุดเดียวกับหน้า Admin เพื่อให้หน้าตาเป็น template เดียวกัน
import "../admin/AdminLogin.css";

const FEATURES = [
  "ดูคิวออเดอร์และส่งมอบอาหาร",
  "เปิด/ปิดเมนูที่หมด",
  "ดูยอดขายและจัดการร้าน (เจ้าของร้าน)",
];

function EyeIcon({ off }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
      {off && <path d="M4 4l16 16" />}
    </svg>
  );
}

export default function ShopLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    // หาบัญชีที่อีเมลและรหัสผ่านตรงกัน (ยังไม่ต่อหลังบ้าน)
    const found = shopUsers.find(
      (u) => u.email === email && u.password === password
    );

    if (!found) {
      setError("อีเมลหรือรหัสผ่านไม่ถูกต้อง");
      return;
    }

    // Staff → ไปหน้าคิวครัว
    if (found.role === "Staff") {
      navigate("/shop/kitchen");
      return;
    }

    // TODO: Owner → ภาพรวมร้าน (ยังไม่มีหน้า)
    setUser(found);
  }

  return (
    <main className="login">
      <aside className="login__brand">
        <div className="login__brand-inner">
          <div className="login__logo" aria-hidden="true">K</div>
          <p className="login__name">KMITL Food Court</p>
          <p className="login__tagline">ระบบสำหรับร้านค้า</p>
          <p className="login__desc">
            สำหรับพนักงานร้านและเจ้าของร้าน
            <br />
            จัดการออเดอร์ เมนู และยอดขายของร้านจากที่เดียว
          </p>
          <ul className="login__features">
            {FEATURES.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>
      </aside>

      <section className="login__panel">
        <form className="login__form" onSubmit={handleSubmit}>
          <h1>เข้าสู่ระบบร้านค้า</h1>
          <p className="login__hint">ใช้บัญชีพนักงานหรือเจ้าของร้าน</p>

          <label htmlFor="email">อีเมล</label>
          <input
            id="email"
            type="email"
            autoComplete="username"
            placeholder="staff@kmitl.ac.th"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="password">รหัสผ่าน</label>
          <div className="login__password">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              className="login__eye"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "ซ่อนรหัสผ่าน" : "แสดงรหัสผ่าน"}
            >
              <EyeIcon off={showPassword} />
            </button>
          </div>

          <div className="login__options">
            <label className="login__remember">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              จดจำการเข้าสู่ระบบ
            </label>
            <button type="button" className="login__link" onClick={() => alert("ติดต่อเจ้าของร้านเพื่อรีเซ็ตรหัสผ่าน")}>
              ลืมรหัสผ่าน?
            </button>
          </div>

          {error && <p className="login__error" role="alert">{error}</p>}
          {user && <p className="login__hint">เข้าสู่ระบบสำเร็จ: {user.name} ({user.role})</p>}

          <button type="submit" className="login__submit">
            เข้าสู่ระบบ
          </button>

          <p className="login__help">
            ลืมรหัสผ่านหรือเข้าใช้งานไม่ได้ กรุณาติดต่อเจ้าของร้าน
          </p>
        </form>
      </section>
    </main>
  );
}
