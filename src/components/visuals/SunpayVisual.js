"use client";

import useLoopStep, { appear } from "./useLoopStep";

const BALANCE = 24500;

const actions = [
  { label: "Add Money", path: "M12 5v14M5 12h14" },
  { label: "Transfer", path: "M7 17L17 7M9 7h8v8" },
  { label: "Airtime", rect: true, path: "M11 18h2" },
  { label: "Data", path: "M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0", dot: true },
];

const activity = [
  { label: "Electricity", amount: "−₦5,000" },
  { label: "Airtime", amount: "−₦2,000" },
  { label: "Transfer received", amount: "+₦5,000", credit: true },
];

// Plan §5.6: balance counts up ₦0 → ₦24,500.00 (ease-out), then three activity rows fade in. Restarts.
export default function SunpayVisual({ className = "" }) {
  // 80ms ticks: 20 ticks of count-up, rows at 26/32/38, loop at 90.
  const [ref, t] = useLoopStep({ max: 90, interval: 80, final: 40 });
  const k = Math.min(t, 20) / 20;
  const amount = Math.round(BALANCE * (1 - Math.pow(1 - k, 3)));

  return (
    <div
      ref={ref}
      role="img"
      aria-label="SunPay: the app home screen with a Sun Balance, quick actions for Add Money, Transfer, Airtime and Data, and recent activity"
      className={`relative flex h-[380px] items-center justify-center overflow-hidden bg-[radial-gradient(110%_90%_at_50%_0%,#3a2606_0%,#0b0806_70%)] p-5 font-inter ${className}`}
    >
      <div className="absolute left-[18px] top-4 flex items-center gap-2 text-sm font-bold text-[#fff7e8]">
        <span className="h-3 w-3 rounded-full bg-sunpay-gold shadow-[0_0_0_3px_rgba(245,166,35,0.25)]" />
        SunPay
      </div>
      <div className="mt-[30px] flex h-[330px] w-[236px] flex-col gap-3.5 rounded-[30px] border border-sunpay-gold/30 bg-sunpay-black px-4 py-[18px] shadow-[0_20px_40px_rgba(0,0,0,0.5)]">
        <div className="flex flex-col gap-0.5 rounded-[18px] bg-[linear-gradient(140deg,#F5A623,#c97d0b)] p-3.5 text-sunpay-brown">
          <span className="text-[11px] font-semibold opacity-[.85]">Sun Balance</span>
          <span className="text-2xl font-bold tabular-nums tracking-[-0.02em]">
            ₦{amount.toLocaleString("en-NG")}.00
          </span>
          <span className="text-[11px] font-semibold">24,500 SunCredits</span>
        </div>
        <div className="grid grid-cols-4 gap-1.5 text-center text-[10px] text-[#d6d0c4]">
          {actions.map((a) => (
            <div key={a.label} className="flex flex-col items-center gap-[5px]">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-sunpay-gold/30 bg-sunpay-brown">
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F5A623" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {a.rect && <rect x="7" y="2" width="10" height="20" rx="2" />}
                  <path d={a.path} />
                  {a.dot && <circle cx="12" cy="19.5" r="0.8" fill="#F5A623" />}
                </svg>
              </span>
              {a.label}
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-[11px] font-semibold text-[#fff7e8]">Recent Activity</span>
          {activity.map((row, i) => (
            <div
              key={row.label}
              className={`flex justify-between rounded-[10px] bg-[#120e0a] px-2.5 py-2 text-[11px] text-[#d6d0c4] ${appear(t >= 20 + (i + 1) * 6)}`}
            >
              <span>{row.label}</span>
              <span className={`font-semibold ${row.credit ? "text-sunpay-gold" : "text-[#fff7e8]"}`}>{row.amount}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
