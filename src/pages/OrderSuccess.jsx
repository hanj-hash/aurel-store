import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { CheckCircle2, Printer } from "lucide-react";
import { formatPrice } from "../data/products";
import { useCart } from "../context/CartContext";
import { playOrderChime } from "../utils/sound";

function loadOrder() {
  try { return JSON.parse(localStorage.getItem("aurel-last-order")); } catch { return null; }
}

export default function OrderSuccess() {
  const { state } = useLocation();
  const { clearCart } = useCart();
  const order = state?.order || loadOrder();

  useEffect(() => {
    if (order) {
      clearCart();
      if (state?.order) playOrderChime();
    }
  }, [clearCart, order, state?.order]);

  if (!order) {
    return (
      <div className="mx-auto max-w-6xl px-5 py-24 text-center">
        <h1 className="text-3xl">No recent order found</h1>
        <Link to="/shop" className="mt-6 inline-block text-sage-dark underline">Go to the shop</Link>
      </div>
    );
  }

  const orderDate = new Date(order.date);
  const arrival = new Date(order.date);
  arrival.setDate(arrival.getDate() + 5);

  return (
    <div className="mx-auto max-w-2xl px-5 py-14">
      <div className="no-print text-center">
        <CheckCircle2 className="mx-auto text-olive" size={56} />
        <h1 className="mt-5 text-4xl">Thank you, {order.customer.name.split(" ")[0]}</h1>
        <p className="mt-3 text-warmgrey">
          Your order <span className="font-medium text-charcoal">{order.id}</span> has been placed.
          A confirmation will be sent to {order.customer.email}.
        </p>
        <p className="mt-1 text-sm text-warmgrey">
          Estimated delivery by {arrival.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
        </p>
      </div>

      {/* Printable Invoice / Bill */}
      <div className="mt-8 rounded-[2rem] border border-line bg-white p-7 text-left shadow-sm md:p-9">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
          <div>
            <p className="font-display text-2xl tracking-[0.28em] text-olive">AUREL</p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-warmgrey">Order Invoice</p>
          </div>
          <div className="text-left text-xs text-warmgrey sm:text-right">
            <p className="font-medium text-charcoal">Order #{order.id}</p>
            <p>{orderDate.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</p>
            <p className="uppercase">{order.customer.payment}</p>
          </div>
        </div>

        <div className="mt-5 grid gap-4 border-b border-line pb-5 text-xs sm:grid-cols-2">
          <div>
            <p className="uppercase tracking-wider text-warmgrey">Billed &amp; Delivered To</p>
            <p className="mt-1 font-medium text-charcoal">{order.customer.name}</p>
            <p className="text-warmgrey">{order.customer.address}</p>
            <p className="text-warmgrey">
              {order.customer.city}{order.customer.state ? `, ${order.customer.state}` : ""} — {order.customer.pincode}
            </p>
            <p className="text-warmgrey">{order.customer.phone}</p>
          </div>
          <div className="sm:text-right">
            <p className="uppercase tracking-wider text-warmgrey">Estimated Arrival</p>
            <p className="mt-1 font-medium text-charcoal">
              {arrival.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
            </p>
          </div>
        </div>

        <ul className="mt-5 space-y-3.5">
          {order.items.map((i) => (
            <li key={i.id} className="flex items-start gap-3 text-sm">
              <div className="no-print h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-sand">
                <img src={i.image} alt="" onError={(e) => { e.currentTarget.style.visibility = "hidden"; }} className="h-full w-full object-cover" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-charcoal">{i.name} × {i.qty}</p>
                {i.isGiftBox && (
                  <div className="mt-0.5 text-xs text-warmgrey">
                    <p>{i.subItems?.map((x) => x.name).join(" + ")}</p>
                    {i.wrapStyle && <p>Wrap: {i.wrapStyle}</p>}
                    {i.note && <p className="italic">Note: “{i.note}”</p>}
                  </div>
                )}
              </div>
              <span className="font-medium">{formatPrice(i.price * i.qty)}</span>
            </li>
          ))}
        </ul>

        <dl className="mt-6 space-y-2 border-t border-line pt-4 text-sm">
          <div className="flex justify-between text-warmgrey">
            <dt>Subtotal</dt><dd>{formatPrice(order.subtotal)}</dd>
          </div>
          {order.discount > 0 && (
            <div className="flex justify-between text-olive">
              <dt>Discount ({order.couponCode})</dt><dd>-{formatPrice(order.discount)}</dd>
            </div>
          )}
          <div className="flex justify-between text-warmgrey">
            <dt>Delivery</dt><dd>{order.shipping === 0 ? "Free" : formatPrice(order.shipping)}</dd>
          </div>
          {order.giftFee > 0 && (
            <div className="flex justify-between text-terracotta">
              <dt>Gift wrap</dt><dd>{formatPrice(order.giftFee)}</dd>
            </div>
          )}
          <div className="flex justify-between border-t border-line pt-3 text-base font-medium">
            <dt>Total paid</dt><dd className="font-display text-2xl">{formatPrice(order.total)}</dd>
          </div>
        </dl>

        {order.giftWrap && (
          <div className="mt-5 rounded-xl bg-sand/60 p-3.5 text-sm">
            <p className="font-medium text-olive">Gift wrap included</p>
            {order.giftMessage && (
              <p className="mt-1 italic text-warmgrey">“{order.giftMessage}”</p>
            )}
          </div>
        )}
      </div>

      <div className="no-print mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-olive bg-ivory px-6 py-3 text-sm font-medium text-olive transition hover:bg-olive hover:text-ivory"
        >
          <Printer size={16} /> Download / Print Bill (PDF)
        </button>
        <Link
          to="/shop"
          className="inline-block rounded-full bg-olive px-7 py-3 text-sm text-ivory transition hover:bg-sage-dark"
        >
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
