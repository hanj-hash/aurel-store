import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../data/products";
import { shippingFor } from "../utils/pricing";

const initial = { name: "", email: "", phone: "", address: "", city: "", pincode: "", payment: "cod" };

function validate(f) {
  const e = {};
  if (f.name.trim().length < 2) e.name = "Please enter your full name";
  if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Enter a valid email address";
  if (!/^[6-9]\d{9}$/.test(f.phone)) e.phone = "Enter a valid 10-digit mobile number";
  if (f.address.trim().length < 10) e.address = "Please enter your full address";
  if (f.city.trim().length < 2) e.city = "Enter your city";
  if (!/^\d{6}$/.test(f.pincode)) e.pincode = "Enter a valid 6-digit pincode";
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
  `w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition focus:border-sage-dark ${
    err ? "border-terracotta" : "border-line"
  }`;

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});

  if (items.length === 0) return <Navigate to="/cart" replace />;

  const shipping = shippingFor(subtotal);
  const total = subtotal + shipping;

  const change = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const submit = (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const order = {
      id: `AUR${Date.now().toString().slice(-8)}`,
      date: new Date().toISOString(),
      customer: form,
      items: items.map((i) => ({ id: i.id, name: i.name, price: i.price, qty: i.qty, image: i.image })),
      subtotal,
      shipping,
      total,
    };
    try { localStorage.setItem("aurel-last-order", JSON.stringify(order)); } catch { /* ignore */ }
    navigate("/order-success", { replace: true });
    clearCart();
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <h1 className="text-4xl">Checkout</h1>

      <form onSubmit={submit} noValidate className="mt-8 grid gap-10 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <h2 className="text-2xl">Delivery details</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Full name" error={errors.name}>
              <input name="name" value={form.name} onChange={change} className={inputCls(errors.name)} />
            </Field>
            <Field label="Email" error={errors.email}>
              <input name="email" type="email" value={form.email} onChange={change} className={inputCls(errors.email)} />
            </Field>
            <Field label="Mobile number" error={errors.phone}>
              <input name="phone" inputMode="numeric" maxLength={10} value={form.phone} onChange={change} className={inputCls(errors.phone)} />
            </Field>
            <Field label="Pincode" error={errors.pincode}>
              <input name="pincode" inputMode="numeric" maxLength={6} value={form.pincode} onChange={change} className={inputCls(errors.pincode)} />
            </Field>
          </div>
          <Field label="Address" error={errors.address}>
            <textarea name="address" rows={3} value={form.address} onChange={change} className={inputCls(errors.address)} />
          </Field>
          <Field label="City" error={errors.city}>
            <input name="city" value={form.city} onChange={change} className={inputCls(errors.city)} />
          </Field>

          <h2 className="pt-4 text-2xl">Payment</h2>
          <div className="space-y-3">
            {[
              { id: "cod", label: "Cash on delivery" },
              { id: "upi", label: "UPI" },
              { id: "card", label: "Credit or debit card" },
            ].map((p) => (
              <label key={p.id} className={`flex cursor-pointer items-center gap-3 rounded-xl border bg-white px-4 py-3 text-sm ${form.payment === p.id ? "border-sage-dark" : "border-line"}`}>
                <input type="radio" name="payment" value={p.id} checked={form.payment === p.id} onChange={change} className="accent-[#6F8068]" />
                {p.label}
              </label>
            ))}
            <p className="text-xs text-warmgrey">This is a demo store. No real payment is taken.</p>
          </div>
        </div>

        <aside className="h-fit rounded-2xl border border-line bg-white p-6">
          <h2 className="text-2xl">Your order</h2>
          <ul className="mt-4 space-y-3">
            {items.map((i) => (
              <li key={i.id} className="flex items-center gap-3 text-sm">
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-sand">
                  <img src={i.image} alt="" onError={(e) => { e.currentTarget.style.visibility = "hidden"; }} className="h-full w-full object-cover" />
                </div>
                <span className="flex-1">{i.name} × {i.qty}</span>
                <span>{formatPrice(i.price * i.qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-5 space-y-3 border-t border-line pt-4 text-sm">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
            <div className="flex justify-between"><dt>Delivery</dt><dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd></div>
            <div className="flex justify-between border-t border-line pt-3 text-base font-medium">
              <dt>Total</dt><dd>{formatPrice(total)}</dd>
            </div>
          </dl>
          <button type="submit" className="mt-6 w-full rounded-full bg-sage-dark py-3 text-sm text-white transition hover:bg-olive">
            Place order
          </button>
          <Link to="/cart" className="mt-3 block text-center text-sm text-warmgrey underline">Back to cart</Link>
        </aside>
      </form>
    </div>
  );
}