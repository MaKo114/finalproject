import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ShopTopBar from "../../components/ShopTopBar";
import mockReadyOrders from "../../mocks/readyOrders";

// รอนานเกิน สีแดง
const LATE_MINUTES = 10;

const btn = "rounded-[10px] border px-3.5 py-3 text-sm font-bold";
const dialogOption = "mb-2 flex cursor-pointer items-center gap-2.5 rounded-[10px] border border-gray-200 p-3";

function ReadyPickup() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState(mockReadyOrders);

  // ออเดอร์ที่เปิดหน้าต่าง QR อยู่ (null = ไม่ได้เปิด)
  const [qrOrder, setQrOrder] = useState(null);

  // true = กำลังอยู่ในหน้าต่าง "ส่งมอบโดยไม่สแกน"
  const [manualMode, setManualMode] = useState(false);
  const [checkQueue, setCheckQueue] = useState(false);
  const [checkName, setCheckName] = useState(false);

  // หน้าต่างยืนยันหลังส่งมอบ: { order, manual } (null = ไม่ได้เปิด)
  const [doneInfo, setDoneInfo] = useState(null);

  function openQr(order) {
    setQrOrder(order);
    setManualMode(false);
    setCheckQueue(false);
    setCheckName(false);
  }

  function closeDialog() {
    setQrOrder(null);
  }

  // ส่งมอบเสร็จ เอาออกจากหน้ารอรับ แล้วเปิดหน้าต่างยืนยัน
  function handOver(manual) {
    setOrders(orders.filter((o) => o.id !== qrOrder.id));
    setDoneInfo({ order: qrOrder, manual: manual });
    setQrOrder(null);
  }

  function waitText(minutes) {
    if (minutes === 0) return "เพิ่งเสร็จ";
    return `รอ ${minutes} นาที`;
  }

  return (
    <div className="shop min-h-screen bg-page font-sans text-slate-900">
      <ShopTopBar />

      <div className="px-3 pb-6">
        {/* หัวหน้า */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white px-[18px] py-3.5">
          <div>
            <h1 className="text-[22px] font-bold">รอลูกค้ามารับ</h1>
            <p className="mt-1 text-[13px] text-slate-500">
              แตะการ์ดเพื่อแสดง QR รับอาหาร ให้ลูกค้าสแกนด้วยแอป · ครบ 30 นาทีแล้วยังไม่มีคนรับ
              ระบบย้ายไปหน้า "ไม่มารับ" อัตโนมัติ
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="rounded-lg bg-green-50 px-3.5 py-2 text-sm font-bold text-green-700">
              {orders.length} ออเดอร์
            </span>
            <button className={btn + " border-transparent bg-accent text-white"} onClick={() => navigate("/shop/menu")}>
              จัดการสต็อกด่วน
            </button>
          </div>
        </div>

        {orders.length === 0 && (
          <p className="rounded-xl bg-white p-10 text-center text-slate-500">ไม่มีออเดอร์ที่รอรับ</p>
        )}

        {/* การ์ดออเดอร์ */}
        <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-3">
          {orders.map((order) => {
            const isLate = order.waitMinutes >= LATE_MINUTES;
            return (
              <button
                key={order.id}
                className={
                  "flex flex-col rounded-xl border-2 px-[18px] py-3.5 text-left " +
                  (isLate ? "border-red-500 bg-red-50" : "border-transparent bg-white")
                }
                onClick={() => openQr(order)}
              >
                <div className="flex items-start justify-between">
                  <strong className="text-[40px] font-extrabold leading-tight">{order.id}</strong>
                  <span
                    className={
                      "mt-2 rounded-md px-2.5 py-0.5 text-xs font-bold " +
                      (isLate ? "bg-red-100 text-red-600" : "bg-slate-100 text-slate-600")
                    }
                  >
                    {waitText(order.waitMinutes)}
                  </span>
                </div>
                <p className="text-[13px] text-slate-500">
                  {order.customer} · พร้อมเมื่อ {order.readyAt} น.
                </p>
                <div className="mt-2.5 border-t border-gray-200 pt-2.5">
                  {order.items.map((item) => (
                    <p key={item} className="mb-1 text-base font-semibold">{item}</p>
                  ))}
                </div>
                <p className="mt-auto pt-3 text-center text-xs text-slate-400">แตะการ์ดเพื่อแสดง QR รับอาหาร</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* หน้าต่าง QR รับอาหาร */}
      {qrOrder && !manualMode && (
        <div className="fixed inset-0 flex items-center justify-center bg-slate-900/55 p-4">
          <div className="max-h-[95vh] w-full max-w-[460px] overflow-y-auto rounded-2xl bg-white p-[22px] text-center">
            <h2 className="text-xl font-bold">QR รับอาหาร</h2>
            <p className="text-5xl font-extrabold leading-tight">{qrOrder.id}</p>
            <p className="mt-1 text-slate-500">
              {qrOrder.customer} · พร้อมเมื่อ {qrOrder.readyAt} น.
            </p>
            <p className="mt-2">{qrOrder.items.join(", ")}</p>

            {/* ภาพ QR */}
            <div className="mx-auto my-3.5 h-[200px] w-[200px] rounded-lg border-2 border-slate-400 bg-slate-50 bg-[linear-gradient(to_top_right,transparent_calc(50%-1px),#94a3b8_50%,transparent_calc(50%+1px)),linear-gradient(to_bottom_right,transparent_calc(50%-1px),#94a3b8_50%,transparent_calc(50%+1px))]"></div>

            <p className="mx-auto w-fit rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700">● รอลูกค้าสแกน...</p>
            <p className="mt-2 text-slate-500">
              ให้ลูกค้าเปิดแอป KMITL Food Court แล้วสแกน QR นี้
              เมื่อสแกนสำเร็จ ออเดอร์จะปิดเป็น "รับแล้ว" อัตโนมัติ
            </p>

            <button className={btn + " mt-2.5 w-full border-accent bg-orange-50 text-accent"} onClick={() => setManualMode(true)}>
              ส่งมอบโดยไม่สแกน (ตรวจเลขคิวเอง)
            </button>
            <button className={btn + " mt-2.5 w-full border-slate-300 bg-white"} onClick={closeDialog}>
              ปิด
            </button>

            {/* ปุ่มทดสอบ: ยังไม่มีแอปลูกค้าจริงมาสแกน */}
            <button
              className="mt-3 text-xs text-slate-400 underline"
              onClick={() => handOver(false)}
            >
              (ทดสอบ) จำลองว่าลูกค้าสแกนแล้ว
            </button>
          </div>
        </div>
      )}

      {/* หน้าต่างส่งมอบโดยไม่สแกน */}
      {qrOrder && manualMode && (
        <div className="fixed inset-0 flex items-center justify-center bg-slate-900/55 p-4">
          <div className="max-h-[95vh] w-full max-w-[460px] overflow-y-auto rounded-2xl bg-white p-[22px] text-center">
            <h2 className="text-xl font-bold">ส่งมอบโดยไม่สแกน</h2>
            <p className="text-5xl font-extrabold leading-tight">{qrOrder.id}</p>
            <p className="mt-1 text-slate-500">{qrOrder.customer} · {qrOrder.items.join(", ")}</p>
            <p className="mt-1 text-slate-500">
              ใช้เมื่อมือถือลูกค้าแบตหมดหรือกล้องเสีย ให้ตรวจข้อมูลกับลูกค้าก่อนส่งมอบ
            </p>

            <p className="mb-2 mt-4 text-left font-bold">ตรวจก่อนส่งมอบ</p>
            <label className={dialogOption + " text-left"}>
              <input type="checkbox" checked={checkQueue} onChange={(e) => setCheckQueue(e.target.checked)} />
              ลูกค้าบอกเลขคิว {qrOrder.id} ตรงกัน
            </label>
            <label className={dialogOption + " text-left"}>
              <input type="checkbox" checked={checkName} onChange={(e) => setCheckName(e.target.checked)} />
              ชื่อตรงกับ {qrOrder.customer}
            </label>

            <p className="mt-2 rounded-[10px] bg-blue-50 px-3 py-2.5 text-left text-xs text-blue-700">
              ระบบบันทึกว่า "ส่งมอบโดยพนักงาน" พร้อมชื่อพนักงานและเวลาไว้ในประวัติออเดอร์
            </p>

            <div className="mt-[18px] flex gap-2.5">
              <button className={btn + " flex-1 border-slate-300 bg-white"} onClick={() => setManualMode(false)}>
                ← กลับไปหน้า QR
              </button>
              <button
                className={btn + " flex-1 border-transparent bg-green-600 text-white disabled:opacity-40"}
                disabled={!checkQueue || !checkName}
                onClick={() => handOver(true)}
              >
                ยืนยันส่งมอบ
              </button>
            </div>
          </div>
        </div>
      )}

      {/* หน้าต่างยืนยันหลังส่งมอบ */}
      {doneInfo && (
        <div className="fixed inset-0 flex items-center justify-center bg-slate-900/55 p-4">
          <div className="w-full max-w-[460px] rounded-2xl bg-white p-[22px] text-center">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-500 text-3xl font-bold text-white">
              ✓
            </div>
            <h2 className="mt-3 text-xl font-bold">
              {doneInfo.manual ? "ส่งมอบแล้ว (ไม่สแกน)" : "ส่งมอบอาหารแล้ว"}
            </h2>
            <p className="text-6xl font-extrabold leading-tight">{doneInfo.order.id}</p>
            <p className="mt-1 text-slate-500">
              {doneInfo.order.customer} · {doneInfo.order.items.join(", ")}
            </p>
            <p className="mt-2 text-sm font-semibold text-emerald-600">
              {doneInfo.manual
                ? "ส่งมอบโดยพนักงาน (ไม่สแกน) · ระบบบันทึกเป็น COMPLETED แล้ว"
                : "ระบบเปลี่ยนสถานะเป็น COMPLETED ให้อัตโนมัติ"}
            </p>
            <button
              className="mt-4 w-full rounded-[10px] bg-emerald-600 py-3 text-base font-bold text-white"
              onClick={() => setDoneInfo(null)}
            >
              ตกลง
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ReadyPickup;
