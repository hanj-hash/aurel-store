import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Gift, MapPin, CreditCard, ShieldCheck } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useProducts } from "../context/ProductContext";
import { formatPrice } from "../data/products";
import { shippingFor } from "../utils/pricing";
import { saveOrder } from "../utils/orders";
import { API_BASE } from "../utils/api";
import Reveal from "../components/Reveal";

const GIFT_WRAP_FEE = 79;
const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
  "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan",
  "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh",
  "Uttarakhand", "West Bengal", "Chandigarh", "Puducherry", "Jammu & Kashmir", "Ladakh",
];

const initial = {
  name: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
  payment: "cod",
  giftWrap: false,
  giftMessage: "",
};

function validateField(name, value) {
  const v = typeof value === "string" ? value.trim() : value;
  switch (name) {
    case "name":
      if (v.length < 2) return "Please enter your full name";
      if (!/^[A-Za-z\s.'-]{2,}$/.test(v)) return "Name should contain letters only";
      return undefined;
    case "email":
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return "Enter a valid email address";
      return undefined;
    case "phone":
      if (!/^[6-9]\d{9}$/.test(v) || /^(\d)\1{9}$/.test(v)) {
        return "Enter a valid 10-digit Indian mobile number (starts with 6–9)";
      }
      return undefined;
    case "pincode":
      if (!/^[1-9]\d{5}$/.test(v) || /^(\d)\1{5}$/.test(v)) {
        return "Enter a valid 6-digit Indian pincode";
      }
      return undefined;
    case "address":
      if (v.length < 10) return "Enter your complete house/flat no., street & area";
      if (!/[A-Za-z]{2,}/.test(v) || v.split(/\s+/).length < 2) {
        return "Please enter a valid street and locality name";
      }
      return undefined;
    case "city":
      if (v.length < 2) return "Enter your city or town";
      if (!/^[A-Za-z\s.-]{2,}$/.test(v)) return "City name should contain letters only";
      return undefined;
    case "state":
      if (!v) return "Please select your state";
      return undefined;
    default:
      return undefined;
  }
}

function validate(f) {
  const e = {};
  for (const key of ["name", "email", "phone", "pincode", "address", "city", "state"]) {
    const err = validateField(key, f[key]);
    if (err) e[key] = err;
  }
  return e;
}

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-terracotta">{error}</span>}
    </label>
  );
}

const inputCls = (err) =>
  `w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition focus:border-sage-dark ${err ? "border-terracotta" : "border-line"
  }`;

