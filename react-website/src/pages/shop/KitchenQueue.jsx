import { useState } from "react";
import ShopTopBar from "../../components/ShopTopBar";
import mockOrders from "../../mocks/orders";
import "./KitchenQueue.css";

// เหตุผลที่ร้านยกเลิกได้ (ลูกค้ายกเลิกเองไม่ได้หลังจ่ายเงินแล้ว)
const CANCEL_REASONS = ["วัตถุดิบหมด", "ทำอาหารผิด/เสีย", "อื่น ๆ"];

function KitchenQueue() {
  const [orders, setOrders] = useState(mockOrders);
  const [message, setMessage] = useState("");

  // ออเดอร์ที่กำลังเปิดหน้าต่างยกเลิก / ของหมด (null = ไม่ได้เปิด)
  const [cancelOrder, setCancelOrder] = useState(null);
  const [cancelReason, setCancelReason] = useState(CANCEL_REASONS[0]);
  const [stockOrder, setStockOrder] = useState(null);
  const [stockItem, setStockItem] = useState("");

  const newCount = orders.filter((o) => o.status === "new").length;
  const cookingCount = orders.filter((o) => o.status === "cooking").length;

  // กด "เริ่มทำ" → เปลี่ยนสถานะเป็นกำลังทำ
  function startCooking(id) {
    setOrders(orders.map((o) => (o.id === id ? { ...o, status: "cooking" } : o)));
  }

  // กด "เสร็จแล้ว" → เอาออกจากคิวครัว (ต่อไปจะไปอยู่หน้ารอรับ)
  function finishOrder(id) {
    setOrders(orders.filter((o) => o.id !== id));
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
    <div className="kitchen">
      <ShopTopBar />

      <div className="kitchen__content">
        {/* ตัวเลขสรุป */}
        <div className="kitchen__summary">
          <div className="summary-box">
            <span>รอทำ</span>
            <strong>{newCount}</strong>
          </div>
          <div className="summary-box">
            <span>กำลังทำ</span>
            <strong>{cookingCount}</strong>
          </div>
          <div className="summary-box">
            <span>ทั้งหมดในคิว</span>
            <strong>{orders.length}</strong>
          </div>
        </div>

        {message && (
          <div className="kitchen__message">
            {message}
            <button onClick={() => setMessage("")}>ปิด</button>
          </div>
        )}

        {orders.length === 0 && <p className="kitchen__empty">ไม่มีออเดอร์ในคิว</p>}

        {/* การ์ดออเดอร์ */}
        <div className="kitchen__grid">
          {orders.map((order) => (
            <div key={order.id} className={`order-card order-card--${order.status}`}>
              <div className="order-card__head">
                <strong>{order.id}</strong>
                <div className="order-card__time">
                  <span>{order.time}</span>
                  <small>รอ {order.waitMinutes} นาที</small>
                </div>
              </div>

              <div className="order-card__body">
                <div className="order-card__customer">
                  <span>{order.customer}</span>
                  <span className="order-card__status">
                    {order.status === "new" ? "รอทำ" : "กำลังทำ"}
                  </span>
                </div>

                <ul className="order-card__items">
                  {order.items.map((item) => (
                    <li key={item.name}>
                      <b>{item.qty}×</b> {item.name}
                      {item.note && <div className="order-card__note">หมายเหตุ: {item.note}</div>}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="order-card__buttons">
                <button className="btn btn--cancel" onClick={() => openCancel(order)}>
                  ยกเลิก
                </button>
                <button className="btn btn--stock" onClick={() => openOutOfStock(order)}>
                  ของหมด
                </button>
                {order.status === "new" ? (
                  <button className="btn btn--start" onClick={() => startCooking(order.id)}>
                    เริ่มทำ
                  </button>
                ) : (
                  <button className="btn btn--done" onClick={() => finishOrder(order.id)}>
                    เสร็จแล้ว
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* หน้าต่างยกเลิกออเดอร์ */}
      {cancelOrder && (
        <div className="dialog-bg">
          <div className="dialog">
            <h2>ยกเลิกออเดอร์ {cancelOrder.id}?</h2>
            <p className="dialog__text">{cancelOrder.customer}</p>

            <p className="dialog__label">เหตุผลที่ยกเลิก</p>
            {CANCEL_REASONS.map((reason) => (
              <label key={reason} className="dialog__option">
                <input
                  type="radio"
                  name="reason"
                  checked={cancelReason === reason}
                  onChange={() => setCancelReason(reason)}
                />
                {reason}
              </label>
            ))}

            <p className="dialog__warning">
              ระบบจะคืนเงินเต็มจำนวนให้ลูกค้าอัตโนมัติ · ยกเลิกแล้วย้อนกลับไม่ได้
            </p>

            <div className="dialog__buttons">
              <button className="btn btn--light" onClick={() => setCancelOrder(null)}>
                ไม่ยกเลิก
              </button>
              <button className="btn btn--danger" onClick={confirmCancel}>
                ยืนยันยกเลิก
              </button>
            </div>
          </div>
        </div>
      )}

      {/* หน้าต่างแจ้งของหมด */}
      {stockOrder && (
        <div className="dialog-bg">
          <div className="dialog">
            <h2>แจ้งของหมด · {stockOrder.id}</h2>
            <p className="dialog__label">เมนูไหนหมด?</p>
            {stockOrder.items.map((item) => (
              <label key={item.name} className="dialog__option">
                <input
                  type="radio"
                  name="stock"
                  checked={stockItem === item.name}
                  onChange={() => setStockItem(item.name)}
                />
                {item.name}
              </label>
            ))}

            <p className="dialog__warning">
              ระบบจะปิดเมนูนี้ชั่วคราว และยกเลิกออเดอร์พร้อมคืนเงินให้ลูกค้าอัตโนมัติ
            </p>

            <div className="dialog__buttons">
              <button className="btn btn--light" onClick={() => setStockOrder(null)}>
                ย้อนกลับ
              </button>
              <button className="btn btn--danger" onClick={confirmOutOfStock}>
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
