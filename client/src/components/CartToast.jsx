import { Check, X, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../data/products";

export default function CartToast() {
  const { toast, dismissToast, openDrawer } = useCart();

  if (!toast) return null;

  return (
    <div
      key={toast.key}
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-[60] flex w-[calc(100vw-2.5rem)] max-w-sm items-center gap-3.5 overflow-hidden rounded-2xl border border-olive/25 bg-ivory p-3.5 shadow-2xl shadow-olive/20 transition-all duration-300"
      style={{ animation: "rise 0.32s cubic-bezier(0.2, 0.9, 0.3, 1) forwards" }}
    >
      <div className="absolute inset-y-0 left-0 w-1.5 bg-olive" />

      <div className="relative ml-1.5 h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-line bg-sand">
        <img
          src={toast.image}
          alt={toast.name}
          onError={(e) => { e.currentTarget.style.visibility = "hidden"; }}
          className="h-full w-full object-cover"
        />
        <span className="absolute -bottom-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-olive text-white shadow">
          <Check size={12} />
        </span>
      </div>

      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-olive">
          <ShoppingBag size={11} /> Added to cart
        </p>
        <p className="mt-0.5 truncate text-sm font-medium text-charcoal">{toast.name}</p>
        <p className="text-xs text-warmgrey">{formatPrice(toast.price)}</p>
      </div>

      <button
        type="button"
        onClick={() => {
          dismissToast();
          openDrawer();
        }}
        className="shrink-0 cursor-pointer rounded-full bg-olive px-3.5 py-2 text-xs font-medium text-ivory transition hover:bg-sage-dark"
      >
        View bag
      </button>

      <button
        type="button"
        onClick={dismissToast}
        aria-label="Dismiss notification"
        className="shrink-0 cursor-pointer p-1 text-warmgrey transition hover:text-charcoal"
      >
        <X size={16} />
      </button>
    </div>
  );
}
