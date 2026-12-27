import { NavLink, useNavigate } from "react-router-dom";
import "./ShopTopBar.css";

const MENUS = [
  { path: "/shop/kitchen", label: "คิวครัว" },
  { path: "/shop/pickup", label: "รอรับ" },
  { path: "/shop/unclaimed", label: "ไม่มารับ" },
  { path: "/shop/menu", label: "เปิด/ปิดเมนู" },
  { path: "/shop/history", label: "ประวัติ" },
];

function ShopTopBar() {
  const navigate = useNavigate();

  return (
    <header className="topbar">
      <div className="topbar__shop">
        <strong>ร้านข้าวมันไก่ เอ็กอี๊เอ็กเอ็ก</strong>
        <span>จอครัว · Staff</span>
      </div>

      <nav className="topbar__menu">
        {MENUS.map((menu) => (
          <NavLink key={menu.path} to={menu.path} className="topbar__link">
            {menu.label}
          </NavLink>
        ))}
      </nav>

      <button className="topbar__logout" onClick={() => navigate("/shop/login")}>
        ออกจากระบบ
      </button>
    </header>
  );
}

export default ShopTopBar;