export default function Checkout() {
  const { items, subtotal, discount, couponCode } = useCart();
  const { refreshProducts } = useProducts();
  const navigate = useNavigate();
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  if (items.length === 0) return <Navigate to="/cart" replace />;

  const shipping = shippingFor(subtotal);
  const giftFee = form.giftWrap ? GIFT_WRAP_FEE : 0;
  const total = subtotal - discount + shipping + giftFee;

  const change = (e) => {
    const { name, type, checked } = e.target;
    let { value } = e.target;
    if (name === "phone") value = value.replace(/\D/g, "").slice(0, 10);
    if (name === "pincode") value = value.replace(/\D/g, "").slice(0, 6);
    if (name === "name" || name === "city") value = value.replace(/[0-9]/g, "");
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
    if (errors[name]) {
      setErrors((er) => ({ ...er, [name]: validateField(name, value) }));
    }
  };

  const blur = (e) => {
    const { name, value } = e.target;
    const err = validateField(name, value);
    if (err) setErrors((er) => ({ ...er, [name]: err }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSubmitting(true);
    setSubmitError("");

    const payloadItems = items.map((i) => ({
      id: i.id,
      name: i.name,
      price: i.price,
      qty: i.qty,
      image: i.image,
      isGiftBox: Boolean(i.isGiftBox),
      subItems: i.items || null,
      wrapStyle: i.wrapStyle || null,
      note: i.note || null,
    }));

    const customer = { ...form, phone: `+91 ${form.phone}` };

    try {
      const res = await fetch(`${API_BASE}/api/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer,
          items: payloadItems,
          couponCode,
          giftWrap: form.giftWrap,
          giftMessage: form.giftMessage.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitError(data.message || "Unable to place order");
        setSubmitting(false);
        return;
      }
      saveOrder(data);
      refreshProducts();
      navigate("/order-success", { replace: true, state: { order: data, fromCheckout: true } });
    } catch {
      // Fallback to local order if backend is unreachable
      const fallbackOrder = {
        id: `AUR${Date.now().toString().slice(-8)}`,
        date: new Date().toISOString(),
        customer,
        items: payloadItems,
        subtotal,
        discount,
        couponCode,
        shipping,
        giftFee,
        giftWrap: form.giftWrap,
        giftMessage: form.giftMessage.trim(),
        total,
      };
      saveOrder(fallbackOrder);
      navigate("/order-success", { replace: true, state: { order: fallbackOrder, fromCheckout: true } });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      {/* Structured header with 3-step indicator */}
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.2rem] border border-gold/30 bg-gradient-to-br from-sand/85 via-butter/40 to-blush/55 px-6 py-8 md:px-10">
          <div className="float-slower pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full border-2 border-gold/55" />
          <div className="relative flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <p className="mb-1.5 text-xs uppercase tracking-[0.3em] text-olive">Step 02 · Checkout</p>
              <h1 className="text-4xl md:text-5xl">Complete your order</h1>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-ivory/80 px-3 py-1.5 text-warmgrey">1. Bag</span>
              <span className="text-warmgrey">→</span>
              <span className="rounded-full bg-olive px-3.5 py-1.5 font-medium text-ivory">2. Delivery &amp; Gift</span>
              <span className="text-warmgrey">→</span>
              <span className="rounded-full bg-ivory/80 px-3 py-1.5 text-warmgrey">3. Confirmation</span>
            </div>
          </div>
        </div>
      </Reveal>

      <form onSubmit={submit} noValidate className="mt-10 grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {/* 01 Delivery */}
          <section className="rounded-[2rem] border border-beige bg-sand/45 p-6 shadow-sm md:p-7">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sage/20 text-olive">
                <MapPin size={17} />
              </span>
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-sage-dark">Section 01</p>
                <h2 className="text-2xl">Delivery details</h2>
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full name" error={errors.name}>
                <input name="name" autoComplete="name" placeholder="e.g. Ananya Rao" value={form.name} onChange={change} onBlur={blur} className={inputCls(errors.name)} />
              </Field>
              <Field label="Email" error={errors.email}>
                <input name="email" type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={change} onBlur={blur} className={inputCls(errors.email)} />
              </Field>
              <Field label="Mobile number" error={errors.phone}>
                <div className={`flex items-center overflow-hidden rounded-xl border bg-white transition focus-within:border-sage-dark ${errors.phone ? "border-terracotta" : "border-line"}`}>
                  <span className="border-r border-line bg-sand/60 px-3.5 py-3 text-sm font-medium text-charcoal select-none">+91</span>
                  <input
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    autoComplete="tel-national"
                    maxLength={10}
                    placeholder="9876543210"
                    value={form.phone}
                    onChange={change}
                    onBlur={blur}
                    className="w-full bg-transparent px-3.5 py-3 text-sm outline-none"
                  />
                </div>
              </Field>
              <Field label="Pincode" error={errors.pincode}>
                <input
                  name="pincode"
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  autoComplete="postal-code"
                  maxLength={6}
                  placeholder="560038"
                  value={form.pincode}
                  onChange={change}
                  onBlur={blur}
                  className={inputCls(errors.pincode)}
                />
              </Field>
            </div>
            <div className="mt-5 space-y-5">
              <Field label="Address (Flat / House no., Street, Locality)" error={errors.address}>
                <textarea
                  name="address"
                  rows={3}
                  autoComplete="street-address"
                  placeholder="e.g. 14, 12th Main Road, HAL 2nd Stage, Indiranagar"
                  value={form.address}
                  onChange={change}
                  onBlur={blur}
                  className={inputCls(errors.address)}
                />
              </Field>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="City / Town" error={errors.city}>
                  <input name="city" autoComplete="address-level2" placeholder="e.g. Bengaluru" value={form.city} onChange={change} onBlur={blur} className={inputCls(errors.city)} />
                </Field>
                <Field label="State / UT" error={errors.state}>
                  <select
                    name="state"
                    autoComplete="address-level1"
                    value={form.state}
                    onChange={change}
                    onBlur={blur}
                    className={inputCls(errors.state)}
                  >
                    <option value="">Select state</option>
                    {INDIAN_STATES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </Field>
              </div>
            </div>
          </section>

          {/* 02 Gift options */}
          <section className="rounded-[2rem] border border-terracotta/25 bg-blush/45 p-6 shadow-sm md:p-7">
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-terracotta/15 text-terracotta">
                <Gift size={17} />
              </span>
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-terracotta">Section 02</p>
                <h2 className="text-2xl">Gift options</h2>
              </div>
            </div>
            <div className="rounded-2xl border border-line bg-ivory/90 p-5">
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  name="giftWrap"
                  checked={form.giftWrap}
                  onChange={change}
                  className="mt-1 h-4 w-4 accent-[#5E6B4F]"
                />
                <div className="flex-1">
                  <span className="flex items-center gap-2 text-sm font-medium">
                    Add Aurel linen-paper gift wrap (+{formatPrice(GIFT_WRAP_FEE)})
                  </span>
                  <span className="mt-0.5 block text-xs text-warmgrey">
                    Wrapped in textured cream paper with sage twine and a printed card.
                  </span>
                </div>
              </label>

              {form.giftWrap && (
                <div className="mt-4">
                  <label className="mb-1.5 block text-xs uppercase tracking-wider text-warmgrey">
                    Gift message (optional)
                  </label>
                  <textarea
                    name="giftMessage"
                    rows={2}
                    maxLength={160}
                    value={form.giftMessage}
                    onChange={change}
                    placeholder="Write a short note to include on the card..."
                    className={inputCls(false)}
                  />
                </div>
              )}
            </div>
          </section>

          {/* 03 Payment */}
          <section className="rounded-[2rem] border border-gold/35 bg-butter/40 p-6 shadow-sm md:p-7">
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-butter text-olive">
                <CreditCard size={17} />
              </span>
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-olive">Section 03</p>
                <h2 className="text-2xl">Payment</h2>
              </div>
            </div>
            <div className="space-y-3">
              {[
                { id: "cod", label: "Cash on delivery" },
                { id: "upi", label: "UPI" },
                { id: "card", label: "Credit or debit card" },
              ].map((p) => (
                <label
                  key={p.id}
                  className={`flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3.5 text-sm transition ${
                    form.payment === p.id ? "border-olive bg-sand/40 font-medium" : "border-line bg-ivory/40 hover:border-sage-dark"
                  }`}
                >
                  <input type="radio" name="payment" value={p.id} checked={form.payment === p.id} onChange={change} className="accent-[#5E6B4F]" />
                  {p.label}
                </label>
              ))}
              <p className="flex items-center gap-1.5 pt-1 text-xs text-warmgrey">
                <ShieldCheck size={14} className="text-olive" /> This is a demo store. No real payment is taken.
              </p>
            </div>
          </section>
        </div>

        <aside className="h-fit rounded-[2rem] border border-gold/35 bg-sand/80 p-6 shadow-sm lg:sticky lg:top-28">
          <h2 className="border-b border-beige pb-4 text-2xl">Your order</h2>
          <ul className="mt-4 space-y-3">
            {items.map((i) => (
              <li key={i.id} className="flex items-center gap-3 text-sm">
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-line bg-ivory">
                  <img src={i.image} alt="" onError={(e) => { e.currentTarget.style.visibility = "hidden"; }} className="h-full w-full object-cover" />
                </div>
                <span className="flex-1">{i.name} × {i.qty}</span>
                <span>{formatPrice(i.price * i.qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-5 space-y-3 border-t border-beige pt-4 text-sm">
            <div className="flex justify-between"><dt className="text-warmgrey">Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
            {discount > 0 && (
              <div className="flex justify-between text-olive"><dt>Discount ({couponCode})</dt><dd>-{formatPrice(discount)}</dd></div>
            )}
            <div className="flex justify-between"><dt className="text-warmgrey">Delivery</dt><dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd></div>
            {giftFee > 0 && (
              <div className="flex justify-between text-terracotta"><dt>Gift wrap</dt><dd>{formatPrice(giftFee)}</dd></div>
            )}
            <div className="flex justify-between border-t border-beige pt-3 text-base font-medium">
              <dt>Total</dt><dd className="font-display text-2xl">{formatPrice(total)}</dd>
            </div>
          </dl>
          {submitError && (
            <p className="mt-4 rounded-xl bg-blush/70 px-3.5 py-2.5 text-xs text-terracotta">
              {submitError}
            </p>
          )}
          <button
            type="submit"
            disabled={submitting}
            className="mt-6 w-full cursor-pointer rounded-full bg-olive py-3.5 text-sm font-medium text-ivory shadow-md shadow-olive/20 transition hover:bg-sage-dark disabled:opacity-60"
          >
            {submitting ? "Placing order..." : "Place order"}
          </button>
          <Link to="/cart" className="mt-3 block text-center text-sm text-warmgrey underline hover:text-charcoal">Back to cart</Link>
        </aside>
      </form>
    </div>
  );
}