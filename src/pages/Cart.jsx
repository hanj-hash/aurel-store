import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../data/products";
import { shippingFor, FREE_SHIPPING_ABOVE } from "../utils/pricing";

export default function Cart() {
  const { items, subtotal, setQty, removeItem } = useCart();
  const shipping = shippingFor(subtotal);
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-6xl px-5 py-24 text-center">
        <ShoppingBag className="mx-auto text-warmgrey" size={44} />
        <h1 className="mt-4 text-3xl">Your cart is empty</h1>
        <p className="mt-2 text-warmgrey">Add something lovely and it will appear here.</p>
        <Link to="/shop" className="mt-6 inline-block rounded-full bg-sage-dark px-7 py-3 text-sm text-white hover:bg-olive">
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <h1 className="text-4xl">Your cart</h1>

      <div className="mt-8 grid gap-10 lg:grid-cols-3">
        <ul className="divide-y divide-line lg:col-span-2">
          {items.map((i) => (
            <li key={i.id} className="flex gap-4 py-5">
              <Link to={`/product/${i.slug}`} className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-line bg-sand">
                <img src={i.image} alt={i.name} onError={(e) => { e.currentTarget.style.visibility = "hidden"; }} className="h-full w-full object-cover" />
              </Link>
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex justify-between gap-3">
                  <div>
                    <Link to={`/product/${i.slug}`} className="font-medium hover:text-sage-dark">{i.name}</Link>
                    <p className="text-sm text-warmgrey">{formatPrice(i.price)} each</p>
                  </div>
                  <p className="font-medium">{formatPrice(i.price * i.qty)}</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center rounded-full border border-line bg-white">
                    <button onClick={() => setQty(i.id, i.qty - 1)} className="p-2.5" aria-label="Decrease quantity"><Minus size={14} /></button>
                    <span className="w-7 text-center text-sm">{i.qty}</span>
                    <button onClick={() => setQty(i.id, Math.min(10, i.qty + 1))} className="p-2.5" aria-label="Increase quantity"><Plus size={14} /></button>
                  </div>
                  <button onClick={() => removeItem(i.id)} className="flex items-center gap-1 text-sm text-warmgrey hover:text-terracotta">
                    <Trash2 size={16} /> Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-2xl border border-line bg-white p-6">
          <h2 className="text-2xl">Order summary</h2>
          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
            <div className="flex justify-between"><dt>Delivery</dt><dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd></div>
            <div className="flex justify-between border-t border-line pt-3 text-base font-medium">
              <dt>Total</dt><dd>{formatPrice(total)}</dd>
            </div>
          </dl>
          {shipping > 0 && (
            <p className="mt-3 text-xs text-sage-dark">
              Add {formatPrice(FREE_SHIPPING_ABOVE - subtotal)} more for free delivery.
            </p>
          )}
          <Link to="/checkout" className="mt-6 block rounded-full bg-sage-dark py-3 text-center text-sm text-white transition hover:bg-olive">
            Proceed to checkout
          </Link>
          <Link to="/shop" className="mt-3 block text-center text-sm text-warmgrey underline">Continue shopping</Link>
        </aside>
      </div>
    </div>
  );
}