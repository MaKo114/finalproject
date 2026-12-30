import { NavLink, useNavigate } from "react-router-dom";
import "../styles/tailwind.css";

const MENUS = [
  { path: "/shop/kitchen", label: "คิวครัว" },
  { path: "/shop/pickup", label: "รอรับ" },
  { path: "/shop/unclaimed", label: "ไม่มารับ" },
  { path: "/shop/menu", label: "เปิด/ปิดเมนู" },
  { path: "/shop/history", label: "ประวัติ" },
];

function tabClass({ isActive }) {
  const base = "whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-semibold no-underline";
  if (isActive) return base + " bg-white text-slate-900";
  return base + " text-slate-200 hover:bg-white/10";
}

function ShopTopBar() {
  const navigate = useNavigate();

  return (
    <header className="m-3 flex flex-wrap items-center gap-4 rounded-2xl bg-navy px-4 py-2.5 text-white md:flex-nowrap">
      <div className="flex flex-1 flex-col md:flex-none">
        <strong className="text-[15px]">ร้านข้าวมันไก่ เอ็กอี๊เอ็กเอ็ก</strong>
        <span className="text-xs text-slate-400">จอครัว · Staff</span>
      </div>

      {/* จอเล็ก: เมนูขึ้นบรรทัดใหม่ */}
      <nav className="order-3 flex basis-full gap-1 overflow-x-auto md:order-none md:flex-1 md:basis-auto">
        {MENUS.map((menu) => (
          <NavLink key={menu.path} to={menu.path} className={tabClass}>
            {menu.label}
          </NavLink>
        ))}
      </nav>

      <button
        className="whitespace-nowrap rounded-lg border border-slate-600 px-3.5 py-2 text-sm font-bold text-white"
        onClick={() => navigate("/shop/login")}
      >
        ออกจากระบบ
      </button>
    </header>
  );
}

export default ShopTopBar;
