import { useEffect } from "react";
import { Link } from "react-router-dom";
import { X, Minus, Plus, Trash2, ShoppingBag, Truck } from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../data/products";
import { FREE_SHIPPING_ABOVE } from "../utils/pricing";

export default function CartDrawer() {
  const { items, count, subtotal, drawerOpen, closeDrawer, setQty, removeItem } = useCart();

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen, closeDrawer]);

  if (!drawerOpen) return null;

  const remaining = Math.max(0, FREE_SHIPPING_ABOVE - subtotal);
  const progress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_ABOVE) * 100));

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping bag">
      {/* Backdrop */}
      <div
        onClick={closeDrawer}
        className="fixed inset-0 bg-charcoal/35 backdrop-blur-[2px] transition-opacity"
      />

      {/* Drawer panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-ivory shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag size={20} className="text-sage-dark" />
            <h2 className="font-display text-2xl">Your bag</h2>
            <span className="rounded-full bg-sand px-2.5 py-0.5 text-xs text-charcoal">{count}</span>
          </div>
          <button
            onClick={closeDrawer}
            aria-label="Close bag"
            className="rounded-full p-2 text-warmgrey transition hover:bg-sand hover:text-charcoal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Free shipping meter */}
        {items.length > 0 && (
          <div className="border-b border-line bg-sand/50 px-6 py-3.5">
            <div className="flex items-center gap-2 text-xs text-charcoal">
              <Truck size={15} className="text-sage-dark" />
              {remaining > 0 ? (
                <span>Add <strong className="font-medium">{formatPrice(remaining)}</strong> more for free delivery</span>
              ) : (
                <span className="font-medium text-sage-dark">You’ve unlocked free delivery!</span>
              )}
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-line">
              <div
                className="h-full rounded-full bg-sage-dark transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-sand text-sage-dark">
                <ShoppingBag size={26} />
              </div>
              <p className="mt-4 font-display text-2xl">Your bag is empty</p>
              <p className="mt-1.5 max-w-xs text-sm text-warmgrey">
                Explore plants, candles and quiet essentials for your space.
              </p>
              <Link
                to="/shop"
                onClick={closeDrawer}
                className="mt-6 rounded-full bg-sage-dark px-6 py-2.5 text-sm text-white transition hover:bg-olive"
              >
                Explore the shop
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-line">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4 py-4 first:pt-0">
                  <Link
                    to={item.isGiftBox ? "/gift-box" : `/product/${item.slug}`}
                    onClick={closeDrawer}
                    className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-line bg-sand"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      onError={(e) => { e.currentTarget.style.visibility = "hidden"; }}
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex justify-between gap-2">
                      <div>
                        <Link
                          to={item.isGiftBox ? "/gift-box" : `/product/${item.slug}`}
                          onClick={closeDrawer}
                          className="text-sm font-medium leading-snug hover:text-sage-dark"
                        >
                          {item.name}
                        </Link>
                        {item.isGiftBox && (
                          <div className="mt-1 space-y-0.5 text-[11px] text-warmgrey">
                            <p>{item.items?.map((x) => x.name).join(" + ")}</p>
                            <p className="text-sage-dark">{item.wrapStyle}</p>
                            {item.note && <p className="italic">“{item.note}”</p>}
                          </div>
                        )}
                      </div>
                      <span className="shrink-0 text-sm font-medium">
                        {formatPrice(item.price * item.qty)}
                      </span>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-line bg-white">
                        <button
                          onClick={() => setQty(item.id, item.qty - 1)}
                          aria-label="Decrease quantity"
                          className="p-1.5 text-charcoal hover:text-sage-dark"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="w-6 text-center text-xs">{item.qty}</span>
                        <button
                          onClick={() => setQty(item.id, Math.min(10, item.qty + 1))}
                          aria-label="Increase quantity"
                          className="p-1.5 text-charcoal hover:text-sage-dark"
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="text-warmgrey transition hover:text-terracotta"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer actions */}
        {items.length > 0 && (
          <div className="border-t border-line bg-white/80 px-6 py-5">
            <div className="flex items-center justify-between text-base">
              <span className="text-warmgrey">Subtotal</span>
              <span className="font-display text-2xl">{formatPrice(subtotal)}</span>
            </div>
            <p className="mt-1 text-xs text-warmgrey">Coupons and gift wrap can be added at checkout.</p>
            <div className="mt-4 flex flex-col gap-2.5">
              <Link
                to="/checkout"
                onClick={closeDrawer}
                className="block rounded-full bg-sage-dark py-3 text-center text-sm font-medium text-white shadow-md shadow-sage-dark/20 transition hover:bg-olive"
              >
                Checkout
              </Link>
              <Link
                to="/cart"
                onClick={closeDrawer}
                className="block rounded-full border border-line py-2.5 text-center text-sm text-charcoal transition hover:border-charcoal"
              >
                View full cart
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
