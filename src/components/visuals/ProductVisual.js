import KippVisual from "./KippVisual";
import ShopprVisual from "./ShopprVisual";
import SunpayVisual from "./SunpayVisual";

const visuals = { shoppr: ShopprVisual, kipp: KippVisual, sunpay: SunpayVisual };

// Renders the animated visual named in a project's `visual` field.
export default function ProductVisual({ name, className }) {
  const Visual = visuals[name];
  return Visual ? <Visual className={className} /> : null;
}
