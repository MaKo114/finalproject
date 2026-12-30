import { useState } from "react";
import ShopTopBar from "../../components/ShopTopBar";
import mockOrders from "../../mocks/orders";

// เหตุผลที่ร้านยกเลิกได้ (ลูกค้ายกเลิกเองไม่ได้หลังจ่ายเงินแล้ว)
const CANCEL_REASONS = ["วัตถุดิบหมด", "ทำอาหารผิด/เสีย", "อื่น ๆ"];

// สีหัวการ์ดตามเวลาที่รอ: เขียว < 5 นาที, ส้ม 5–10 นาที, แดง > 10 นาที
function headColor(minutes) {
  if (minutes > 10) return "bg-red-600";
  if (minutes >= 5) return "bg-amber-500";
  return "bg-green-600";
}

function waitLabel(minutes) {
  if (minutes > 10) return `เกินเวลา ${minutes - 10} นาที`;
  if (minutes >= 5) return "ใกล้เกินเวลา";
  return "ใหม่";
}

// class ที่ใช้ซ้ำหลายที่ในหน้านี้
const btn = "rounded-[10px] border px-3.5 py-3 text-sm font-bold";
const summaryBox = "rounded-xl bg-white px-4 py-3";
const dialogOption = "mb-2 flex cursor-pointer items-center gap-2.5 rounded-[10px] border border-gray-200 p-3";

