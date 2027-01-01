import { useState } from "react";
import ShopTopBar from "../../components/ShopTopBar";
import mockMenus from "../../mocks/menus";

const CATEGORIES = ["ข้าวมันไก่", "เมนูข้าว", "ของทานเล่น", "เครื่องดื่ม"];

// class ที่ใช้ซ้ำหลายที่ในหน้านี้
const summaryBox = "rounded-xl bg-white px-4 py-3";

// class ของปุ่มกรอง: ปุ่มที่เลือกอยู่เป็นสีเข้ม
function chipClass(active) {
  const base = "rounded-full border px-4 py-2 text-[13px] font-semibold";
  if (active) return base + " border-navy bg-navy text-white";
  return base + " border-slate-300 bg-white";
}

// สวิตช์เปิด/ปิด ใช้ทั้งเมนูและตัวเลือก
// ซ่อน checkbox จริง (sr-only) แล้ววาดปุ่มเลื่อนด้วย peer
function Switch({ checked, onChange }) {
  return (
    <label className="relative inline-block h-7 w-[50px] flex-none cursor-pointer">
      <input type="checkbox" className="peer sr-only" checked={checked} onChange={onChange} />
      <span className="absolute inset-0 rounded-full bg-slate-300 transition-colors peer-checked:bg-green-600"></span>
      <span className="absolute left-[3px] top-[3px] h-[22px] w-[22px] rounded-full bg-white transition-all peer-checked:left-[25px]"></span>
    </label>
  );
}

