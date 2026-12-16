import { Link } from "react-router-dom";
import { ShoppingBag, Heart } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { formatPrice, discountPercent } from "../data/products";

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const { has, toggle } = useWishlist();
  const off = discountPercent(product);
  const saved = has(product.id);
  const to = `/product/${product.slug}`;

  return (
    <div className="group">
      <div className="relative">
        <Link to={to} className="block aspect-[4/5] overflow-hidden rounded-xl border border-line bg-sand">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={(e) => { e.currentTarget.style.visibility = "hidden"; }}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </Link>
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-terracotta px-3 py-1 text-xs font-medium text-white">
            {product.badge}
          </span>
        )}
        <button
          onClick={() => toggle(product.id)}
          aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute right-3 top-3 rounded-full bg-white/90 p-2 shadow-sm transition hover:bg-white"
        >
          <Heart size={18} className={saved ? "fill-terracotta text-terracotta" : "text-charcoal"} />
        </button>
      </div>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div>
          <Link to={to} className="font-medium hover:text-sage-dark">{product.name}</Link>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-sm">
            <span>{formatPrice(product.price)}</span>
            {off > 0 && (
              <>
                <span className="text-warmgrey line-through">{formatPrice(product.mrp)}</span>
                <span className="text-sage-dark">{off}% off</span>
              </>
            )}
          </div>
        </div>
        <button
          onClick={() => addItem(product.id)}
          aria-label={`Add ${product.name} to cart`}
          className="rounded-full bg-sage-dark p-2.5 text-white transition hover:bg-olive"
        >
          <ShoppingBag size={18} />
        </button>
      </div>
    </div>
  );
}