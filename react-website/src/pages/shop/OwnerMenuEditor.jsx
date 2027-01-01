import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import OwnerTopBar from "../../components/OwnerTopBar";
import mockMenus from "../../mocks/menus";

const box = "rounded-xl bg-white px-[18px] py-4";
const boxTitle = "mb-3 text-base font-bold";
const label = "mb-1.5 mt-3 block text-[13px] font-bold";
const input = "h-[42px] w-full rounded-[10px] border border-slate-400 bg-white px-3 text-sm";
const btn = "rounded-full border px-5 py-2.5 text-sm font-bold";

const CATEGORIES = ["ข้าวมันไก่", "เมนูข้าว", "ของทานเล่น", "เครื่องดื่ม"];

const STATS = { soldToday: 32, salesMonth: 6400, rating: 4.8, reviews: 128 };

function Switch({ checked, onChange }) {
  return (
    <label className="relative inline-block h-7 w-[50px] flex-none cursor-pointer">
      <input type="checkbox" className="peer sr-only" checked={checked} onChange={onChange} />
      <span className="absolute inset-0 rounded-full bg-slate-300 transition-colors peer-checked:bg-green-600"></span>
      <span className="absolute left-[3px] top-[3px] h-[22px] w-[22px] rounded-full bg-white transition-all peer-checked:left-[25px]"></span>
    </label>
  );
}

function TrashIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 10v7M14 10v7" />
    </svg>
  );
}

