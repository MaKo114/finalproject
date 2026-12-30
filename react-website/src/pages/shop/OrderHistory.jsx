import { useState } from "react";
import ShopTopBar from "../../components/ShopTopBar";
import mockHistory from "../../mocks/orderHistory";

const summaryBox = "flex-1 rounded-xl bg-white px-4 py-3";
const th = "bg-slate-100 px-3 py-3 text-left text-[13px] font-bold text-slate-700";
const td = "border-t border-slate-100 px-3 py-3";

function chipClass(active) {
  const base = "rounded-full border px-4 py-2 text-[13px] font-semibold";
  if (active) return base + " border-accent bg-accent text-white";
  return base + " border-slate-300 bg-white text-slate-700";
}

function OrderHistory() {
  const [filter, setFilter] = useState("all"); // all / done / cancelled
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const totalCount = mockHistory.length;
  const cancelledCount = mockHistory.filter((o) => o.status === "cancelled").length;
  const cancelPercent = ((cancelledCount / totalCount) * 100).toFixed(1);

  const list = mockHistory.filter((order) => {
    if (filter !== "all" && order.status !== filter) return false;
    if (search !== "" && !order.id.includes(search) && !order.items.includes(search)) return false;
    return true;
  });

  return (
    <div className="shop min-h-screen bg-page font-sans text-slate-900">
      <ShopTopBar />

      <div className="px-3 pb-6">
        {/* หัวหน้า */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white px-[18px] py-3.5">
          <div>
            <h1 className="text-[22px] font-bold">ประวัติออเดอร์</h1>
            <p className="mt-1 text-[13px] text-slate-500">
              ดูย้อนหลังได้อย่างเดียว ยอดขายรวมดูได้เฉพาะเจ้าของร้าน
            </p>
          </div>
          {/* ช่วงวันที่: ตอนนี้แสดงอย่างเดียว ยังไม่มีตัวเลือกวัน */}
          <span className="rounded-full border border-slate-900 px-5 py-2 text-sm">1 - 18 ก.ย. 2568</span>
        </div>

        {/* ตัวเลขสรุป */}
        <div className="mb-3 flex gap-2 md:gap-3">
          <div className={summaryBox}>
            <span className="block text-[13px] text-slate-500">ออเดอร์ทั้งหมด</span>
            <strong className="text-[22px] md:text-[28px]">{totalCount}</strong>
          </div>
          <div className={summaryBox}>
            <span className="block text-[13px] text-slate-500">ยกเลิก</span>
            <strong className="text-[22px] md:text-[28px]">{cancelledCount}</strong>
            <small className="block text-xs text-slate-500">{cancelPercent}% ของออเดอร์ทั้งหมด</small>
          </div>
        </div>

        {message && (
          <div className="mb-3 flex items-center justify-between rounded-[10px] bg-navy px-3.5 py-2.5 text-sm text-white">
            {message}
            <button className="text-slate-400" onClick={() => setMessage("")}>ปิด</button>
          </div>
        )}

        <div className="rounded-xl bg-white px-[18px] py-4">
          {/* ปุ่มกรอง + ช่องค้นหา */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2">
              <button className={chipClass(filter === "all")} onClick={() => setFilter("all")}>ทั้งหมด</button>
              <button className={chipClass(filter === "done")} onClick={() => setFilter("done")}>สำเร็จ</button>
              <button className={chipClass(filter === "cancelled")} onClick={() => setFilter("cancelled")}>ยกเลิก</button>
            </div>
            <input
              className="h-[42px] w-full rounded-full bg-[#eef0f2] px-4 text-sm md:w-72"
              placeholder="ค้นหาเลขออเดอร์หรือเมนู"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {list.length === 0 ? (
            <p className="p-10 text-center text-slate-500">ไม่พบออเดอร์</p>
          ) : (
            // จอแคบให้เลื่อนตารางซ้าย-ขวาได้
            <div className="overflow-x-auto rounded-lg border border-slate-100">
              <table className="w-full min-w-[720px] border-collapse text-sm">
                <thead>
                  <tr>
                    <th className={th}>เลขออเดอร์</th>
                    <th className={th}>เวลา</th>
                    <th className={th}>รายการอาหาร</th>
                    <th className={th}>ยอดรวม</th>
                    <th className={th}>ช่องทางชำระ</th>
                    <th className={th}>สถานะ</th>
                    <th className={th}></th>
                  </tr>
                </thead>
                <tbody>
                  {list.map((order) => (
                    <tr key={order.id}>
                      <td className={td + " font-semibold"}>{order.id}</td>
                      <td className={td + " text-slate-500"}>{order.time}</td>
                      <td className={td}>{order.items}</td>
                      <td className={td + " font-bold"}>฿{order.total}</td>
                      <td className={td + " text-slate-500"}>{order.payment}</td>
                      <td className={td + " font-semibold " + (order.status === "done" ? "text-emerald-500" : "text-red-600")}>
                        {order.status === "done" ? "สำเร็จ" : "ยกเลิก"}
                      </td>
                      <td className={td}>
                        <button
                          className="font-semibold text-accent"
                          onClick={() => setMessage(`ยังไม่มีหน้ารายละเอียดของ ${order.id}`)}
                        >
                          ดู
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default OrderHistory;
