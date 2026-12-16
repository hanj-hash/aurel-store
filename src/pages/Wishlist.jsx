import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { useWishlist } from "../context/WishlistContext";

export default function Wishlist() {
  const { items } = useWishlist();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-6xl px-5 py-24 text-center">
        <Heart className="mx-auto text-warmgrey" size={44} />
        <h1 className="mt-4 text-3xl">Your wishlist is empty</h1>
        <p className="mt-2 text-warmgrey">Tap the heart on anything you love to save it here.</p>
        <Link to="/shop" className="mt-6 inline-block rounded-full bg-sage-dark px-7 py-3 text-sm text-white hover:bg-olive">
          Browse the shop
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <h1 className="text-4xl">Wishlist</h1>
      <p className="mt-2 text-warmgrey">{items.length} saved {items.length === 1 ? "item" : "items"}</p>
      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
        {items.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}