import { useState } from "react";
import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, ShoppingBag, Truck, Tag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../data/products";
import { shippingFor, FREE_SHIPPING_ABOVE } from "../utils/pricing";
import Reveal from "../components/Reveal";

export default function Cart() {
  const { items, subtotal, setQty, removeItem, couponCode, discount, applyCoupon, removeCoupon } = useCart();
  const [input, setInput] = useState("");
  const [msg, setMsg] = useState(null);
  const shipping = shippingFor(subtotal);
  const total = subtotal - discount + shipping;
  const remaining = Math.max(0, FREE_SHIPPING_ABOVE - subtotal);
  const progress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_ABOVE) * 100));

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-16">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-line bg-gradient-to-br from-sand/70 via-ivory to-blush/50 px-6 py-16 text-center md:px-14">
            <div className="float-slower pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border-2 border-gold/40" />
            <div className="float-slow pointer-events-none absolute -bottom-8 -left-8 h-28 w-28 shape-pebble bg-sage/20" />
            <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-t-[2rem] rounded-b-xl bg-sage/20 text-sage-dark">
              <ShoppingBag size={28} />
            </div>
            <h1 className="relative mt-5 text-3xl md:text-4xl">Your bag is empty</h1>
            <p className="relative mx-auto mt-2 max-w-md text-warmgrey">
              Add something lovely for your home or desk and it will appear right here.
            </p>
            <Link
              to="/shop"
              className="relative mt-7 inline-block rounded-full bg-olive px-7 py-3 text-sm text-ivory shadow-md shadow-olive/20 transition hover:bg-sage-dark"
            >
              Start shopping
            </Link>
          </div>
        </Reveal>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      {/* Structured header banner */}
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.2rem] border border-gold/30 bg-gradient-to-br from-sand/85 via-butter/40 to-blush/55 px-6 py-8 md:px-10">
          <div className="float-slower pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full border-2 border-gold/55" />
          <div className="relative flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-1.5 text-xs uppercase tracking-[0.3em] text-terracotta">Step 01 · Review</p>
              <h1 className="text-4xl md:text-5xl">Your bag</h1>
            </div>
            <div className="w-full max-w-sm rounded-2xl border border-line bg-ivory/85 px-4 py-3">
              <div className="flex items-center gap-2 text-xs text-charcoal">
                <Truck size={15} className="text-olive" />
                {remaining > 0 ? (
                  <span>Add <strong className="font-medium text-olive">{formatPrice(remaining)}</strong> more for free delivery</span>
                ) : (
                  <span className="font-medium text-olive">Complimentary delivery unlocked!</span>
                )}
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-line">
                <div className="h-full rounded-full bg-olive transition-all duration-500" style={{ width: `${progress}%` }} />
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-8 lg:grid-cols-3">
        <ul className="space-y-4 lg:col-span-2">
          {items.map((i) => (
            <li key={i.id} className="flex gap-4 rounded-2xl border border-gold/30 bg-butter/35 p-4 shadow-sm transition hover:shadow-md hover:shadow-gold/10">
              <Link to={i.isGiftBox ? "/gift-box" : `/product/${i.slug}`} className="h-24 w-20 shrink-0 overflow-hidden rounded-t-2xl rounded-b-xl border border-line bg-sand">
                <img src={i.image} alt={i.name} onError={(e) => { e.currentTarget.style.visibility = "hidden"; }} className="h-full w-full object-cover" />
              </Link>
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex justify-between gap-3">
                  <div>
                    <Link to={i.isGiftBox ? "/gift-box" : `/product/${i.slug}`} className="font-medium hover:text-olive">{i.name}</Link>
                    {i.isGiftBox ? (
                      <div className="mt-1 space-y-0.5 text-xs text-warmgrey">
                        <p>{i.items?.map((x) => x.name).join(" + ")}</p>
                        <p className="text-sage-dark">Wrap: {i.wrapStyle} · Saved {formatPrice(i.savings || 0)}</p>
                        {i.note && <p className="italic">Note: “{i.note}”</p>}
                      </div>
                    ) : (
                      <p className="mt-0.5 text-xs text-warmgrey">{formatPrice(i.price)} each</p>
                    )}
                  </div>
                  <p className="font-medium text-charcoal">{formatPrice(i.price * i.qty)}</p>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center rounded-full border border-line bg-ivory/70">
                    <button onClick={() => setQty(i.id, i.qty - 1)} className="cursor-pointer p-2 hover:text-olive" aria-label="Decrease quantity"><Minus size={14} /></button>
                    <span className="w-7 text-center text-sm">{i.qty}</span>
                    <button onClick={() => setQty(i.id, Math.min(10, i.qty + 1))} className="cursor-pointer p-2 hover:text-olive" aria-label="Increase quantity"><Plus size={14} /></button>
                  </div>
                  <button onClick={() => removeItem(i.id)} className="flex cursor-pointer items-center gap-1 text-xs text-warmgrey transition hover:text-terracotta">
                    <Trash2 size={15} /> Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-[2rem] border border-gold/35 bg-sand/80 p-6 shadow-sm">
          <div className="flex items-center justify-between border-b border-beige pb-4">
            <h2 className="text-2xl">Order summary</h2>
            <span className="rounded-full bg-olive/10 px-3 py-1 text-xs font-medium text-olive">
              {items.reduce((n, i) => n + i.qty, 0)} items
            </span>
          </div>

          <div className="mt-5">
            {couponCode ? (
              <div className="flex items-center justify-between rounded-2xl border border-olive/25 bg-ivory px-4 py-3 text-sm">
                <span>
                  <span className="font-medium text-olive">{couponCode}</span>
                  {discount === 0 && <span className="block text-xs text-terracotta">Cart value too low for this code</span>}
                </span>
                <button onClick={() => { removeCoupon(); setMsg(null); }} className="cursor-pointer text-xs text-warmgrey underline">Remove</button>
              </div>
            ) : (
              <>
                <div className="flex gap-2">
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Coupon code"
                    className="w-full rounded-full border border-line bg-ivory px-4 py-2.5 text-sm uppercase outline-none focus:border-olive"
                  />
                  <button
                    onClick={() => { const r = applyCoupon(input); setMsg(r); if (r.ok) setInput(""); }}
                    className="cursor-pointer rounded-full bg-charcoal px-5 text-sm text-ivory transition hover:bg-olive"
                  >
                    Apply
                  </button>
                </div>
                {msg && <p className={`mt-2 text-xs ${msg.ok ? "text-olive" : "text-terracotta"}`}>{msg.message}</p>}
                <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-xs text-warmgrey">
                  <Tag size={12} className="text-terracotta" />
                  <span>Try:</span>
                  {["AUREL10", "GIFT150"].map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => { const r = applyCoupon(code); setMsg(r); }}
                      className="cursor-pointer rounded-full border border-terracotta/30 bg-blush/50 px-2.5 py-0.5 text-[11px] font-medium text-terracotta hover:border-terracotta"
                    >
                      {code}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          <dl className="mt-5 space-y-3 border-t border-beige pt-4 text-sm">
            <div className="flex justify-between"><dt className="text-warmgrey">Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
            {discount > 0 && (
              <div className="flex justify-between text-olive"><dt>Discount</dt><dd>-{formatPrice(discount)}</dd></div>
            )}
            <div className="flex justify-between"><dt className="text-warmgrey">Delivery</dt><dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd></div>
            <div className="flex justify-between border-t border-beige pt-3 text-base font-medium">
              <dt>Total</dt><dd className="font-display text-2xl">{formatPrice(total)}</dd>
            </div>
          </dl>

          <Link to="/checkout" className="mt-6 block rounded-full bg-olive py-3.5 text-center text-sm font-medium text-ivory shadow-md shadow-olive/20 transition hover:bg-sage-dark">
            Proceed to checkout
          </Link>
          <Link to="/shop" className="mt-3 block text-center text-sm text-warmgrey underline hover:text-charcoal">Continue shopping</Link>
        </aside>
      </div>
    </div>
  );
}
