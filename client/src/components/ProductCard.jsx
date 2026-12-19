import { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, Heart, Check, Eye } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useQuickView } from "../context/QuickViewContext";
import { formatPrice, discountPercent } from "../data/products";

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const { has, toggle } = useWishlist();
  const { openQuickView } = useQuickView();
  const [justAdded, setJustAdded] = useState(false);
  const [heartPop, setHeartPop] = useState(false);
  const off = discountPercent(product);
  const saved = has(product.id);
  const to = `/product/${product.slug}`;

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product.id);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1100);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggle(product.id);
    setHeartPop(true);
    setTimeout(() => setHeartPop(false), 450);
  };

  return (
    <div className="group flex h-full flex-col rounded-[2rem] border border-beige/80 bg-sand/40 p-3 transition duration-300 hover:-translate-y-1 hover:border-gold/50 hover:bg-butter/35 hover:shadow-lg hover:shadow-gold/10">
      <div className="relative">
        <Link
          to={to}
          className="block aspect-[4/5] overflow-hidden rounded-t-[2.25rem] rounded-b-2xl border border-line bg-sand"
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={(e) => { e.currentTarget.style.visibility = "hidden"; }}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </Link>
        {product.badge && (
          <span
            className={`pointer-events-none absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-medium ${
              product.badge === "New"
                ? "border border-gold/50 bg-butter text-charcoal"
                : "bg-terracotta text-white"
            }`}
          >
            {product.badge}
          </span>
        )}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
          className={`absolute right-3 top-3 cursor-pointer rounded-full bg-white/90 p-2 shadow-sm transition duration-300 hover:bg-white ${
            heartPop ? "scale-125" : "scale-100"
          }`}
        >
          {heartPop && saved && (
            <span className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-terracotta/40" />
          )}
          <Heart
            size={18}
            className={`relative transition-transform duration-300 ${
              saved ? "scale-110 fill-terracotta text-terracotta" : "text-charcoal"
            }`}
          />
        </button>
        <button
          type="button"
          onClick={() => openQuickView(product)}
          aria-label={`Quick view ${product.name}`}
          className="absolute right-3 top-14 cursor-pointer rounded-full bg-white/90 p-2 text-charcoal opacity-90 shadow-sm transition hover:bg-white md:opacity-0 md:group-hover:opacity-100"
        >
          <Eye size={17} />
        </button>
      </div>
      <div className="mt-3 flex flex-1 items-end justify-between gap-2.5">
        <div className="flex h-full min-w-0 flex-1 flex-col justify-between">
          <Link to={to} className="line-clamp-2 text-sm font-medium leading-snug hover:text-sage-dark md:text-base">
            {product.name}
          </Link>
          <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-sm">
            <span className="font-medium">{formatPrice(product.price)}</span>
            {off > 0 && (
              <>
                <span className="text-xs text-warmgrey line-through">{formatPrice(product.mrp)}</span>
                <span className="text-xs font-medium text-terracotta">{off}% off</span>
              </>
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          aria-label={`Add ${product.name} to cart`}
          className={`relative shrink-0 cursor-pointer rounded-full p-2.5 text-white transition-all duration-300 active:scale-90 ${
            justAdded ? "scale-110 bg-olive shadow-md shadow-olive/30" : "bg-sage-dark hover:bg-olive"
          }`}
        >
          {justAdded && (
            <span className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-olive/40" />
          )}
          {justAdded ? <Check size={18} className="relative" /> : <ShoppingBag size={18} className="relative" />}
        </button>
      </div>
    </div>
  );
}
