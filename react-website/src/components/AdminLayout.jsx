import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { FiLogOut, FiUser, FiMenu, FiX } from "react-icons/fi";

export default function Layout({ title, subtitle, button, onAdd, stats, children }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="layout">
      <div className="topbar">
        <button onClick={() => setOpen(true)} aria-label="เปิดเมนู"><FiMenu size={26} /></button>
        <b>KMITL Food Court</b>
      </div>
      {open && <div className="overlay" onClick={() => setOpen(false)} />}

      <aside className={open ? "sidebar open" : "sidebar"}>
        <button className="close" onClick={() => setOpen(false)} aria-label="ปิดเมนู"><FiX size={24} /></button>
        <h2>KMITL Food Court</h2>
        <nav onClick={() => setOpen(false)}>
          <NavLink to="/admin/users">จัดการผู้ใช้งาน</NavLink>
          <NavLink to="/admin/restaurants">จัดการร้านค้า</NavLink>
          <NavLink to="/admin/categories">จัดการหมวดหมู่ร้าน</NavLink>
          <NavLink to="/admin/food-courts">จัดการโรงอาหาร</NavLink>
        </nav>
        <div className="profile">
          <FiUser size={28} />
          <b>admin<br />ผู้ดูแลระบบ</b>
          <Link to="/admin/login" aria-label="ออกจากระบบ"><FiLogOut size={28} /></Link>
        </div>
      </aside>

      <main>
        <header className="box header">
          <div>
            <h1>{title}</h1>
            <p className="gray">{subtitle}</p>
          </div>
          {button && <button className="btn orange" onClick={onAdd}>+ {button}</button>}
        </header>

        <div className="stats">
          {stats.map(([label, value, note]) => (
            <div className="box" key={label}>
              <p className="gray">{label}</p>
              <h2>{value}</h2>
              <small className="gray">{note}</small>
            </div>
          ))}
        </div>

        {children}
      </main>
    </div>
  );
}

