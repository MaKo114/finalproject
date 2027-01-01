import { useState } from "react";
import ShopTopBar from "../../components/ShopTopBar";
import mockUnclaimed from "../../mocks/unclaimedOrders";

const btn = "rounded-[10px] border px-3.5 py-2.5 text-sm font-bold";
const btnLight = btn + " border-gray-300 bg-white text-slate-800";
const btnOrange = btn + " border-accent bg-accent text-white hover:bg-accent-dark disabled:opacity-50";
const summaryBox = "flex-1 rounded-xl bg-white px-4 py-3";
const th = "bg-slate-100 px-3 py-3 text-left text-[13px] font-bold text-slate-700";
const td = "border-t border-slate-100 px-3 py-3";
const dialogOption = "mb-2 flex cursor-pointer items-center gap-2.5 rounded-[10px] border border-gray-200 p-3";
const dialogLabel = "mb-2 mt-4 text-[13px] font-bold";

const DISPOSALS = [
  { value: "ทิ้ง", detail: "อาหารเสียคุณภาพ ทิ้งแล้ว" },
  { value: "พนักงานนำไปใช้", detail: "พนักงานในร้านนำไปรับประทาน" },
];

function Unclaimed() {
  const [orders, setOrders] = useState(mockUnclaimed);
  const [message, setMessage] = useState("");

  const [closeOrder, setCloseOrder] = useState(null);
  const [disposal, setDisposal] = useState(DISPOSALS[0].value);
  const [note, setNote] = useState("");

  let totalValue = 0;
  let longestWait = 0;
  let longestId = "-";
  let contactedCount = 0;
  orders.forEach((o) => {
    totalValue += o.total;
    if (o.waitMinutes > longestWait) {
      longestWait = o.waitMinutes;
      longestId = o.id;
    }
    if (o.contacted) contactedCount++;
  });

  function markContacted(id) {
    setOrders(orders.map((o) => (o.id === id ? { ...o, contacted: true } : o)));
    setMessage(`บันทึกว่าติดต่อลูกค้า ${id} แล้ว`);
  }

  function notifyAll() {
    setMessage(`ส่งแจ้งเตือนในแอปให้ลูกค้า ${orders.length} คนแล้ว`);
  }

  function openClose(order) {
    setCloseOrder(order);
    setDisposal(DISPOSALS[0].value);
    setNote("");
  }

  function confirmClose() {
    setOrders(orders.filter((o) => o.id !== closeOrder.id));
    setMessage(`ปิด ${closeOrder.id} แล้ว (${disposal}) · สถานะ UNCLAIMED ไม่คืนเงิน`);
    setCloseOrder(null);
  }

  return (
    <div className="shop min-h-screen bg-page font-sans text-slate-900">
      <ShopTopBar />

      <div className="px-3 pb-6">
        {/* หัวหน้า */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white px-[18px] py-3.5">
          <div>
            <h1 className="text-[22px] font-bold">ออเดอร์ที่ลูกค้าไม่มารับ</h1>
            <p className="mt-1 text-[13px] text-slate-500">
              ออเดอร์ที่พร้อมรับเกิน 30 นาทีแล้วยังไม่มีคนมารับ ระบบย้ายมาที่นี่อัตโนมัติ ·
              ถ้าลูกค้ามาสแกน QR ทีหลัง ระบบบันทึก "มารับช้า" ให้เอง
            </p>
          </div>
          <button className={btnOrange} onClick={notifyAll} disabled={orders.length === 0}>
            แจ้งเตือนทั้งหมด
          </button>
        </div>

        {/* แถบเตือน */}
        {orders.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-x-3 gap-y-1 rounded-[10px] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <strong>⚠ ระบบย้ายมาอัตโนมัติ {orders.length} ออเดอร์ (พร้อมรับเกิน 30 นาที)</strong>
            <span className="text-red-600">อาหารอาจเสียคุณภาพ แนะนำให้โทรหาลูกค้าก่อนปิดออเดอร์</span>
          </div>
        )}

        {message && (
          <div className="mb-3 flex items-center justify-between rounded-[10px] bg-navy px-3.5 py-2.5 text-sm text-white">
            {message}
            <button className="text-slate-400" onClick={() => setMessage("")}>ปิด</button>
          </div>
        )}

        {/* ตัวเลขรวม */}
        <div className="mb-3 grid grid-cols-2 gap-2 md:flex md:gap-3">
          <div className={summaryBox}>
            <span className="block text-[13px] text-slate-500">ไม่มารับวันนี้</span>
            <strong className="text-[22px] md:text-[28px]">{orders.length}</strong>
          </div>
          <div className={summaryBox}>
            <span className="block text-[13px] text-slate-500">มูลค่ารวมที่ค้าง</span>
            <strong className="text-[22px] md:text-[28px]">฿{totalValue}</strong>
          </div>
          <div className={summaryBox}>
            <span className="block text-[13px] text-slate-500">รอนานที่สุด</span>
            <strong className="text-[22px] md:text-[28px]">{longestWait} นาที</strong>
            <small className="block text-xs text-slate-500">ออเดอร์ {longestId}</small>
          </div>
          <div className={summaryBox}>
            <span className="block text-[13px] text-slate-500">ติดต่อลูกค้าแล้ว</span>
            <strong className="text-[22px] md:text-[28px]">{contactedCount}</strong>
            <small className="block text-xs text-slate-500">ยังไม่ติดต่อ {orders.length - contactedCount} ราย</small>
          </div>
        </div>

        {/* ตาราง */}
        <div className="rounded-xl bg-white px-[18px] py-4">
          <h2 className="mb-3 text-base font-bold">รายการออเดอร์ที่ยังไม่มีคนรับ</h2>

          {orders.length === 0 ? (
            <p className="p-10 text-center text-slate-500">ไม่มีออเดอร์ที่ค้างรับ</p>
          ) : (
            <div className="overflow-x-auto rounded-lg border border-slate-100">
              <table className="w-full min-w-[760px] border-collapse text-sm">
                <thead>
                  <tr>
                    <th className={th}>ออเดอร์</th>
                    <th className={th}>ลูกค้า</th>
                    <th className={th}>รายการ</th>
                    <th className={th}>ยอด</th>
                    <th className={th}>พร้อมเมื่อ</th>
                    <th className={th}>รอมาแล้ว</th>
                    <th className={th}>จัดการ</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id}>
                      <td className={td}><b>{order.id}</b></td>
                      <td className={td}>
                        {order.customer}
                        <div className="text-xs text-slate-500">{order.phone}</div>
                      </td>
                      <td className={td}>{order.items}</td>
                      <td className={td}>฿{order.total}</td>
                      <td className={td}>{order.readyAt} น.</td>
                      <td className={td + " font-bold text-red-600"}>{order.waitMinutes} นาที</td>
                      <td className={td}>
                        <div className="flex gap-2">
                          {order.contacted ? (
                            <span className="px-2 py-2.5 text-sm font-semibold text-emerald-600">✓ ติดต่อแล้ว</span>
                          ) : (
                            <button className={btnLight} onClick={() => markContacted(order.id)}>
                              ติดต่อแล้ว
                            </button>
                          )}
                          <button className={btnOrange} onClick={() => openClose(order)}>
                            ปิดออเดอร์
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* หน้าต่างปิดออเดอร์ */}
      {closeOrder && (
        <div className="fixed inset-0 flex items-center justify-center bg-slate-900/55 p-4">
          <div className="max-h-[95vh] w-full max-w-[460px] overflow-y-auto rounded-2xl bg-white p-[22px]">
            <h2 className="text-lg font-bold">ปิดออเดอร์ {closeOrder.id}?</h2>
            <p className="mt-2 text-sm text-slate-500">
              ออเดอร์จะเป็นสถานะ UNCLAIMED และไม่คืนเงิน เลือกวิธีจัดการอาหารก่อนปิด ·
              ถ้าลูกค้ามาสแกน QR ทีหลัง ระบบบันทึก "มารับช้า" ให้อัตโนมัติ
            </p>

            <p className={dialogLabel}>วิธีจัดการอาหาร</p>
            {DISPOSALS.map((d) => (
              <label key={d.value} className={dialogOption}>
                <input
                  type="radio"
                  name="disposal"
                  checked={disposal === d.value}
                  onChange={() => setDisposal(d.value)}
                />
                <div>
                  <b>{d.value}</b>
                  <div className="text-xs text-slate-500">{d.detail}</div>
                </div>
              </label>
            ))}

            <p className={dialogLabel}>หมายเหตุ (ไม่บังคับ)</p>
            <input
              className="h-[42px] w-full rounded-[10px] border border-gray-300 px-3 text-sm"
              placeholder="เช่น โทรหาลูกค้าแล้ว 2 ครั้ง ไม่รับสาย"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />

            <div className="mt-5 grid grid-cols-2 gap-2">
              <button className={btnLight} onClick={() => setCloseOrder(null)}>
                ย้อนกลับ
              </button>
              <button className={btn + " border-red-600 bg-red-600 text-white"} onClick={confirmClose}>
                ยืนยันปิดออเดอร์
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Unclaimed;
