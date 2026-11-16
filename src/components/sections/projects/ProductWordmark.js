// Product brand wordmarks for case-study headers (brand colours/fonts from plan §4).
export default function ProductWordmark({ name }) {
  if (name === "kipp") {
    // No logo yet: wordmark "kipp." + small "booking"
    return (
      <div className="inline-flex items-baseline gap-2 rounded-xl bg-kipp-milk px-4 py-2 font-dm text-xl font-bold tracking-[-0.02em] text-kipp-ink">
        <span>
          kipp<span className="text-kipp-mint-dark">.</span>
        </span>
        <span className="text-sm font-medium tracking-normal text-[#4f6159]">booking</span>
      </div>
    );
  }
  if (name === "shoppr") {
    return (
      <div className="inline-flex items-center gap-2.5 rounded-xl border border-shoppr-green/30 bg-shoppr-chat px-4 py-2 font-jakarta text-xl font-bold text-[#e9edef]">
        <span className="h-3 w-3 rounded-full bg-shoppr-green" />
        ShopprHQ
      </div>
    );
  }
  if (name === "sunpay") {
    return (
      <div className="inline-flex items-center gap-2.5 rounded-xl border border-sunpay-gold/30 bg-sunpay-black px-4 py-2 font-inter text-xl font-bold text-[#fff7e8]">
        <span className="h-3 w-3 rounded-full bg-sunpay-gold shadow-[0_0_0_3px_rgba(245,166,35,0.25)]" />
        SunPay
      </div>
    );
  }
  return null;
}
