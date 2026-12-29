import { useState } from "react";
import ShopTopBar from "../../components/ShopTopBar";
import mockUnclaimed from "../../mocks/unclaimedOrders";
import "./KitchenQueue.css";
import "./Unclaimed.css";

// วิธีจัดการอาหารก่อนปิดออเดอร์ ("มารับช้า" ไม่ต้องเลือก ระบบบันทึกเองเมื่อลูกค้ามาสแกนทีหลัง)
const DISPOSALS = [
  { value: "ทิ้ง", detail: "อาหารเสียคุณภาพ ทิ้งแล้ว" },
  { value: "พนักงานนำไปใช้", detail: "พนักงานในร้านนำไปรับประทาน" },
];

function Unclaimed() {
  const [orders, setOrders] = useState(mockUnclaimed);
  const [message, setMessage] = useState("");

  // ออเดอร์ที่เปิดหน้าต่างปิดออเดอร์อยู่ (null = ไม่ได้เปิด)
  const [closeOrder, setCloseOrder] = useState(null);
  const [disposal, setDisposal] = useState(DISPOSALS[0].value);
  const [note, setNote] = useState("");

  // ตัวเลขสรุป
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
    <div className="kitchen">
      <ShopTopBar />

      <div className="kitchen__content">
        {/* หัวหน้า */}
        <div className="pickup__header">
          <div>
            <h1>ออเดอร์ที่ลูกค้าไม่มารับ</h1>
            <p>
              ออเดอร์ที่พร้อมรับเกิน 30 นาทีแล้วยังไม่มีคนมารับ ระบบย้ายมาที่นี่อัตโนมัติ ·
              ถ้าลูกค้ามาสแกน QR ทีหลัง ระบบบันทึก "มารับช้า" ให้เอง
            </p>
          </div>
          <button className="btn btn--orange" onClick={notifyAll} disabled={orders.length === 0}>
            แจ้งเตือนทั้งหมด
          </button>
        </div>

        {/* แถบเตือน */}
        {orders.length > 0 && (
          <div className="unclaimed__alert">
            <strong>⚠ ระบบย้ายมาอัตโนมัติ {orders.length} ออเดอร์ (พร้อมรับเกิน 30 นาที)</strong>
            <span>อาหารอาจเสียคุณภาพ แนะนำให้โทรหาลูกค้าก่อนปิดออเดอร์</span>
          </div>
        )}

        {message && (
          <div className="kitchen__message">
            {message}
            <button onClick={() => setMessage("")}>ปิด</button>
          </div>
        )}

        {/* ตัวเลขสรุป */}
        <div className="kitchen__summary">
          <div className="summary-box">
            <span>ไม่มารับวันนี้</span>
            <strong>{orders.length}</strong>
          </div>
          <div className="summary-box">
            <span>มูลค่ารวมที่ค้าง</span>
            <strong>฿{totalValue}</strong>
          </div>
          <div className="summary-box">
            <span>รอนานที่สุด</span>
            <strong>{longestWait} นาที</strong>
            <small className="unclaimed__sub">ออเดอร์ {longestId}</small>
          </div>
          <div className="summary-box">
            <span>ติดต่อลูกค้าแล้ว</span>
            <strong>{contactedCount}</strong>
            <small className="unclaimed__sub">ยังไม่ติดต่อ {orders.length - contactedCount} ราย</small>
          </div>
        </div>

        {/* ตาราง */}
        <div className="unclaimed__panel">
          <h2>รายการออเดอร์ที่ยังไม่มีคนรับ</h2>

          {orders.length === 0 ? (
            <p className="kitchen__empty">ไม่มีออเดอร์ที่ค้างรับ</p>
          ) : (
            <div className="unclaimed__table-wrap">
              <table className="unclaimed__table">
                <thead>
                  <tr>
                    <th>ออเดอร์</th>
                    <th>ลูกค้า</th>
                    <th>รายการ</th>
                    <th>ยอด</th>
                    <th>พร้อมเมื่อ</th>
                    <th>รอมาแล้ว</th>
                    <th>จัดการ</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id}>
                      <td><b>{order.id}</b></td>
                      <td>
                        {order.customer}
                        <div className="unclaimed__phone">{order.phone}</div>
                      </td>
                      <td>{order.items}</td>
                      <td>฿{order.total}</td>
                      <td>{order.readyAt} น.</td>
                      <td className="unclaimed__wait">{order.waitMinutes} นาที</td>
                      <td>
                        <div className="unclaimed__actions">
                          {order.contacted ? (
                            <span className="unclaimed__contacted">✓ ติดต่อแล้ว</span>
                          ) : (
                            <button className="btn btn--light" onClick={() => markContacted(order.id)}>
                              ติดต่อแล้ว
                            </button>
                          )}
                          <button className="btn btn--orange" onClick={() => openClose(order)}>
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
        <div className="dialog-bg">
          <div className="dialog">
            <h2>ปิดออเดอร์ {closeOrder.id}?</h2>
            <p className="dialog__text">
              ออเดอร์จะเป็นสถานะ UNCLAIMED และไม่คืนเงิน เลือกวิธีจัดการอาหารก่อนปิด ·
              ถ้าลูกค้ามาสแกน QR ทีหลัง ระบบบันทึก "มารับช้า" ให้อัตโนมัติ
            </p>

            <p className="dialog__label">วิธีจัดการอาหาร</p>
            {DISPOSALS.map((d) => (
              <label key={d.value} className="dialog__option">
                <input
                  type="radio"
                  name="disposal"
                  checked={disposal === d.value}
                  onChange={() => setDisposal(d.value)}
                />
                <div>
                  <b>{d.value}</b>
                  <div className="unclaimed__phone">{d.detail}</div>
                </div>
              </label>
            ))}

            <p className="dialog__label">หมายเหตุ (ไม่บังคับ)</p>
            <input
              className="unclaimed__input"
              placeholder="เช่น โทรหาลูกค้าแล้ว 2 ครั้ง ไม่รับสาย"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />

            <div className="dialog__buttons">
              <button className="btn btn--light" onClick={() => setCloseOrder(null)}>
                ย้อนกลับ
              </button>
              <button className="btn btn--danger" onClick={confirmClose}>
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
