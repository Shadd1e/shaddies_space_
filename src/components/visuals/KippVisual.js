"use client";

import useLoopStep, { appear } from "./useLoopStep";

const row = "grid grid-cols-[1.3fr_1fr_auto] items-center gap-1.5 rounded-lg px-2 py-1.5 transition-colors duration-500";
const badge = "rounded-full px-2 py-0.5 text-[10.5px] font-semibold";

// Plan §5.6: voice note → agent reply → third booking row becomes the new guest,
// highlights, and flips "On hold" → "Confirmed". Restarts.
export default function KippVisual({ className = "" }) {
  const [ref, step] = useLoopStep({ max: 9, interval: 1300, final: 5 });
  const s = Math.min(step, 5);
  const isNew = s >= 3;
  const paid = s >= 4;
  const highlight = s >= 3 && s <= 4;

  return (
    <div
      ref={ref}
      role="img"
      aria-label="KippBooking: a guest voice note on Instagram is transcribed, the AI agent offers and holds a room, and the hotel dashboard lists bookings from Instagram, WhatsApp and Messenger"
      className={`relative flex h-[380px] flex-wrap content-start justify-center gap-3 overflow-hidden bg-kipp-milk px-4 pb-4 pt-11 font-dm text-kipp-ink ${className}`}
    >
      <div className="absolute left-[18px] top-3.5 text-base font-bold tracking-[-0.02em]">
        kipp<span className="text-kipp-mint-dark">.</span>
        <span className="ml-1.5 text-xs font-medium tracking-normal text-[#4f6159]">booking</span>
      </div>

      <div className="flex max-w-[420px] flex-[1_1_260px] flex-col gap-[7px] rounded-[14px] border border-[#e6e0d2] bg-white p-2.5 text-[11.5px] leading-snug">
        <span className="text-[10.5px] font-semibold text-[#4f6159]">Instagram DM · Ada O.</span>
        <div className={`flex max-w-[88%] flex-col gap-[3px] self-start rounded-[10px_10px_10px_2px] bg-[#f2efe7] px-[9px] py-[7px] ${appear(s >= 1)}`}>
          <span className="flex items-center gap-1.5 font-semibold">
            <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" className="fill-kipp-mint-dark">
              <path d="M8 5v14l11-7z" />
            </svg>
            Voice note · 0:14
          </span>
          <span className="italic text-[#4f6159]">&ldquo;Do you have a room this weekend? Two of us.&rdquo;</span>
        </div>
        <div className={`max-w-[88%] self-end rounded-[10px_10px_2px_10px] bg-kipp-mint px-[9px] py-[7px] ${appear(s >= 2)}`}>
          Yes! Our Deluxe Room is free Friday to Sunday at ₦45,000 a night. Shall I hold it for you?
        </div>
      </div>

      <div className="flex max-w-[520px] flex-[1_1_260px] flex-col gap-1.5 rounded-[14px] border border-[#e6e0d2] bg-white p-2.5 text-[11.5px]">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold">Bookings</span>
          <span className="text-[10.5px] text-[#4f6159]">This weekend</span>
        </div>
        <div className={`${row} bg-[#faf8f3]`}>
          <span><strong className="font-semibold">Deluxe 204</strong> · Ada O.</span>
          <span className="text-[#4f6159]">2 nights · IG</span>
          <span className={`${badge} bg-kipp-mint text-kipp-on-mint`}>Confirmed</span>
        </div>
        <div className={`${row} bg-[#faf8f3]`}>
          <span><strong className="font-semibold">Standard 112</strong> · Tunde B.</span>
          <span className="text-[#4f6159]">1 night · WA</span>
          <span className={`${badge} bg-[#fbe9c8] text-[#7a4d00]`}>Awaiting pay</span>
        </div>
        <div className={`${row} ${highlight ? "bg-[#e4f6ee]" : "bg-[#faf8f3]"}`}>
          <span><strong className="font-semibold">Suite 301</strong> · {isNew ? "Ada O." : "Ngozi E."}</span>
          <span className="text-[#4f6159]">{isNew ? "2 nights · IG" : "3 nights · FB"}</span>
          {paid ? (
            <span className={`${badge} bg-kipp-mint text-kipp-on-mint`}>Confirmed</span>
          ) : (
            <span className={`${badge} bg-[#e8e4da] text-[#3d4a44]`}>On hold</span>
          )}
        </div>
      </div>
    </div>
  );
}