function KitchenQueue() {
  const [orders, setOrders] = useState(mockOrders);
  const [message, setMessage] = useState("");

  // ออเดอร์ที่กำลังเปิดหน้าต่างยกเลิก / ของหมด (null = ไม่ได้เปิด)
  const [cancelOrder, setCancelOrder] = useState(null);
  const [cancelReason, setCancelReason] = useState(CANCEL_REASONS[0]);
  const [stockOrder, setStockOrder] = useState(null);
  const [stockItem, setStockItem] = useState("");

  // นับจำนวนที่กด "เสร็จแล้ว" ในหน้านี้ (ยังไม่ต่อหลังบ้าน เลยเริ่มที่ 0)
  const [doneCount, setDoneCount] = useState(0);

  // ตัวเลขสรุป
  const lateOrders = orders.filter((o) => o.waitMinutes > 10);
  let dishCount = 0;
  orders.forEach((o) => {
    o.items.forEach((item) => {
      dishCount += item.qty;
    });
  });

  // กด "เสร็จแล้ว" → เอาออกจากคิวครัว (ต่อไปจะไปอยู่หน้ารอรับ)
  function finishOrder(id) {
    setOrders(orders.filter((o) => o.id !== id));
    setDoneCount(doneCount + 1);
    setMessage(`${id} เสร็จแล้ว · ย้ายไปหน้ารอรับ`);
  }

  function removeOrder(id) {
    setOrders(orders.filter((o) => o.id !== id));
  }

  function openCancel(order) {
    setCancelOrder(order);
    setCancelReason(CANCEL_REASONS[0]);
  }

  function confirmCancel() {
    removeOrder(cancelOrder.id);
    setMessage(`ยกเลิก ${cancelOrder.id} แล้ว (${cancelReason}) · คืนเงินให้ลูกค้าอัตโนมัติ`);
    setCancelOrder(null);
  }

  function openOutOfStock(order) {
    setStockOrder(order);
    setStockItem(order.items[0].name);
  }

  function confirmOutOfStock() {
    removeOrder(stockOrder.id);
    setMessage(`ปิดเมนู "${stockItem}" แล้ว และยกเลิก ${stockOrder.id} · คืนเงินให้ลูกค้าอัตโนมัติ`);
    setStockOrder(null);
  }

  return (
    <div className="shop min-h-screen bg-page font-sans text-slate-900">
      <ShopTopBar />

      <div className="px-3 pb-6">
        {/* ตัวเลขสรุป */}
        <div className="mb-3 grid grid-cols-3 gap-2 md:gap-3">
          <div className={summaryBox}>
            <span className="block text-[13px] text-slate-500">รอทำในคิว</span>
            <strong className="text-[22px] md:text-[28px]">{orders.length}</strong>
            <small className="block text-xs text-slate-500">ออเดอร์ · {dishCount} จาน</small>
          </div>
          <div className={summaryBox + (lateOrders.length > 0 ? " bg-red-50 ring-1 ring-red-200" : "")}>
            <span className="block text-[13px] text-slate-500">เกินเวลา</span>
            <strong className="text-[22px] text-red-600 md:text-[28px]">{lateOrders.length}</strong>
            <small className="block text-xs text-slate-500">เกิน 10 นาที</small>
          </div>
          <div className={summaryBox}>
            <span className="block text-[13px] text-slate-500">เสร็จแล้ววันนี้</span>
            <strong className="text-[22px] text-green-600 md:text-[28px]">{doneCount}</strong>
          </div>
        </div>

        {/* คำอธิบายสี */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
          <span>เรียง: รอนานสุดก่อน · กด "เสร็จแล้ว" เมื่ออาหารพร้อม</span>
          <div className="flex gap-3">
            <span><span className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-green-600"></span>ใหม่ &lt; 5 นาที</span>
            <span><span className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-amber-500"></span>ใกล้เกิน 5–10 นาที</span>
            <span><span className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-red-600"></span>เกินเวลา &gt; 10 นาที</span>
          </div>
        </div>

        {/* ข้อความแจ้งผล */}
        {message && (
          <div className="mb-3 flex items-center justify-between rounded-[10px] bg-navy px-3.5 py-2.5 text-sm text-white">
            {message}
            <button className="text-slate-400" onClick={() => setMessage("")}>ปิด</button>
          </div>
        )}

        {orders.length === 0 && (
          <p className="rounded-xl bg-white p-10 text-center text-slate-500">ไม่มีออเดอร์ในคิว</p>
        )}

        {/* การ์ดออเดอร์ */}
        <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-3">
          {orders.map((order) => (
            <div key={order.id} className="flex flex-col overflow-hidden rounded-xl bg-white">
              {/* สีหัวการ์ดตามเวลาที่รอ */}
              <div className={"flex items-center justify-between px-4 py-3 text-white " + headColor(order.waitMinutes)}>
                <div>
                  <strong className="block text-[30px] font-extrabold leading-tight">{order.id}</strong>
                  <small className="text-xs">{waitLabel(order.waitMinutes)}</small>
                </div>
                <div className="text-right">
                  <span className="block text-lg font-extrabold">รอ {order.waitMinutes} นาที</span>
                  <small className="text-xs">สั่งเมื่อ {order.time} น.</small>
                </div>
              </div>

              <div className="flex-1 px-4 py-2.5">
                <div className="text-[13px] text-slate-500">{order.customer}</div>

                <ul className="mt-2.5 list-none">
                  {order.items.map((item) => (
                    <li key={item.name} className="mb-2 text-[17px] font-semibold">
                      <b>{item.qty}×</b> {item.name}
                      {item.note && <div className="mt-1 text-[13px] text-amber-700">หมายเหตุ: {item.note}</div>}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-2 border-t border-dashed border-gray-200 px-4 py-3">
                <button className={btn + " border-red-300 bg-white text-red-600"} onClick={() => openCancel(order)}>
                  ยกเลิก
                </button>
                <button className={btn + " border-amber-400 bg-white text-amber-700"} onClick={() => openOutOfStock(order)}>
                  ของหมด
                </button>
                <button className={btn + " flex-1 border-transparent bg-green-600 text-white"} onClick={() => finishOrder(order.id)}>
                  ✓ เสร็จแล้ว
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* หน้าต่างยกเลิกออเดอร์ */}
      {cancelOrder && (
        <div className="fixed inset-0 flex items-center justify-center bg-slate-900/55 p-4">
          <div className="w-full max-w-[420px] rounded-2xl bg-white p-[22px]">
            <h2 className="text-[22px] font-bold">ยกเลิกออเดอร์ {cancelOrder.id}?</h2>
            <p className="mt-1 text-slate-500">{cancelOrder.customer}</p>

            <p className="mb-2 mt-4 font-bold">เหตุผลที่ยกเลิก</p>
            {CANCEL_REASONS.map((reason) => (
              <label key={reason} className={dialogOption}>
                <input
                  type="radio"
                  name="reason"
                  checked={cancelReason === reason}
                  onChange={() => setCancelReason(reason)}
                />
                {reason}
              </label>
            ))}

            <p className="mt-3 rounded-[10px] bg-red-50 px-3 py-2.5 text-[13px] text-red-600">
              ระบบจะคืนเงินเต็มจำนวนให้ลูกค้าอัตโนมัติ · ยกเลิกแล้วย้อนกลับไม่ได้
            </p>

            <div className="mt-[18px] flex gap-2.5">
              <button className={btn + " flex-1 border-slate-300 bg-white"} onClick={() => setCancelOrder(null)}>
                ไม่ยกเลิก
              </button>
              <button className={btn + " flex-1 border-transparent bg-red-600 text-white"} onClick={confirmCancel}>
                ยืนยันยกเลิก
              </button>
            </div>
          </div>
        </div>
      )}

      {/* หน้าต่างแจ้งของหมด */}
      {stockOrder && (
        <div className="fixed inset-0 flex items-center justify-center bg-slate-900/55 p-4">
          <div className="w-full max-w-[420px] rounded-2xl bg-white p-[22px]">
            <h2 className="text-[22px] font-bold">แจ้งของหมด · {stockOrder.id}</h2>
            <p className="mb-2 mt-4 font-bold">เมนูไหนหมด?</p>
            {stockOrder.items.map((item) => (
              <label key={item.name} className={dialogOption}>
                <input
                  type="radio"
                  name="stock"
                  checked={stockItem === item.name}
                  onChange={() => setStockItem(item.name)}
                />
                {item.name}
              </label>
            ))}

            <p className="mt-3 rounded-[10px] bg-red-50 px-3 py-2.5 text-[13px] text-red-600">
              ระบบจะปิดเมนูนี้ชั่วคราว และยกเลิกออเดอร์พร้อมคืนเงินให้ลูกค้าอัตโนมัติ
            </p>

            <div className="mt-[18px] flex gap-2.5">
              <button className={btn + " flex-1 border-slate-300 bg-white"} onClick={() => setStockOrder(null)}>
                ย้อนกลับ
              </button>
              <button className={btn + " flex-1 border-transparent bg-red-600 text-white"} onClick={confirmOutOfStock}>
                ยืนยัน
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default KitchenQueue;
