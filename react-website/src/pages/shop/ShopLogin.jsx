import { useState } from "react";
import { useNavigate } from "react-router-dom";
import shopUsers from "../../mocks/shopUsers";
import "../../styles/tailwind.css";

const FEATURES = [
  "ดูคิวออเดอร์และส่งมอบอาหาร",
  "เปิด/ปิดเมนูที่หมด",
  "ดูยอดขายและจัดการร้าน (เจ้าของร้าน)",
];

const label = "mb-1.5 mt-5 text-[15px] font-bold";
const input = "h-[50px] w-full rounded-[10px] border border-black bg-white px-4 text-base";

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
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    // ตอนนี้เช็คกับข้อมูลตัวอย่าง (ต่อ API login ทีหลัง)
    const found = shopUsers.find(
      (u) => u.email === email && u.password === password
    );

    if (!found) {
      setError("อีเมลหรือรหัสผ่านไม่ถูกต้อง");
      return;
    }

    // จำว่าใครล็อกอินอยู่ หน้าอื่นจะอ่านค่านี้ไปใช้
    localStorage.setItem("shopUser", JSON.stringify(found));

    if (found.role === "Owner") {
      navigate("/shop/owner/dashboard");
    } else {
      navigate("/shop/kitchen");
    }
  }

  return (
    <main className="shop grid min-h-screen bg-white font-sans text-slate-900 md:grid-cols-[620fr_820fr]">
      {/* ฝั่งซ้าย */}
      <aside className="flex items-center justify-center bg-[#222222] px-6 py-8 text-center text-white md:justify-start md:px-16 md:py-12 md:text-left">
        <div>
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-[14px] bg-accent text-[28px] font-bold md:mx-0 md:h-[72px] md:w-[72px] md:rounded-[18px] md:text-4xl">
            K
          </div>
          <p className="mt-3.5 text-[28px] font-bold leading-tight md:mt-6 md:text-[40px]">KMITL Food Court</p>
          <p className="mt-1.5 text-[17px] font-medium text-accent md:mt-4 md:text-xl">ระบบสำหรับร้านค้า</p>
          <p className="mt-[18px] hidden text-base text-slate-400 md:block">
            สำหรับพนักงานร้านและเจ้าของร้าน
            <br />
            จัดการออเดอร์ เมนู และยอดขายของร้านจากที่เดียว
          </p>
          <ul className="mt-5 hidden text-[15px] text-slate-200 md:block">
            {FEATURES.map((feature) => (
              <li key={feature} className="flex items-center gap-3 leading-[30px]">
                <span className="h-2 w-2 rounded-full bg-accent" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* ฝั่งขวา */}
      <section className="flex items-start justify-center px-5 py-8 md:items-center md:px-6 md:py-12">
        <form className="flex w-full max-w-[420px] flex-col" onSubmit={handleSubmit}>
          <h1 className="text-[26px] font-bold leading-snug md:text-[32px]">เข้าสู่ระบบร้านค้า</h1>
          <p className="mt-2 text-[15px] text-slate-500">ใช้บัญชีพนักงานหรือเจ้าของร้าน</p>

          <label htmlFor="email" className={label}>อีเมล</label>
          <input
            id="email"
            type="email"
            autoComplete="username"
            placeholder="staff@kmitl.ac.th"
            className={input}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="password" className={label}>รหัสผ่าน</label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="••••••••••"
              className={input + " h-[52px] pr-14"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              className="absolute right-1.5 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center text-slate-500"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "ซ่อนรหัสผ่าน" : "แสดงรหัสผ่าน"}
            >
              <EyeIcon off={showPassword} />
            </button>
          </div>

          <div className="mt-[18px] flex flex-wrap items-center justify-between gap-2 text-sm">
            <label className="flex cursor-pointer items-center gap-2 text-slate-500">
              <input
                type="checkbox"
                className="h-[18px] w-[18px] accent-accent"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              จดจำการเข้าสู่ระบบ
            </label>
            <button
              type="button"
              className="py-1 font-medium text-accent"
              onClick={() => alert("ติดต่อเจ้าของร้านเพื่อรีเซ็ตรหัสผ่าน")}
            >
              ลืมรหัสผ่าน?
            </button>
          </div>

          {error && <p className="mt-3 text-sm text-red-700" role="alert">{error}</p>}

          <button
            type="submit"
            className="mt-[18px] h-[54px] rounded-[10px] bg-accent text-[17px] font-bold text-white hover:bg-accent-dark"
          >
            เข้าสู่ระบบ
          </button>

          <p className="mt-5 text-[13px] text-[#8b8b8b]">
            ลืมรหัสผ่านหรือเข้าใช้งานไม่ได้ กรุณาติดต่อเจ้าของร้าน
          </p>
        </form>
      </section>
    </main>
  );
}
