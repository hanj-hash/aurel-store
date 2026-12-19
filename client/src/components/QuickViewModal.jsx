import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { X, Star, Minus, Plus, ShoppingBag, Check, Sun, Droplets, ArrowRight } from "lucide-react";
import { useQuickView } from "../context/QuickViewContext";
import { useCart } from "../context/CartContext";
import { formatPrice, discountPercent } from "../data/products";
import { recordRecentId } from "../utils/recent";

export default function QuickViewModal() {
  const { product, closeQuickView } = useQuickView();
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const pushedHistory = useRef(false);

  const handleClose = useCallback(() => {
    setQty(1);
    setAdded(false);
    if (pushedHistory.current) {
      pushedHistory.current = false;
      window.history.back();
    } else {
      closeQuickView();
    }
  }, [closeQuickView]);

  useEffect(() => {
    if (!product) return;
    recordRecentId(product.id);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Allow phone Back button to close Quick View instead of leaving the page
    window.history.pushState({ quickView: true }, "");
    pushedHistory.current = true;

    const onPopState = () => {
      pushedHistory.current = false;
      setQty(1);
      setAdded(false);
      closeQuickView();
    };
    const onKey = (e) => {
      if (e.key === "Escape") handleClose();
    };

    window.addEventListener("popstate", onPopState);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("keydown", onKey);
    };
  }, [product, closeQuickView, handleClose]);

  if (!product) return null;

  const off = discountPercent(product);

  const handleAdd = () => {
    addItem(product.id, qty);
    setAdded(true);
    setTimeout(() => {
      handleClose();
    }, 650);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view: ${product.name}`}
    >
      <div
        onClick={handleClose}
        className="fixed inset-0 bg-charcoal/45 backdrop-blur-[2px]"
      />

      <div className="rise relative z-10 flex max-h-[86dvh] w-full max-w-2xl flex-col overflow-hidden rounded-[1.75rem] border border-line bg-ivory shadow-2xl md:grid md:grid-cols-2">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close quick view"
          className="absolute right-3 top-3 z-20 cursor-pointer rounded-full border border-line bg-ivory/95 p-2 text-charcoal shadow-md transition hover:bg-white"
        >
          <X size={18} />
        </button>

        <div className="flex flex-1 flex-col overflow-y-auto overscroll-contain md:contents">
          <div className="h-48 shrink-0 bg-sand sm:h-56 md:h-full">
            <img
              src={product.image}
              alt={product.name}
              onError={(e) => { e.currentTarget.style.visibility = "hidden"; }}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-1 flex-col justify-between p-5 md:overflow-y-auto md:p-7">
            <div>
              {product.badge && (
                <span
                  className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
                    product.badge === "New"
                      ? "border border-gold/50 bg-butter text-charcoal"
                      : "bg-terracotta text-white"
                  }`}
                >
                  {product.badge}
                </span>
              )}
              <h2 className="mt-2 pr-8 text-xl leading-snug sm:text-2xl md:text-3xl">{product.name}</h2>

              <div className="mt-1.5 flex items-center gap-2 text-sm">
                <Star size={14} className="fill-gold text-gold" />
                <span>{product.rating}</span>
                <span className="text-warmgrey">({product.reviews})</span>
              </div>

              <div className="mt-3 flex items-baseline gap-2.5">
                <span className="text-lg font-medium sm:text-xl">{formatPrice(product.price)}</span>
                {off > 0 && (
                  <>
                    <span className="text-sm text-warmgrey line-through">{formatPrice(product.mrp)}</span>
                    <span className="text-xs font-medium text-terracotta">{off}% off</span>
                  </>
                )}
              </div>

              <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-warmgrey md:line-clamp-none">
                {product.description}
              </p>

              {product.care && (
                <div className="mt-3 flex flex-wrap gap-2 text-xs text-charcoal">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-butter/60 px-3 py-1">
                    <Sun size={13} className="text-olive" /> {product.care.light}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-butter/60 px-3 py-1">
                    <Droplets size={13} className="text-olive" /> {product.care.water}
                  </span>
                </div>
              )}
            </div>

            <div className="mt-5 space-y-2.5">
              <div className="flex items-center gap-3">
                <div className="flex items-center rounded-full border border-line bg-white">
                  <button
                    type="button"
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    aria-label="Decrease quantity"
                    className="cursor-pointer p-2.5"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-7 text-center text-sm">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty(Math.min(10, qty + 1))}
                    aria-label="Increase quantity"
                    className="cursor-pointer p-2.5"
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full py-2.5 text-sm text-white transition sm:py-3 ${
                    added ? "bg-olive" : "bg-sage-dark hover:bg-olive"
                  }`}
                >
                  {added ? <Check size={16} /> : <ShoppingBag size={16} />}
                  {added ? "Added" : "Add to cart"}
                </button>
              </div>

              <Link
                to={`/product/${product.slug}`}
                onClick={() => {
                  pushedHistory.current = false;
                  setQty(1);
                  setAdded(false);
                  closeQuickView();
                }}
                className="flex items-center justify-center gap-1.5 py-1 text-xs uppercase tracking-[0.2em] text-olive hover:text-terracotta"
              >
                View full details <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
