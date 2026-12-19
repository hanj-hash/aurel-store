const Order = require("../models/Order");
const Product = require("../models/Product");

const FREE_SHIPPING_ABOVE = 999;
const SHIPPING_FEE = 79;
const GIFT_WRAP_FEE = 79;

const COUPONS = {
  AUREL10: { type: "percent", value: 10, min: 0 },
  GIFT150: { type: "flat", value: 150, min: 1500 },
};

function computeCouponDiscount(rawCode, subtotal) {
  const code = (rawCode || "").trim().toUpperCase();
  const c = COUPONS[code];
  if (!c || subtotal < c.min) return { code: "", discount: 0 };
  const discount =
    c.type === "percent"
      ? Math.round((subtotal * c.value) / 100)
      : Math.min(c.value, subtotal);
  return { code, discount };
}

const getOrders = async (req, res) => {
  try {
    const orders = await Order.find({}).sort({ createdAt: -1 }).limit(30);
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch orders", error: error.message });
  }
};

const createOrder = async (req, res) => {
  try {
    const { customer, items, couponCode, giftWrap, giftMessage } = req.body;
    if (!customer || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Customer details and items are required" });
    }

    // Verify stock and compute authoritative subtotal from DB prices
    let subtotal = 0;
    const stockUpdates = [];

    for (const item of items) {
      const qty = Math.max(1, Number(item.qty) || 1);
      if (item.isGiftBox && Array.isArray(item.subItems)) {
        let rawBox = 0;
        for (const sub of item.subItems) {
          const dbProd = await Product.findOne({ id: Number(sub.id) });
          if (!dbProd) {
            return res.status(404).json({ message: `Product ${sub.id} not found` });
          }
          if (dbProd.stock < qty) {
            return res.status(400).json({ message: `${dbProd.name} is out of stock` });
          }
          rawBox += dbProd.price;
          stockUpdates.push({ id: dbProd.id, qty });
        }
        subtotal += Math.round(rawBox * 0.9) * qty;
      } else {
        const dbProd = await Product.findOne({ id: Number(item.id) });
        if (!dbProd) {
          return res.status(404).json({ message: `Product ${item.id} not found` });
        }
        if (dbProd.stock < qty) {
          return res.status(400).json({ message: `Only ${dbProd.stock} left of ${dbProd.name}` });
        }
        subtotal += dbProd.price * qty;
        stockUpdates.push({ id: dbProd.id, qty });
      }
    }

    const { code: validCode, discount } = computeCouponDiscount(couponCode, subtotal);
    const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_ABOVE ? 0 : SHIPPING_FEE;
    const giftFee = giftWrap ? GIFT_WRAP_FEE : 0;
    const total = Math.max(0, subtotal - discount + shipping + giftFee);

    // Decrement product stock
    for (const upd of stockUpdates) {
      await Product.updateOne(
        { id: upd.id, stock: { $gte: upd.qty } },
        { $inc: { stock: -upd.qty } }
      );
    }

    const order = await Order.create({
      id: `AUR${Date.now().toString().slice(-8)}`,
      date: new Date(),
      customer,
      items,
      subtotal,
      discount,
      couponCode: validCode,
      shipping,
      giftFee,
      giftWrap: Boolean(giftWrap),
      giftMessage: (giftMessage || "").trim(),
      total,
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: "Failed to place order", error: error.message });
  }
};

module.exports = { getOrders, createOrder };
