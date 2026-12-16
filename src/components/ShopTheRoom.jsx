import { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, Check, ArrowRight } from "lucide-react";
import { products, formatPrice } from "../data/products";
import { useCart } from "../context/CartContext";
import Reveal from "./Reveal";
import { playCartChime } from "../utils/sound";

// Hotspots mapped onto /images/hero.jpg with real Aurel products
const spots = [
  { id: 1, x: 26, y: 58, label: "Snake Plant", productId: 1 },
  { id: 2, x: 52, y: 38, label: "Ribbed Vase", productId: 5 },
  { id: 3, x: 70, y: 66, label: "Soy Candle", productId: 6 },
  { id: 4, x: 42, y: 76, label: "Brass Holders", productId: 7 },
];

export default function ShopTheRoom() {
  const [activeId, setActiveId] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const { addItem } = useCart();

  const activeSpot = spots.find((s) => s.id === activeId) || spots[0];
  const product = products.find((p) => p.id === activeSpot.productId) || products[0];

  const handleAdd = () => {
    addItem(product.id);
    playCartChime();
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <section className="bg-blush/25 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.3em] text-sage-dark">Styled space</p>
              <h2 className="text-3xl md:text-4xl">Shop the room</h2>
            </div>
            <p className="text-sm text-warmgrey">Tap any dot in the room to inspect and add the piece.</p>
          </div>
        </Reveal>

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-12">
          {/* Interactive room photo */}
          <Reveal className="lg:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-line bg-sand shadow-lg shadow-olive/10">
              <img
                src="/images/hero.jpg"
                alt="Styled Aurel living space"
                className="h-full w-full object-cover"
              />
              {spots.map((s) => {
                const isActive = s.id === activeId;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveId(s.id)}
                    aria-label={`Inspect ${s.label}`}
                    style={{ left: `${s.x}%`, top: `${s.y}%` }}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform duration-300 ${
                      isActive ? "scale-115" : "hover:scale-110"
                    }`}
                  >
                    <span
                      className={`absolute inset-0 rounded-full ${
                        isActive ? "animate-ping bg-gold/60" : "bg-ivory/50"
                      }`}
                    />
                    <span
                      className={`relative flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-medium shadow-md transition ${
                        isActive
                          ? "border-ivory bg-olive text-ivory"
                          : "border-olive/30 bg-ivory/95 text-charcoal group-hover:bg-ivory"
                      }`}
                    >
                      {s.id}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Revealed product card */}
          <Reveal delay={120} className="lg:col-span-5">
            <div className="rounded-[2rem] border border-line bg-ivory p-6 shadow-sm">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-sage-dark">
                <span>Piece 0{activeSpot.id} of 0{spots.length}</span>
                <div className="flex gap-1.5">
                  {spots.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setActiveId(s.id)}
                      aria-label={`Select ${s.label}`}
                      className={`h-2 rounded-full transition-all ${
                        s.id === activeId ? "w-5 bg-sage-dark" : "w-2 bg-line hover:bg-warmgrey"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center gap-5">
                <Link
                  to={`/product/${product.slug}`}
                  className="h-28 w-24 shrink-0 overflow-hidden rounded-t-3xl rounded-b-xl border border-line bg-sand"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                </Link>
                <div className="min-w-0 flex-1">
                  <Link
                    to={`/product/${product.slug}`}
                    className="font-display text-xl leading-snug hover:text-sage-dark"
                  >
                    {product.name}
                  </Link>
                  <p className="mt-1 text-base font-medium text-charcoal">
                    {formatPrice(product.price)}
                  </p>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-warmgrey">
                    {product.description}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleAdd}
                  className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full py-3 text-sm text-white transition active:scale-[0.98] ${
                    justAdded ? "bg-olive" : "bg-sage-dark hover:bg-olive"
                  }`}
                >
                  {justAdded ? <Check size={16} /> : <ShoppingBag size={16} />}
                  {justAdded ? "Added to bag" : "Add to cart"}
                </button>
                <Link
                  to={`/product/${product.slug}`}
                  className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-4 py-3 text-sm text-charcoal transition hover:border-charcoal"
                >
                  View <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
