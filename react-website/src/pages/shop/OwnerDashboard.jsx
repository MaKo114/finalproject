import { useState, useEffect } from "react";
import OwnerTopBar from "../../components/OwnerTopBar";
import shop from "../../mocks/shop";
import data from "../../mocks/ownerDashboard";

const card = "rounded-xl bg-white px-4 py-3.5";
const cardTitle = "flex items-center gap-2 text-base font-bold text-slate-800";

function currentTime() {
  return new Date().toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" });
}

function money(n) {
  return "฿" + n.toLocaleString("en-US");
}

function OwnerDashboard() {
  const [time, setTime] = useState(currentTime());

  useEffect(() => {
    const timer = setInterval(() => setTime(currentTime()), 10000);
    return () => clearInterval(timer);
  }, []);

  let maxAmount = 0;
  let peakHour = data.salesByHour[0];
  data.salesByHour.forEach((row) => {
    if (row.amount > maxAmount) {
      maxAmount = row.amount;
      peakHour = row;
    }
  });

  const topAmount = data.topMenus[0].amount;

  return (
    <div className="shop min-h-screen bg-page font-sans text-slate-900">
      <OwnerTopBar />

      <div className="px-3 pb-6">
        {/* หัวหน้า */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3 px-1">
          <div>
            <h1 className="text-[22px] font-bold">ภาพรวมร้านวันนี้</h1>
            <p className="mt-1 text-[13px] text-slate-500">
              {data.date} · อัปเดตอัตโนมัติทุก 30 วินาที
            </p>
          </div>
          <div className="flex items-center gap-4">
            {shop.isOpen ? (
              <span className="rounded-full bg-emerald-100 px-3.5 py-1.5 text-[13px] font-semibold text-emerald-700">
                ● เปิดรับออเดอร์
              </span>
            ) : (
              <span className="rounded-full bg-red-100 px-3.5 py-1.5 text-[13px] font-semibold text-red-700">
                ● ปิดรับออเดอร์
              </span>
            )}
            <strong className="text-[22px]">{time}</strong>
          </div>
        </div>

        {/* การ์ดตัวเลข 5 ใบ */}
        <div className="mb-3 grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-3 lg:grid-cols-5">
          <div className={card}>
            <span className={cardTitle}><span className="text-blue-500">●</span> รอทำ</span>
            <p className="mt-1"><strong className="text-[28px]">{data.waiting.count}</strong> ออเดอร์</p>
          </div>
          <div className={card}>
            <span className={cardTitle}><span className="text-amber-500">●</span> กำลังทำ</span>
            <p className="mt-1"><strong className="text-[28px]">{data.cooking.count}</strong> ออเดอร์</p>
          </div>
          <div className={card}>
            <span className={cardTitle}><span className="text-emerald-500">●</span> เสร็จแล้ววันนี้</span>
            <p className="mt-1"><strong className="text-[28px]">{data.done.count}</strong> ออเดอร์</p>
          </div>
          <div className={card}>
            <span className={cardTitle}><span className="text-purple-500">●</span> เวลารอเฉลี่ย</span>
            <p className="mt-1"><strong className="text-[28px]">{data.avgWait.minutes}</strong> นาที</p>
          </div>
          <div className={card}>
            <span className={cardTitle}><span className="text-accent">●</span> ยอดขายวันนี้</span>
            <p className="mt-1"><strong className="text-[28px]">{money(data.sales.total)}</strong></p>
          </div>
        </div>

        <div className="grid gap-3 lg:grid-cols-[1fr_340px]">
          {/* กราฟยอดขายตามช่วงเวลา */}
          <div className="rounded-xl bg-white px-[18px] py-4">
            <div className="mb-4 flex justify-between">
              <div>
                <h2 className="text-base font-bold">ยอดขายตามช่วงเวลา</h2>
              </div>
              <div className="text-right">
                <span className="block text-xs text-slate-500">รวมวันนี้</span>
                <strong className="text-xl">{money(data.sales.total)}</strong>
              </div>
            </div>

            {/* แท่งกราฟ: ความสูงเทียบกับชั่วโมงที่ขายมากที่สุด */}
            <div className="flex h-72 items-end gap-2 md:gap-3">
              {data.salesByHour.map((row) => {
                const isPeak = row.hour === peakHour.hour;
                const height = (row.amount / maxAmount) * 100 + "%";
                return (
                  <div key={row.hour} className="flex h-full flex-1 flex-col justify-end text-center">
                    <span className={"mb-1 text-[11px] " + (isPeak ? "font-bold text-accent" : "text-slate-600")}>
                      {money(row.amount)}
                    </span>
                    <div
                      className={"rounded-t-md " + (isPeak ? "bg-accent" : "bg-orange-200")}
                      style={{ height: height }}
                    />
                  </div>
                );
              })}
            </div>
            <div className="mt-2 flex gap-2 md:gap-3">
              {data.salesByHour.map((row) => (
                <span
                  key={row.hour}
                  className={"flex-1 text-center text-xs " + (row.hour === peakHour.hour ? "font-bold" : "text-slate-500")}
                >
                  {row.hour}
                </span>
              ))}
            </div>
          </div>

          {/* เมนูสร้างรายได้สูงสุด */}
          <div className="rounded-xl bg-white px-[18px] py-4">
            <div className="mb-3 flex justify-between">
              <h2 className="text-base font-bold">เมนูสร้างรายได้สูงสุด</h2>
              <span className="text-xs text-slate-500">วันนี้</span>
            </div>

            {data.topMenus.map((menu, index) => (
              <div key={menu.name} className="mb-3 flex items-center gap-3">
                <span
                  className={
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[13px] font-bold " +
                    (index === 0 ? "bg-accent text-white" : "bg-slate-100 text-slate-700")
                  }
                >
                  {index + 1}
                </span>
                <div className="flex-1">
                  <div className="flex justify-between">
                    <div>
                      <strong className="block text-sm">{menu.name}</strong>
                      <span className="text-xs text-slate-500">{menu.qty} {menu.unit}</span>
                    </div>
                    <strong className="text-sm">{money(menu.amount)}</strong>
                  </div>
                  {/* แถบยาวตามยอดเงิน เทียบกับอันดับ 1 */}
                  <div className="mt-1 h-1.5 rounded-full bg-slate-100">
                    <div
                      className={"h-1.5 rounded-full " + (index === 0 ? "bg-accent" : "bg-orange-300")}
                      style={{ width: (menu.amount / topAmount) * 100 + "%" }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default OwnerDashboard;
