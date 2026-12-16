import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { X, Star, Minus, Plus, ShoppingBag, Check, Sun, Droplets, ArrowRight } from "lucide-react";
import { useQuickView } from "../context/QuickViewContext";
import { useCart } from "../context/CartContext";
import { formatPrice, discountPercent } from "../data/products";
import { recordRecentId } from "../utils/recent";
import { playCartChime } from "../utils/sound";

export default function QuickViewModal() {
  const { product, closeQuickView } = useQuickView();
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!product) return;
    recordRecentId(product.id);
    const onKey = (e) => {
      if (e.key === "Escape") closeQuickView();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [product, closeQuickView]);

  if (!product) return null;

  const off = discountPercent(product);

  const handleAdd = () => {
    addItem(product.id, qty);
    playCartChime();
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      setQty(1);
      closeQuickView();
    }, 650);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view: ${product.name}`}
    >
      <div
        onClick={() => { setQty(1); closeQuickView(); }}
        className="fixed inset-0 bg-charcoal/40 backdrop-blur-[2px]"
      />

      <div className="rise relative z-10 grid w-full max-w-2xl overflow-hidden rounded-[2rem] border border-line bg-ivory shadow-2xl md:grid-cols-2">
        <button
          type="button"
          onClick={() => { setQty(1); closeQuickView(); }}
          aria-label="Close quick view"
          className="absolute right-4 top-4 z-10 cursor-pointer rounded-full bg-white/90 p-2 text-charcoal shadow-sm transition hover:bg-white"
        >
          <X size={18} />
        </button>

        <div className="aspect-[4/5] bg-sand md:aspect-auto md:h-full">
          <img
            src={product.image}
            alt={product.name}
            onError={(e) => { e.currentTarget.style.visibility = "hidden"; }}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-between p-6 md:p-7">
          <div>
            {product.badge && (
              <span className="inline-block rounded-full bg-terracotta px-3 py-1 text-xs font-medium text-white">
                {product.badge}
              </span>
            )}
            <h2 className="mt-2.5 text-2xl leading-snug md:text-3xl">{product.name}</h2>

            <div className="mt-2 flex items-center gap-2 text-sm">
              <Star size={14} className="fill-gold text-gold" />
              <span>{product.rating}</span>
              <span className="text-warmgrey">({product.reviews})</span>
            </div>

            <div className="mt-4 flex items-baseline gap-2.5">
              <span className="text-xl font-medium">{formatPrice(product.price)}</span>
              {off > 0 && (
                <>
                  <span className="text-sm text-warmgrey line-through">{formatPrice(product.mrp)}</span>
                  <span className="text-xs font-medium text-sage-dark">{off}% off</span>
                </>
              )}
            </div>

            <p className="mt-3 text-sm leading-relaxed text-warmgrey">{product.description}</p>

            {product.care && (
              <div className="mt-4 flex flex-wrap gap-2 text-xs text-charcoal">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sand/70 px-3 py-1">
                  <Sun size={13} className="text-sage-dark" /> {product.care.light}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sand/70 px-3 py-1">
                  <Droplets size={13} className="text-sage-dark" /> {product.care.water}
                </span>
              </div>
            )}
          </div>

          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center rounded-full border border-line bg-white">
                <button
                  type="button"
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  aria-label="Decrease quantity"
                  className="p-2.5"
                >
                  <Minus size={14} />
                </button>
                <span className="w-7 text-center text-sm">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty(Math.min(10, qty + 1))}
                  aria-label="Increase quantity"
                  className="p-2.5"
                >
                  <Plus size={14} />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full py-3 text-sm text-white transition ${
                  added ? "bg-olive" : "bg-sage-dark hover:bg-olive"
                }`}
              >
                {added ? <Check size={16} /> : <ShoppingBag size={16} />}
                {added ? "Added" : "Add to cart"}
              </button>
            </div>

            <Link
              to={`/product/${product.slug}`}
              onClick={() => { setQty(1); closeQuickView(); }}
              className="flex items-center justify-center gap-1.5 text-xs uppercase tracking-[0.2em] text-sage-dark hover:text-olive"
            >
              View full details <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
