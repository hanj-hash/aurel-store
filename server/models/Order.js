const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema(
  {
    id: { type: mongoose.Schema.Types.Mixed, required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    qty: { type: Number, required: true, min: 1 },
    image: { type: String, default: "" },
    isGiftBox: { type: Boolean, default: false },
    subItems: { type: [mongoose.Schema.Types.Mixed], default: null },
    wrapStyle: { type: String, default: null },
    note: { type: String, default: null },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    date: { type: Date, default: Date.now },
    customer: {
      name: { type: String, required: true },
      email: { type: String, required: true },
      phone: { type: String, required: true },
      address: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String, default: "" },
      pincode: { type: String, required: true },
      payment: { type: String, default: "cod" },
    },
    items: { type: [orderItemSchema], required: true },
    subtotal: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    couponCode: { type: String, default: "" },
    shipping: { type: Number, default: 0 },
    giftFee: { type: Number, default: 0 },
    giftWrap: { type: Boolean, default: false },
    giftMessage: { type: String, default: "" },
    total: { type: Number, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
