import { useState } from "react";
import { useNavigate } from "react-router-dom";
import OwnerTopBar from "../../components/OwnerTopBar";
import mockMenus from "../../mocks/menus";

const th = "bg-slate-200 px-4 py-3 text-left text-sm font-bold text-slate-800";
const td = "border-t border-slate-100 px-4 py-3";
const btn = "rounded-[10px] border px-3.5 py-2.5 text-sm font-bold";

// แก้ไข
function EditIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
    </svg>
  );
}

// ถังขยะ
function TrashIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 10v7M14 10v7" />
    </svg>
  );
}

function OwnerMenu() {
  const navigate = useNavigate();
  const [menus, setMenus] = useState(mockMenus);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  // เมนูที่กำลังจะลบ
  const [deleteMenu, setDeleteMenu] = useState(null);

  const list = menus.filter((menu) => menu.name.includes(search));

  function confirmDelete() {
    setMenus(menus.filter((m) => m.id !== deleteMenu.id));
    setMessage(`ลบ "${deleteMenu.name}" แล้ว`);
    setDeleteMenu(null);
  }

  // ไปหน้าแก้ไขเมนู
  function openEditor(menu) {
    if (menu) {
      navigate(`/shop/owner/menu/${menu.id}`);
    } else {
      navigate("/shop/owner/menu/new");
    }
  }

  return (
    <div className="shop min-h-screen bg-page font-sans text-slate-900">
      <OwnerTopBar />

      <div className="px-3 pb-6">
        {/* หัวหน้า + ช่องค้นหา + ปุ่มเพิ่ม */}
        <div className="mb-3 flex flex-wrap items-center gap-3 rounded-xl bg-white px-[18px] py-3.5">
          <div>
            <h1 className="text-[22px] font-bold">จัดการรายการเมนู</h1>
            <p className="mt-1 text-[13px] text-slate-500">
              จัดการรายละเอียดเมนู ราคา ท็อปปิ้ง และสถานะการขายหน้าร้าน
            </p>
          </div>
          <input
            className="h-[42px] min-w-[200px] flex-1 rounded-full border border-slate-300 bg-[#eef0f2] px-4 text-sm"
            placeholder="ค้นหาชื่อเมนู"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button
            className="whitespace-nowrap rounded-full border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50"
            onClick={() => navigate("/shop/owner/menu/option-groups")}
          >
            กลุ่มตัวเลือก
          </button>
          <button
            className="whitespace-nowrap rounded-full bg-accent px-4 py-2.5 text-sm font-bold text-white hover:bg-accent-dark"
            onClick={() => openEditor(null)}
          >
            + เพิ่มเมนูใหม่
          </button>
        </div>

        {message && (
          <div className="mb-3 flex items-center justify-between rounded-[10px] bg-navy px-3.5 py-2.5 text-sm text-white">
            {message}
            <button className="text-slate-400" onClick={() => setMessage("")}>ปิด</button>
          </div>
        )}

        {/* ตารางเมนู */}
        <div className="overflow-x-auto rounded-xl bg-white">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr>
                <th className={th}>ชื่อเมนู</th>
                <th className={th}>ราคา</th>
                <th className={th}>สถานะ</th>
                <th className={th + " text-center"}>จัดการ</th>
              </tr>
            </thead>
            <tbody>
              {list.map((menu) => (
                <tr key={menu.id}>
                  <td className={td}>
                    <div className="flex items-center gap-3">
                      <div className="flex h-14 w-20 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-2xl">
                        🍽
                      </div>
                      <div>
                        <strong className="block">{menu.name}</strong>
                        <span className="text-xs text-slate-500">ID: {String(menu.id).padStart(3, "0")}</span>
                      </div>
                    </div>
                  </td>
                  <td className={td + " font-bold"}>฿{menu.price}</td>
                  <td className={td + " font-semibold " + (menu.available ? "text-emerald-600" : "text-red-600")}>
                    {menu.available ? "เปิดขาย" : "ปิดขาย"}
                  </td>
                  <td className={td}>
                    <div className="flex justify-center gap-4">
                      <button className="text-slate-900" title="แก้ไข" onClick={() => openEditor(menu)}>
                        <EditIcon />
                      </button>
                      <button className="text-red-600" title="ลบ" onClick={() => setDeleteMenu(menu)}>
                        <TrashIcon />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {list.length === 0 && <p className="p-10 text-center text-slate-500">ไม่พบเมนู</p>}
        </div>
      </div>

      {/* หน้าต่างยืนยันลบ */}
      {deleteMenu && (
        <div className="fixed inset-0 flex items-center justify-center bg-slate-900/55 p-4">
          <div className="w-full max-w-[420px] rounded-2xl bg-white p-[22px]">
            <h2 className="text-lg font-bold">ลบเมนู "{deleteMenu.name}"?</h2>
            <p className="mt-2 text-sm text-slate-500">
              ลูกค้าจะไม่เห็นเมนูนี้อีกต่อไป ถ้าแค่ของหมดชั่วคราว ให้เปลี่ยนเป็นปิดขายแทน
            </p>
            <div className="mt-5 grid grid-cols-2 gap-2">
              <button className={btn + " border-gray-300 bg-white"} onClick={() => setDeleteMenu(null)}>
                ยกเลิก
              </button>
              <button className={btn + " border-red-600 bg-red-600 text-white"} onClick={confirmDelete}>
                ลบเมนู
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default OwnerMenu;
