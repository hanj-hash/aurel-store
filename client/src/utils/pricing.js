export const FREE_SHIPPING_ABOVE = 999;
export const SHIPPING_FEE = 79;

export const shippingFor = (subtotal) =>
  subtotal === 0 || subtotal >= FREE_SHIPPING_ABOVE ? 0 : SHIPPING_FEE;

export const COUPONS = {
  AUREL10: { type: "percent", value: 10, min: 0, label: "10% off your order" },
  GIFT150: { type: "flat", value: 150, min: 1500, label: "₹150 off orders above ₹1,500" },
};

export function couponDiscount(code, subtotal) {
  const c = COUPONS[code];
  if (!c || subtotal < c.min) return 0;
  return c.type === "percent" ? Math.round((subtotal * c.value) / 100) : Math.min(c.value, subtotal);
}

export function checkCoupon(raw, subtotal) {
  const code = (raw || "").trim().toUpperCase();
  const c = COUPONS[code];
  if (!code) return { ok: false, message: "Enter a coupon code" };
  if (!c) return { ok: false, message: "That code isn't valid" };
  if (subtotal < c.min) return { ok: false, message: `Add items worth ₹${c.min.toLocaleString("en-IN")} to use this code` };
  return { ok: true, code, message: `${code} applied: ${c.label}` };
}