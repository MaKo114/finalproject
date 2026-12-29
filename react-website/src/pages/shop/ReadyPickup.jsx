import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ShopTopBar from "../../components/ShopTopBar";
import mockReadyOrders from "../../mocks/readyOrders";
import "./KitchenQueue.css";
import "./ReadyPickup.css";

// รอนานเกินกี่นาทีถึงขึ้นสีแดง
const LATE_MINUTES = 10;

function ReadyPickup() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState(mockReadyOrders);
  const [message, setMessage] = useState("");

  // ออเดอร์ที่เปิดหน้าต่าง QR อยู่ (null = ไม่ได้เปิด)
  const [qrOrder, setQrOrder] = useState(null);
  // true = กำลังอยู่ในหน้าต่าง "ส่งมอบโดยไม่สแกน"
  const [manualMode, setManualMode] = useState(false);
  const [checkQueue, setCheckQueue] = useState(false);
  const [checkName, setCheckName] = useState(false);

  function openQr(order) {
    setQrOrder(order);
    setManualMode(false);
    setCheckQueue(false);
    setCheckName(false);
  }

  function closeDialog() {
    setQrOrder(null);
  }

  // ส่งมอบเสร็จ → เอาออกจากหน้ารอรับ
  function handOver(text) {
    setOrders(orders.filter((o) => o.id !== qrOrder.id));
    setMessage(text);
    setQrOrder(null);
  }

  function waitText(minutes) {
    if (minutes === 0) return "เพิ่งเสร็จ";
    return `รอ ${minutes} นาที`;
  }

  return (
    <div className="kitchen">
      <ShopTopBar />

      <div className="kitchen__content">
        {/* หัวหน้า */}
        <div className="pickup__header">
          <div>
            <h1>รอลูกค้ามารับ</h1>
            <p>
              แตะการ์ดเพื่อแสดง QR รับอาหาร ให้ลูกค้าสแกนด้วยแอป · ครบ 30 นาทีแล้วยังไม่มีคนรับ
              ระบบย้ายไปหน้า "ไม่มารับ" อัตโนมัติ
            </p>
          </div>
          <div className="pickup__header-right">
            <span className="pickup__count">{orders.length} ออเดอร์</span>
            <button className="btn btn--orange" onClick={() => navigate("/shop/menu")}>
              จัดการสต็อกด่วน
            </button>
          </div>
        </div>

        {message && (
          <div className="kitchen__message">
            {message}
            <button onClick={() => setMessage("")}>ปิด</button>
          </div>
        )}

        {orders.length === 0 && <p className="kitchen__empty">ไม่มีออเดอร์ที่รอรับ</p>}

        {/* การ์ดออเดอร์ */}
        <div className="pickup__grid">
          {orders.map((order) => {
            const isLate = order.waitMinutes >= LATE_MINUTES;
            return (
              <button
                key={order.id}
                className={isLate ? "pickup-card pickup-card--late" : "pickup-card"}
                onClick={() => openQr(order)}
              >
                <div className="pickup-card__top">
                  <strong>{order.id}</strong>
                  <span className="pickup-card__wait">{waitText(order.waitMinutes)}</span>
                </div>
                <p className="pickup-card__info">
                  {order.customer} · พร้อมเมื่อ {order.readyAt} น.
                </p>
                <div className="pickup-card__items">
                  {order.items.map((item) => (
                    <p key={item}>{item}</p>
                  ))}
                </div>
                <p className="pickup-card__hint">แตะการ์ดเพื่อแสดง QR รับอาหาร</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* หน้าต่าง QR รับอาหาร */}
      {qrOrder && !manualMode && (
        <div className="dialog-bg">
          <div className="dialog pickup-dialog">
            <h2>QR รับอาหาร</h2>
            <p className="pickup-dialog__queue">{qrOrder.id}</p>
            <p className="dialog__text">
              {qrOrder.customer} · พร้อมเมื่อ {qrOrder.readyAt} น.
            </p>
            <p>{qrOrder.items.join(", ")}</p>

            {/* ภาพ QR จริงจะมาจากหลังบ้านภายหลัง ตอนนี้ใช้กล่อง X แทนรูป */}
            <div className="pickup-dialog__qr"></div>

            <p className="pickup-dialog__status">● รอลูกค้าสแกน...</p>
            <p className="dialog__text">
              ให้ลูกค้าเปิดแอป KMITL Food Court แล้วสแกน QR นี้
              เมื่อสแกนสำเร็จ ออเดอร์จะปิดเป็น "รับแล้ว" อัตโนมัติ
            </p>

            <button className="btn btn--outline-orange pickup-dialog__full" onClick={() => setManualMode(true)}>
              ส่งมอบโดยไม่สแกน (ตรวจเลขคิวเอง)
            </button>
            <button className="btn btn--light pickup-dialog__full" onClick={closeDialog}>
              ปิด
            </button>

            {/* ปุ่มทดสอบ: ยังไม่มีแอปลูกค้าจริงมาสแกน */}
            <button className="pickup-dialog__test" onClick={() => handOver(`${qrOrder.id} ลูกค้าสแกนรับอาหารแล้ว`)}>
              (ทดสอบ) จำลองว่าลูกค้าสแกนแล้ว
            </button>
          </div>
        </div>
      )}

      {/* หน้าต่างส่งมอบโดยไม่สแกน */}
      {qrOrder && manualMode && (
        <div className="dialog-bg">
          <div className="dialog pickup-dialog">
            <h2>ส่งมอบโดยไม่สแกน</h2>
            <p className="pickup-dialog__queue">{qrOrder.id}</p>
            <p className="dialog__text">{qrOrder.customer} · {qrOrder.items.join(", ")}</p>
            <p className="dialog__text">
              ใช้เมื่อมือถือลูกค้าแบตหมดหรือกล้องเสีย ให้ตรวจข้อมูลกับลูกค้าก่อนส่งมอบ
            </p>

            <p className="dialog__label">ตรวจก่อนส่งมอบ</p>
            <label className="dialog__option">
              <input type="checkbox" checked={checkQueue} onChange={(e) => setCheckQueue(e.target.checked)} />
              ลูกค้าบอกเลขคิว {qrOrder.id} ตรงกัน
            </label>
            <label className="dialog__option">
              <input type="checkbox" checked={checkName} onChange={(e) => setCheckName(e.target.checked)} />
              ชื่อตรงกับ {qrOrder.customer}
            </label>

            <p className="pickup-dialog__note">
              ระบบบันทึกว่า "ส่งมอบโดยพนักงาน" พร้อมชื่อพนักงานและเวลาไว้ในประวัติออเดอร์
            </p>

            <div className="dialog__buttons">
              <button className="btn btn--light" onClick={() => setManualMode(false)}>
                ← กลับไปหน้า QR
              </button>
              <button
                className="btn btn--done"
                disabled={!checkQueue || !checkName}
                onClick={() => handOver(`${qrOrder.id} ส่งมอบแล้ว (ไม่สแกน)`)}
              >
                ยืนยันส่งมอบ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ReadyPickup;
