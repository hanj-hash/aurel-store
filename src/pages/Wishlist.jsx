import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Sparkles, Share2, Check } from "lucide-react";
import ProductCard from "../components/ProductCard";
import Reveal from "../components/Reveal";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../data/products";

const NOTE_KEY = "aurel-wishlist-note";
const loadNote = () => {
  try { return localStorage.getItem(NOTE_KEY) || ""; } catch { return ""; }
};

export default function Wishlist() {
  const { items } = useWishlist();
  const { addItem, openDrawer } = useCart();
  const [note, setNote] = useState(loadNote);
  const [copied, setCopied] = useState(false);

  const updateNote = (val) => {
    setNote(val);
    try { localStorage.setItem(NOTE_KEY, val); } catch { /* ignore */ }
  };

  const moveAllToBag = () => {
    items.forEach((p) => addItem(p.id, 1));
    openDrawer();
  };

  const copyList = async () => {
    const lines = items.map((p) => `• ${p.name} — ${formatPrice(p.price)}`);
    const text = `My Aurel Wishlist:\n${lines.join("\n")}${note.trim() ? `\n\nNote: ${note.trim()}` : ""}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* ignore */ }
  };

  const totalValue = items.reduce((sum, p) => sum + p.price, 0);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-16">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-line bg-gradient-to-br from-sand/70 via-ivory to-blush/50 px-6 py-16 text-center md:px-14">
            <div className="float-slower pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border-2 border-gold/40" />
            <div className="float-slow pointer-events-none absolute -bottom-8 -left-8 h-28 w-28 shape-pebble bg-sage/20" />

            <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-t-[2rem] rounded-b-xl bg-blush/80 text-terracotta">
              <Heart size={28} />
            </div>
            <p className="relative mt-5 text-xs uppercase tracking-[0.3em] text-sage-dark">Your quiet corner</p>
            <h1 className="relative mt-2 text-3xl md:text-4xl">Nothing saved yet</h1>
            <p className="relative mx-auto mt-3 max-w-md text-warmgrey">
              As you browse, tap the heart on pieces that feel like your space. They’ll wait right here for you.
            </p>
            <div className="relative mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/shop" className="rounded-full bg-sage-dark px-7 py-3 text-sm text-white shadow-md shadow-sage-dark/20 transition hover:bg-olive">
                Explore the collection
              </Link>
              <Link to="/shop?category=gifting" className="rounded-full border border-charcoal px-6 py-3 text-sm transition hover:bg-charcoal hover:text-ivory">
                Browse gift sets
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      {/* Personalised editorial header */}
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.2rem] border border-gold/30 bg-gradient-to-br from-sand/80 via-butter/45 to-blush/55 px-6 py-9 md:px-10">
          <div className="float-slower pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border-2 border-gold/55" />
          <div className="pointer-events-none absolute bottom-3 right-14 h-12 w-12 shape-pebble bg-butter/80" />

          <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-2 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.3em] text-olive">
                <Sparkles size={13} className="text-gold" /> Curated by you
              </p>
              <h1 className="text-4xl md:text-5xl">Your saved pieces</h1>
              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                <span className="rounded-full bg-olive/10 px-3.5 py-1 font-medium text-olive">
                  {items.length} {items.length === 1 ? "piece" : "pieces"} saved
                </span>
                <span className="rounded-full border border-gold/35 bg-butter/75 px-3.5 py-1 font-medium text-charcoal">
                  Total {formatPrice(totalValue)}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={copyList}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line bg-white/90 px-5 py-2.5 text-sm text-charcoal transition hover:border-charcoal"
              >
                {copied ? <Check size={15} className="text-sage-dark" /> : <Share2 size={15} />}
                {copied ? "Copied list" : "Share list"}
              </button>
              <button
                type="button"
                onClick={moveAllToBag}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-sage-dark px-6 py-2.5 text-sm text-white shadow-md shadow-sage-dark/20 transition hover:bg-olive"
              >
                <ShoppingBag size={15} /> Move all to bag
              </button>
            </div>
          </div>

          {/* Personal space / moodboard note */}
          <div className="relative mt-6 max-w-xl">
            <input
              type="text"
              value={note}
              onChange={(e) => updateNote(e.target.value)}
              placeholder="Add a personal note (e.g. “For the reading corner & desk refresh”)..."
              className="w-full rounded-full border border-line bg-white/80 px-5 py-2.5 text-sm text-charcoal placeholder:text-warmgrey/80 outline-none focus:border-sage-dark"
            />
          </div>
        </div>
      </Reveal>

      <div className="mt-8 rounded-[2.2rem] border border-line/80 bg-sand/30 p-5 md:p-8">
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
          {items.map((p, i) => (
            <Reveal key={p.id} delay={(i % 4) * 70}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
