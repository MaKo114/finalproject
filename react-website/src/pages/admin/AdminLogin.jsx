import { useState } from "react";
import "./AdminLogin.css";

const FEATURES = [
  "ดูแลบัญชีทุก role ในระบบ",
  "เพิ่มและตรวจสอบร้านค้าใหม่",
  "จัดการหมวดหมู่และโรงอาหาร",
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

export default function AdminLogin({ onLogin, onForgotPassword }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      // ส่ง onLogin ที่เรียก API จริงเข้ามาทาง props
      await onLogin?.({ email, password, remember });
    } catch (err) {
      setError(err?.message || "เข้าสู่ระบบไม่สำเร็จ กรุณาลองใหม่อีกครั้ง");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login">
      <aside className="login__brand">
        <div className="login__brand-inner">
          <div className="login__logo" aria-hidden="true">K</div>
          <p className="login__name">KMITL Food Court</p>
          <p className="login__tagline">ระบบผู้ดูแลแพลตฟอร์ม</p>
          <p className="login__desc">
            จัดการบัญชีผู้ใช้ ร้านค้า หมวดหมู่ร้าน
            <br />
            และข้อมูลโรงอาหารทั้งหมดในระบบจากที่เดียว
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
          <h1>เข้าสู่ระบบผู้ดูแล</h1>
          <p className="login__hint">ใช้บัญชีผู้ดูแลระบบที่ได้รับอนุมัติเท่านั้น</p>

          <label htmlFor="email">อีเมล</label>
          <input
            id="email"
            type="email"
            autoComplete="username"
            placeholder="admin@kmitl.ac.th"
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
              onClick={() => setShowPassword((v) => !v)}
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
            <button type="button" className="login__link" onClick={onForgotPassword}>
              ลืมรหัสผ่าน?
            </button>
          </div>

          {error && <p className="login__error" role="alert">{error}</p>}

          <button type="submit" className="login__submit" disabled={loading}>
            {loading ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ"}
          </button>

          <p className="login__help">
            หากเข้าใช้งานไม่ได้ กรุณาติดต่อฝ่ายเทคโนโลยีสารสนเทศของสถาบัน
          </p>
        </form>
      </section>
    </main>
  );
}