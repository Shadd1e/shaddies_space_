"use client";

import useLoopStep, { appear } from "./useLoopStep";

const bubbleOut = "max-w-[80%] self-end rounded-[10px_10px_2px_10px] bg-shoppr-bubble px-2.5 py-[7px] text-[#e9edef]";
const bubbleIn = "max-w-[86%] self-start rounded-[10px_10px_10px_2px] bg-shoppr-panel px-2.5 py-2 text-[#e9edef]";

// Plan §5.6: messages appear one by one (~1.1s) and the loop restarts.
export default function ShopprVisual({ className = "" }) {
  const [ref, step] = useLoopStep({ max: 10, interval: 1100, final: 6 });
  const s = Math.min(step, 5);

  return (
    <div
      ref={ref}
      role="img"
      aria-label="ShopprHQ: a WhatsApp chat where the store bot sends a menu, builds an order, suggests a drink and confirms payment"
      className={`relative flex h-[380px] items-center justify-center overflow-hidden bg-[radial-gradient(120%_90%_at_50%_0%,#0f3b26_0%,#07140d_70%)] p-5 font-jakarta ${className}`}
    >
      <div className="absolute left-[18px] top-4 flex items-center gap-2 text-sm font-bold text-[#e9edef]">
        <span className="h-2.5 w-2.5 rounded-full bg-shoppr-green" />
        ShopprHQ
      </div>
      <div className="mt-[18px] w-full max-w-[300px] overflow-hidden rounded-[18px] border border-shoppr-green/25 bg-shoppr-chat shadow-[0_20px_40px_rgba(0,0,0,0.45)]">
        <div className="flex items-center gap-2.5 bg-shoppr-panel px-3.5 py-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-shoppr-green text-xs font-bold text-[#07140d]">SK</span>
          <div className="flex flex-col">
            <span className="text-[13px] font-semibold text-[#e9edef]">Spice Kitchen</span>
            <span className="text-[11px] text-[#8fa3ad]">online · replies instantly</span>
          </div>
        </div>
        <div className="flex flex-col gap-[7px] p-3 text-xs leading-snug">
          <div className={`${bubbleOut} ${appear(s >= 1)}`}>hi, what do you have today?</div>
          <div className={`${bubbleIn} flex flex-col gap-[3px] ${appear(s >= 2)}`}>
            <span>Today&rsquo;s menu:</span>
            <span className="text-[#b8c7cf]">Jollof rice — ₦2,500</span>
            <span className="text-[#b8c7cf]">Fried rice — ₦2,500</span>
            <span className="text-[#b8c7cf]">Grilled chicken — ₦1,800</span>
          </div>
          <div className={`${bubbleOut} ${appear(s >= 3)}`}>2 jelo rice and chicken</div>
          <div className={`${bubbleIn} ${appear(s >= 4)}`}>
            2× Jollof rice + Grilled chicken = ₦6,800. Add a chilled drink for ₦500?
          </div>
          <div
            className={`mt-1 self-center rounded-full border border-shoppr-green/35 bg-shoppr-green/15 px-2.5 py-[5px] text-[11px] font-semibold text-[#7ee2a8] ${appear(s >= 5)}`}
          >
            Payment confirmed · Out for delivery
          </div>
        </div>
      </div>
    </div>
  );
}
