import { useState } from "react";
import { useNavigate } from "react-router-dom";
import OwnerTopBar from "../../components/OwnerTopBar";
import mockGroups from "../../mocks/optionGroups";

const box = "rounded-xl bg-white px-[18px] py-4";
const label = "mb-1.5 block text-[13px] font-bold";
const input = "h-[42px] w-full rounded-[10px] border border-slate-400 bg-white px-3 text-sm";
const btn = "rounded-full border px-5 py-2.5 text-sm font-bold";
const th = "bg-slate-200 px-3 py-2.5 text-left text-[13px] font-bold text-slate-800";
const td = "border-t border-slate-100 px-3 py-2.5";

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

// ข้อความใต้ชื่อกลุ่ม
function groupSummary(group) {
  const type = group.type === "single" ? "เลือก 1 อย่าง" : "เลือกได้หลายอย่าง";
  const required = group.required ? "บังคับ" : "ไม่บังคับ";
  return type + " · " + required;
}

function priceText(price) {
  if (price > 0) return <span className="font-semibold text-accent">+฿{price}</span>;
  if (price < 0) return <span className="font-semibold text-emerald-600">-฿{-price}</span>;
  return <span className="text-slate-500">฿0</span>;
}

function OwnerOptionGroups() {
  const navigate = useNavigate();
  const [groups, setGroups] = useState(mockGroups);
  const [selectedId, setSelectedId] = useState(mockGroups[0].id);
  const [message, setMessage] = useState("");

  // เพิ่มตัวเลือกในกลุ่ม
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");

  const group = groups.find((g) => g.id === selectedId);

  // แก้ค่าของกลุ่มที่เลือกอยู่
  function updateGroup(changes) {
    setGroups(groups.map((g) => (g.id === selectedId ? { ...g, ...changes } : g)));
  }

  function changeType(type) {
    if (type === "single") {
      updateGroup({ type: "single", max: 1 });
    } else {
      updateGroup({ type: "multi" });
    }
  }

  function setDefault(optionId) {
    const options = group.options.map((o) => {
      if (o.id === optionId) return { ...o, isDefault: !o.isDefault };
      // เลือก 1 อย่าง
      if (group.type === "single") return { ...o, isDefault: false };
      return o;
    });
    updateGroup({ options: options });
  }

  function toggleAvailable(optionId) {
    const options = group.options.map((o) => (o.id === optionId ? { ...o, available: !o.available } : o));
    updateGroup({ options: options });
  }

  function removeOption(optionId) {
    updateGroup({ options: group.options.filter((o) => o.id !== optionId) });
  }

  function addOption() {
    if (newName === "") return;
    const option = { id: Date.now(), name: newName, price: Number(newPrice), isDefault: false, available: true };
    updateGroup({ options: [...group.options, option] });
    setNewName("");
    setNewPrice("");
    setShowAdd(false);
  }

  function addGroup() {
    const newGroup = { id: Date.now(), name: "กลุ่มใหม่", type: "single", min: 0, max: 1, required: false, options: [] };
    setGroups([...groups, newGroup]);
    setSelectedId(newGroup.id);
  }

  function selectGroup(id) {
    setSelectedId(id);
    setShowAdd(false);
  }

  function save() {
    setMessage(`บันทึกกลุ่ม "${group.name}" แล้ว`);
  }

  return (
    <div className="shop min-h-screen bg-page font-sans text-slate-900">
      <OwnerTopBar />

      <div className="px-3 pb-6">
        {/* หัวหน้า */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white px-[18px] py-3.5">
          <div>
            <h1 className="text-[22px] font-bold">กลุ่มตัวเลือกสินค้า</h1>
            <p className="mt-1 text-[13px] text-slate-500">
              สร้างกลุ่มตัวเลือก กำหนดตัวเลือกย่อย และส่วนต่างราคาของแต่ละตัวเลือก
            </p>
          </div>
          <div className="flex gap-2">
            <button className={btn + " border-slate-900 bg-white"} onClick={() => navigate("/shop/owner/menu")}>
              ยกเลิก
            </button>
            <button className={btn + " border-accent bg-accent text-white hover:bg-accent-dark"} onClick={save}>
              บันทึกกลุ่มตัวเลือก
            </button>
          </div>
        </div>

        {message && (
          <div className="mb-3 flex items-center justify-between rounded-[10px] bg-navy px-3.5 py-2.5 text-sm text-white">
            {message}
            <button className="text-slate-400" onClick={() => setMessage("")}>ปิด</button>
          </div>
        )}

        <div className="grid gap-3 lg:grid-cols-[280px_1fr]">
          {/* รายการกลุ่มทั้งหมด */}
          <div className={box}>
            <h2 className="mb-3 text-base font-bold">กลุ่มตัวเลือกทั้งหมด</h2>
            {groups.map((g) => (
              <button
                key={g.id}
                className={
                  "mb-2 flex w-full items-start justify-between rounded-lg border px-3 py-2.5 text-left " +
                  (g.id === selectedId ? "border-accent bg-orange-50" : "border-slate-200 bg-white")
                }
                onClick={() => selectGroup(g.id)}
              >
                <div>
                  <strong className={"block text-sm " + (g.id === selectedId ? "text-accent" : "")}>{g.name}</strong>
                  <span className="text-xs text-slate-500">{groupSummary(g)}</span>
                </div>
                <span className="text-xs text-slate-500">{g.options.length} ตัวเลือก</span>
              </button>
            ))}
            <button
              className="mt-1 w-full rounded-full border border-dashed border-accent py-2 text-sm font-semibold text-accent"
              onClick={addGroup}
            >
              + สร้างกลุ่มใหม่
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {/* ตั้งค่ากลุ่ม */}
            <div className={box}>
              <h2 className="mb-3 text-base font-bold">ตั้งค่ากลุ่ม</h2>

              <div className="grid gap-3 md:grid-cols-[1fr_100px_100px]">
                <div>
                  <label className={label}>ชื่อกลุ่มตัวเลือก</label>
                  <input className={input} value={group.name} onChange={(e) => updateGroup({ name: e.target.value })} />
                </div>
                <div>
                  <label className={label}>เลือกอย่างน้อย</label>
                  <input type="number" className={input} value={group.min}
                    onChange={(e) => updateGroup({ min: Number(e.target.value) })} />
                </div>
                <div>
                  <label className={label}>เลือกได้สูงสุด</label>
                  <input type="number" className={input} value={group.max}
                    disabled={group.type === "single"}
                    onChange={(e) => updateGroup({ max: Number(e.target.value) })} />
                </div>
              </div>

              <div className="mt-3 grid gap-3 md:grid-cols-[1fr_216px]">
                <div>
                  <label className={label}>รูปแบบการเลือก</label>
                  <div className="grid grid-cols-2 gap-1 rounded-[10px] bg-slate-100 p-1">
                    <button
                      className={"rounded-lg py-2 text-sm " + (group.type === "single" ? "bg-accent font-bold text-white" : "text-slate-600")}
                      onClick={() => changeType("single")}
                    >
                      เลือก 1 อย่าง
                    </button>
                    <button
                      className={"rounded-lg py-2 text-sm " + (group.type === "multi" ? "bg-accent font-bold text-white" : "text-slate-600")}
                      onClick={() => changeType("multi")}
                    >
                      เลือกได้หลายอย่าง
                    </button>
                  </div>
                </div>
                <div>
                  <label className={label}>บังคับเลือก</label>
                  <div className="flex h-[42px] items-center justify-between rounded-[10px] bg-slate-100 px-3">
                    <span className="text-xs text-slate-500">
                      {group.required ? "ลูกค้าต้องเลือกก่อนสั่ง" : "ลูกค้าข้ามกลุ่มนี้ได้"}
                    </span>
                    <Switch checked={group.required} onChange={() => updateGroup({ required: !group.required })} />
                  </div>
                </div>
              </div>

              <p className="mt-2 text-xs text-slate-400">
                กลุ่มนี้จะแสดงบนหน้าสั่งอาหารของลูกค้า ใต้รายละเอียดเมนู
              </p>
            </div>

            {/* ตัวเลือกในกลุ่ม */}
            <div className={box}>
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-base font-bold">ตัวเลือกในกลุ่ม</h2>
                <span className="text-xs text-slate-400">ส่วนต่างราคาจะถูกบวกเข้ากับราคาเมนู</span>
              </div>

              <div className="overflow-x-auto rounded-lg border border-slate-100">
                <table className="w-full min-w-[560px] border-collapse text-sm">
                  <thead>
                    <tr>
                      <th className={th}>ชื่อตัวเลือก</th>
                      <th className={th}>ส่วนต่างราคา</th>
                      <th className={th + " text-center"}>ค่าเริ่มต้น</th>
                      <th className={th}>สถานะ</th>
                      <th className={th + " text-center"}>ลบ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {group.options.map((option) => (
                      <tr key={option.id}>
                        <td className={td}>{option.name}</td>
                        <td className={td}>{priceText(option.price)}</td>
                        <td className={td + " text-center"}>
                          <input
                            type="radio"
                            className="h-4 w-4 accent-accent"
                            checked={option.isDefault}
                            onClick={() => setDefault(option.id)}
                            readOnly
                          />
                        </td>
                        <td className={td}>
                          {/* กดที่ข้อความเพื่อเปิด/ปิด */}
                          <button
                            className={option.available ? "text-emerald-600" : "text-slate-400"}
                            onClick={() => toggleAvailable(option.id)}
                          >
                            {option.available ? "เปิดใช้งาน" : "ปิดใช้งาน"}
                          </button>
                        </td>
                        <td className={td + " text-center"}>
                          <button className="text-red-600" title="ลบตัวเลือก" onClick={() => removeOption(option.id)}>
                            <TrashIcon />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {group.options.length === 0 && (
                  <p className="p-6 text-center text-sm text-slate-400">ยังไม่มีตัวเลือกในกลุ่มนี้</p>
                )}
              </div>

              {showAdd ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  <input
                    className={input + " flex-1"}
                    placeholder="ชื่อตัวเลือก เช่น ไข่ดาว"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                  />
                  <input
                    type="number"
                    className={input + " w-32"}
                    placeholder="ส่วนต่างราคา"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                  />
                  <button className={btn + " border-accent bg-accent text-white"} onClick={addOption}>
                    เพิ่ม
                  </button>
                  <button className={btn + " border-slate-300 bg-white"} onClick={() => setShowAdd(false)}>
                    ยกเลิก
                  </button>
                </div>
              ) : (
                <button
                  className="mt-3 rounded-full border border-dashed border-accent px-8 py-2 text-sm font-semibold text-accent"
                  onClick={() => setShowAdd(true)}
                >
                  + เพิ่มตัวเลือกในกลุ่ม
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OwnerOptionGroups;