function OwnerMenuEditor() {
  const navigate = useNavigate();
  const { id } = useParams(); // ไม่มี id = เพิ่มเมนูใหม่

  // หาเมนูที่จะแก้
  const menu = mockMenus.find((m) => String(m.id) === id);
  const isNew = menu === undefined;

  const [name, setName] = useState(isNew ? "" : menu.name);
  const [description, setDescription] = useState(isNew ? "" : menu.description || "");
  const [price, setPrice] = useState(isNew ? "" : menu.price);
  const [category, setCategory] = useState(isNew ? CATEGORIES[0] : menu.category);
  const [code, setCode] = useState(isNew ? "" : String(menu.id).padStart(3, "0"));
  const [available, setAvailable] = useState(isNew ? true : menu.available);
  const [options, setOptions] = useState(isNew ? [] : menu.options);
  // รูปที่เลือกใหม่
  const [image, setImage] = useState(null); 
  const [message, setMessage] = useState("");

  // เพิ่มตัวเลือก
  const [showAddOption, setShowAddOption] = useState(false);
  const [newOptionName, setNewOptionName] = useState("");
  const [newOptionPrice, setNewOptionPrice] = useState("");

  function addOption() {
    if (newOptionName === "") return;
    const option = {
      id: Date.now(),
      name: newOptionName,
      price: Number(newOptionPrice),
      available: true,
    };
    setOptions([...options, option]);
    setNewOptionName("");
    setNewOptionPrice("");
    setShowAddOption(false);
  }

  function removeOption(optionId) {
    setOptions(options.filter((o) => o.id !== optionId));
  }

  function changeImage(event) {
    const file = event.target.files[0];
    if (file) setImage(URL.createObjectURL(file));
  }

  function save() {
    if (name === "" || price === "") {
      setMessage("กรุณากรอกชื่อเมนูและราคา");
      return;
    }
    setMessage(`บันทึก "${name}" แล้ว`);
  }

  return (
    <div className="shop min-h-screen bg-page font-sans text-slate-900">
      <OwnerTopBar />

      <div className="px-3 pb-6">
        {/* หัวหน้า */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white px-[18px] py-3.5">
          <div>
            <h1 className="text-[22px] font-bold">{isNew ? "เพิ่มเมนูใหม่" : "แก้ไขเมนู"}</h1>
            <p className="mt-1 text-[13px] text-slate-500">
              จัดการรายละเอียดเมนู ราคา ท็อปปิ้ง และสถานะการขายหน้าร้าน
            </p>
          </div>
          <div className="flex gap-2">
            <button className={btn + " border-slate-900 bg-white"} onClick={() => navigate("/shop/owner/menu")}>
              ยกเลิก
            </button>
            <button className={btn + " border-accent bg-accent text-white hover:bg-accent-dark"} onClick={save}>
              บันทึกเมนู
            </button>
          </div>
        </div>

        {message && (
          <div className="mb-3 flex items-center justify-between rounded-[10px] bg-navy px-3.5 py-2.5 text-sm text-white">
            {message}
            <button className="text-slate-400" onClick={() => setMessage("")}>ปิด</button>
          </div>
        )}

        <div className="grid gap-3 lg:grid-cols-[1fr_340px]">
          {/* ฝั่งซ้าย */}
          <div className="flex flex-col gap-3">
            <div className={box}>
              <h2 className={boxTitle}>ข้อมูลเมนู</h2>

              <label className={label}>ชื่อเมนู</label>
              <input className={input} value={name} onChange={(e) => setName(e.target.value)} />
              <p className="mt-1 text-xs text-slate-400">ชื่อนี้จะแสดงบนหน้าเมนูของลูกค้า</p>

              <label className={label}>รายละเอียด</label>
              <textarea
                className="h-24 w-full rounded-[10px] border border-slate-400 p-3 text-sm"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />

              <div className="grid gap-3 md:grid-cols-3">
                <div>
                  <label className={label}>ราคา (บาท)</label>
                  <input type="number" className={input} value={price} onChange={(e) => setPrice(e.target.value)} />
                </div>
                <div>
                  <label className={label}>หมวดหมู่</label>
                  <select className={input} value={category} onChange={(e) => setCategory(e.target.value)}>
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={label}>รหัสเมนู</label>
                  <input className={input} value={code} onChange={(e) => setCode(e.target.value)} />
                </div>
              </div>
            </div>

            {/* ท็อปปิ้ง */}
            <div className={box}>
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-base font-bold">ท็อปปิ้ง / ตัวเลือกเพิ่มเติม</h2>
                <span className="text-xs text-slate-400">ลูกค้าเลือกได้มากกว่า 1 อย่าง</span>
              </div>

              {options.length === 0 && (
                <p className="mb-2 text-sm text-slate-400">ยังไม่มีตัวเลือก</p>
              )}

              {options.map((option) => (
                <div key={option.id} className="mb-2 flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2.5 text-sm">
                  <span>{option.name}</span>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-accent">+฿{option.price}</span>
                    <button className="text-red-600" title="ลบตัวเลือก" onClick={() => removeOption(option.id)}>
                      <TrashIcon />
                    </button>
                  </div>
                </div>
              ))}

              {showAddOption ? (
                <div className="mt-2 flex flex-wrap gap-2">
                  <input
                    className={input + " flex-1"}
                    placeholder="ชื่อตัวเลือก เช่น ไข่ดาว"
                    value={newOptionName}
                    onChange={(e) => setNewOptionName(e.target.value)}
                  />
                  <input
                    type="number"
                    className={input + " w-28"}
                    placeholder="ราคาเพิ่ม"
                    value={newOptionPrice}
                    onChange={(e) => setNewOptionPrice(e.target.value)}
                  />
                  <button className={btn + " border-accent bg-accent text-white"} onClick={addOption}>
                    เพิ่ม
                  </button>
                  <button className={btn + " border-slate-300 bg-white"} onClick={() => setShowAddOption(false)}>
                    ยกเลิก
                  </button>
                </div>
              ) : (
                <button
                  className="mt-2 rounded-full border border-dashed border-accent px-8 py-2 text-sm font-semibold text-accent"
                  onClick={() => setShowAddOption(true)}
                >
                  + เพิ่มตัวเลือก
                </button>
              )}
            </div>
          </div>

          {/* ฝั่งขวา */}
          <div className="flex flex-col gap-3">
            <div className={box}>
              <h2 className={boxTitle}>รูปภาพเมนู</h2>
              {image ? (
                <img src={image} alt="รูปเมนู" className="h-44 w-full rounded-lg object-cover" />
              ) : (
                <div className="flex h-44 w-full items-center justify-center rounded-lg bg-slate-100 text-5xl">🍽</div>
              )}
              <label className="mt-3 block cursor-pointer rounded-full border border-slate-900 py-2 text-center text-sm font-semibold">
                เปลี่ยนรูปภาพ
                <input type="file" accept="image/*" className="hidden" onChange={changeImage} />
              </label>
            </div>

            <div className={box}>
              <h2 className={boxTitle}>สถานะการขาย</h2>
              <div className="flex items-center justify-between">
                <span className={"text-sm font-semibold " + (available ? "text-emerald-600" : "text-red-600")}>
                  {available ? "เปิดขายอยู่" : "ปิดขายอยู่"}
                </span>
                <Switch checked={available} onChange={() => setAvailable(!available)} />
              </div>
              <p className="mt-2 text-xs text-slate-400">
                ปิดขายชั่วคราวได้เมื่อวัตถุดิบหมด เมนูจะถูกซ่อนจากหน้าลูกค้าทันที
              </p>
            </div>

            {/* เมนูใหม่ยังไม่มีสถิติ */}
            {!isNew && (
              <div className={box}>
                <h2 className={boxTitle}>สถิติเมนูนี้</h2>
                <div className="flex justify-between py-1 text-sm">
                  <span className="text-slate-500">ขายแล้ววันนี้</span>
                  <strong>{STATS.soldToday} จาน</strong>
                </div>
                <div className="flex justify-between py-1 text-sm">
                  <span className="text-slate-500">ยอดขายเดือนนี้</span>
                  <strong>฿{STATS.salesMonth.toLocaleString("en-US")}</strong>
                </div>
                <div className="flex justify-between py-1 text-sm">
                  <span className="text-slate-500">คะแนนเฉลี่ย</span>
                  <strong>{STATS.rating} ({STATS.reviews} รีวิว)</strong>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default OwnerMenuEditor;