function MenuToggle() {
  const [menus, setMenus] = useState(mockMenus);
  const [filter, setFilter] = useState("all"); // all / open / closed
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  // เมนูที่เลือกดูตัวเลือกอยู่ (แผงขวา)
  const [selectedId, setSelectedId] = useState(2);

  const openCount = menus.filter((m) => m.available).length;
  const closedCount = menus.length - openCount;
  const selectedMenu = menus.find((m) => m.id === selectedId);

  // นับตัวเลือกที่ปิดอยู่ทั้งร้าน
  let closedOptionCount = 0;
  menus.forEach((m) => {
    closedOptionCount += m.options.filter((o) => !o.available).length;
  });

  // กดสวิตช์ → สลับเปิด/ปิดเมนูนั้น
  function toggleMenu(menu) {
    setMenus(menus.map((m) => (m.id === menu.id ? { ...m, available: !m.available } : m)));
    if (menu.available) {
      setMessage(`ปิด "${menu.name}" แล้ว · ลูกค้าจะสั่งเมนูนี้ไม่ได้`);
    } else {
      setMessage(`เปิด "${menu.name}" แล้ว · ลูกค้าสั่งได้ตามปกติ`);
    }
  }

  // กดสวิตช์ของตัวเลือก → สลับเปิด/ปิดเฉพาะตัวเลือกนั้น (เมนูยังขายต่อได้)
  function toggleOption(menu, option) {
    const newOptions = menu.options.map((o) =>
      o.id === option.id ? { ...o, available: !o.available } : o
    );
    setMenus(menus.map((m) => (m.id === menu.id ? { ...m, options: newOptions } : m)));
    if (option.available) {
      setMessage(`ปิดตัวเลือก "${option.name}" ของ ${menu.name} แล้ว · เมนูยังขายได้`);
    } else {
      setMessage(`เปิดตัวเลือก "${option.name}" ของ ${menu.name} แล้ว`);
    }
  }

  // ชื่อตัวเลือกที่ปิดอยู่ของเมนู เช่น "ไข่ดาว, หวานน้อย"
  function closedOptionNames(menu) {
    return menu.options.filter((o) => !o.available).map((o) => o.name).join(", ");
  }

  // เลือกเฉพาะเมนูที่ตรงกับปุ่มกรองและคำค้นหา
  function showThisMenu(menu) {
    if (filter === "open" && !menu.available) return false;
    if (filter === "closed" && menu.available) return false;
    if (search !== "" && !menu.name.includes(search)) return false;
    return true;
  }

  return (
    <div className="shop min-h-screen bg-page font-sans text-slate-900">
      <ShopTopBar />

      <div className="px-3 pb-6">
        {/* หัวหน้า */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white px-[18px] py-3.5">
          <div>
            <h1 className="text-[22px] font-bold">เปิด/ปิดเมนู</h1>
            <p className="mt-1 text-[13px] text-slate-500">
              ปิดเมนูที่ของหมดชั่วคราว ลูกค้าจะเห็นว่า "หมด" และสั่งไม่ได้จนกว่าจะเปิดใหม่
            </p>
          </div>
          <input
            className="h-[42px] w-full rounded-full bg-[#eef0f2] px-4 text-sm md:w-60"
            placeholder="ค้นหาเมนู"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* ตัวเลขสรุป */}
        <div className="mb-3 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
          <div className={summaryBox}>
            <span className="block text-[13px] text-slate-500">เมนูทั้งหมด</span>
            <strong className="text-[22px] md:text-[28px]">{menus.length}</strong>
          </div>
          <div className={summaryBox}>
            <span className="block text-[13px] text-slate-500">เปิดขาย</span>
            <strong className="text-[22px] text-green-600 md:text-[28px]">{openCount}</strong>
          </div>
          <div className={summaryBox}>
            <span className="block text-[13px] text-slate-500">ปิด (ของหมด)</span>
            <strong className="text-[22px] text-red-600 md:text-[28px]">{closedCount}</strong>
          </div>
          <div className={summaryBox}>
            <span className="block text-[13px] text-slate-500">ตัวเลือกที่ปิด</span>
            <strong className="text-[22px] text-amber-600 md:text-[28px]">{closedOptionCount}</strong>
            <small className="block text-xs text-amber-600">เมนูยังขายได้ แต่เลือกไม่ได้</small>
          </div>
        </div>

        {message && (
          <div className="mb-3 flex items-center justify-between rounded-[10px] bg-navy px-3.5 py-2.5 text-sm text-white">
            {message}
            <button className="text-slate-400" onClick={() => setMessage("")}>ปิด</button>
          </div>
        )}

        {/* ปุ่มกรอง */}
        <div className="mb-3 flex gap-2">
          <button className={chipClass(filter === "all")} onClick={() => setFilter("all")}>
            ทั้งหมด {menus.length}
          </button>
          <button className={chipClass(filter === "open")} onClick={() => setFilter("open")}>
            เปิดขาย {openCount}
          </button>
          <button className={chipClass(filter === "closed")} onClick={() => setFilter("closed")}>
            ปิดอยู่ {closedCount}
          </button>
        </div>

        {/* จอใหญ่: ซ้าย = รายการเมนู, ขวา = ตัวเลือกของเมนูที่เลือก / มือถือ: เรียงบนลงล่าง */}
        <div className="grid items-start gap-3 lg:grid-cols-[1fr_340px]">
          <div>
            {/* รายการเมนูแยกตามหมวด */}
            {CATEGORIES.map((category) => {
              const list = menus.filter((m) => m.category === category && showThisMenu(m));
              if (list.length === 0) return null;

              return (
                <div key={category} className="mb-3 rounded-xl bg-white px-[18px] py-3.5">
                  <h2 className="mb-1.5 text-base font-bold">{category}</h2>
                  {list.map((menu) => (
                    <div
                      key={menu.id}
                      className={
                        "flex items-center justify-between gap-3 border-t border-gray-200 px-2 py-3 " +
                        (menu.id === selectedId ? "bg-orange-50" : "")
                      }
                    >
                      <div>
                        {/* เมนูที่ปิดอยู่: ตัวหนังสือจางลง */}
                        <b className={menu.available ? "" : "text-slate-400"}>{menu.name}</b>
                        <div className="text-[13px] text-slate-500">฿{menu.price}</div>
                        {closedOptionNames(menu) && (
                          <div className="text-xs text-amber-600">ตัวเลือกที่ปิด: {closedOptionNames(menu)}</div>
                        )}
                        {/* กดเพื่อดู/เปิดปิดตัวเลือกในแผงขวา (เฉพาะเมนูที่มีตัวเลือก) */}
                        {menu.options.length > 0 && (
                          <button className="mt-1 text-xs font-semibold text-accent" onClick={() => setSelectedId(menu.id)}>
                            ตัวเลือก ({menu.options.length}) →
                          </button>
                        )}
                      </div>

                      <div className="flex items-center gap-3">
                        <span
                          className={
                            "rounded-full px-2.5 py-0.5 text-xs font-bold " +
                            (menu.available ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600")
                          }
                        >
                          {menu.available ? "เปิดขาย" : "หมด"}
                        </span>

                        <Switch checked={menu.available} onChange={() => toggleMenu(menu)} />
                      </div>
                    </div>
                  ))}
                </div>
              );
            })}

            {menus.filter(showThisMenu).length === 0 && (
              <p className="rounded-xl bg-white p-10 text-center text-slate-500">ไม่พบเมนู</p>
            )}
          </div>

          {/* แผงตัวเลือกของเมนูที่เลือก */}
          {selectedMenu && (
            <div className="rounded-xl bg-white px-[18px] py-4 lg:sticky lg:top-3">
              <h2 className="text-base font-bold">ตัวเลือกของ {selectedMenu.name}</h2>
              <p className="mb-3 mt-1 text-xs text-slate-500">
                ปิดเฉพาะตัวเลือกที่หมดได้ เมนูยังขายต่อได้ ลูกค้าจะเห็นตัวเลือกนั้นเป็นสีเทากดไม่ได้
              </p>

              {selectedMenu.options.map((option) => (
                <div
                  key={option.id}
                  className="mb-2 flex items-center justify-between rounded-[10px] bg-slate-50 px-3 py-2.5"
                >
                  <div>
                    <b className={"text-sm " + (option.available ? "" : "text-slate-400")}>{option.name}</b>
                    <div className="text-xs text-slate-500">
                      +฿{option.price}
                      {!option.available && " · ปิดอยู่"}
                    </div>
                  </div>
                  <Switch checked={option.available} onChange={() => toggleOption(selectedMenu, option)} />
                </div>
              ))}

              <p className="mt-2 text-xs text-slate-400">
                กลุ่มตัวเลือกและราคา แก้ไขได้ที่หน้ากลุ่มตัวเลือกของเจ้าของร้าน (O-05)
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MenuToggle;
