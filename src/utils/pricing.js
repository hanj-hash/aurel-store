export const FREE_SHIPPING_ABOVE = 999;
export const SHIPPING_FEE = 79;
export const shippingFor = (subtotal) =>
  subtotal === 0 || subtotal >= FREE_SHIPPING_ABOVE ? 0 : SHIPPING_FEE;