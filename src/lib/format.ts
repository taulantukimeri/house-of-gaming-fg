export const euro = (n: number) => `${n.toFixed(2)} €`;

export const discountOf = (p: { price: number; msrp: number | null }) =>
  p.msrp && p.msrp > p.price ? Math.round((1 - p.price / p.msrp) * 100) : 0;

export const FREE_SHIPPING_OVER = 150;
export const shippingFor = (subtotal: number) => (subtotal > FREE_SHIPPING_OVER ? 0 : 12);
