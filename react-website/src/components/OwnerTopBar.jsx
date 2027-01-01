import { NavLink, useNavigate } from "react-router-dom";
import shop from "../mocks/shop";
import "../styles/tailwind.css";

const MENUS = [
  { path: "/shop/owner/dashboard", label: "ภาพรวม" },
  { path: "/shop/owner/menu", label: "เมนู" },
  { path: "/shop/owner/history", label: "ยอดขาย" },
  { path: "/shop/owner/staff", label: "พนักงาน" },
  { path: "/shop/owner/settings", label: "ตั้งค่า" },
  { path: "/shop/owner/refunds", label: "คืนเงิน" },
  { path: "/shop/owner/categories", label: "หมวดหมู่" },
  { path: "/shop/owner/reviews", label: "รีวิว" },
];

function tabClass({ isActive }) {
  const base = "whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-semibold no-underline";
  if (isActive) return base + " bg-white text-slate-900";
  return base + " text-slate-200 hover:bg-white/10";
}

function OwnerTopBar() {
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("shopUser");
    navigate("/shop/login");
  }

  return (
    <header className="m-3 flex flex-wrap items-center gap-4 rounded-2xl bg-navy px-4 py-2.5 text-white lg:flex-nowrap">
      <div className="flex flex-1 flex-col lg:flex-none">
        <strong className="text-[15px]">{shop.name}</strong>
        <span className="text-xs text-slate-400">เจ้าของร้าน · Owner</span>
      </div>

      {/* จอเล็ก: เมนูขึ้นบรรทัดใหม่ */}
      <nav className="order-3 flex basis-full gap-1 overflow-x-auto lg:order-none lg:flex-1 lg:basis-auto">
        {MENUS.map((menu) => (
          <NavLink key={menu.path} to={menu.path} className={tabClass}>
            {menu.label}
          </NavLink>
        ))}
      </nav>

      <div className="flex gap-2">
        {/* ไปดูหน้าคิวครัวแบบพนักงาน */}
        <button
          className="whitespace-nowrap rounded-lg bg-accent px-3.5 py-2 text-sm font-bold text-white hover:bg-accent-dark"
          onClick={() => navigate("/shop/kitchen")}
        >
          คิวครัว →
        </button>
        <button
          className="whitespace-nowrap rounded-lg border border-slate-600 px-3.5 py-2 text-sm font-bold text-white"
          onClick={logout}
        >
          ออกจากระบบ
        </button>
      </div>
    </header>
  );
}

export default OwnerTopBar;
