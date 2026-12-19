import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Star, Minus, Plus, Check, Sun, Droplets, Sprout, ChevronLeft, Heart } from "lucide-react";
import ProductCard from "../components/ProductCard";
import Reveal from "../components/Reveal";
import { useCart } from "../context/CartContext";
import {
  formatPrice, discountPercent, categories,
} from "../data/products";

import { useProducts } from "../context/ProductContext";
import { useWishlist } from "../context/WishlistContext";
import { recordRecentId } from "../utils/recent";

function sampleReviewsFor(product) {
  const byCategory = {
    plants: [
      { author: "Meera K.", city: "Bengaluru", rating: 5, date: "Nov 2026", text: "Arrived cushioned in breathable wrapping without a single bruised leaf. Looks so calm on my side table." },
      { author: "Rohan S.", city: "Mumbai", rating: 5, date: "Oct 2026", text: "The ceramic planter has a lovely matte finish and the plant is thriving in indirect light." },
      { author: "Ananya D.", city: "Pune", rating: 4, date: "Sep 2026", text: "Healthy foliage and very easy to care for—watered it twice this month and it looks brand new." },
    ],
    "home-decor": [
      { author: "Kavya N.", city: "Hyderabad", rating: 5, date: "Nov 2026", text: "Warm, understated texture that immediately softened my living room shelf." },
      { author: "Siddharth M.", city: "Delhi", rating: 5, date: "Oct 2026", text: "Feels substantial and thoughtfully crafted. Packed securely and delivered right on time." },
      { author: "Tara V.", city: "Chennai", rating: 4, date: "Sep 2026", text: "Love the muted colour tone—pairs effortlessly with dried stems and linen." },
    ],
  };
  return byCategory[product.category] || [
    { author: "Neha P.", city: "Bengaluru", rating: 5, date: "Nov 2026", text: "The quality and finish feel genuinely considered. Makes everyday desk routines nicer." },
    { author: "Arjun R.", city: "Mumbai", rating: 5, date: "Oct 2026", text: "Bought this as a quiet gift and ended up ordering another one for myself." },
    { author: "Diya M.", city: "Kolkata", rating: 4, date: "Sep 2026", text: "Lovely packaging and exactly as pictured—warm, minimal and practical." },
  ];
}

export default function ProductDetail() {
  const { slug } = useParams();
  const { products, loading, error } = useProducts();
  const product = products.find((p) => p.slug === slug);
  const { addItem } = useCart();
  const { has, toggle } = useWishlist();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [customReviews, setCustomReviews] = useState([]);
  const [revName, setRevName] = useState("");
  const [revText, setRevText] = useState("");
  const [revRating, setRevRating] = useState(5);

  useEffect(() => {
    if (product?.id) recordRecentId(product.id);
  }, [product?.id]);

  if (loading) {
    return (
      <div className="py-24 text-center text-warmgrey">
        Loading product details...
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-24 text-center text-terracotta">
        Unable to load product details. Please try again later.
      </div>
    );
  }

  if (!product) {
      return (
        <div className="mx-auto max-w-6xl px-5 py-24 text-center">
          <h1 className="text-4xl">Product not found</h1>
          <Link to="/shop" className="mt-6 inline-block text-sage-dark underline">Back to shop</Link>
        </div>
      );
    }

    const off = discountPercent(product);

const bundle = (product.bundleItems || [])
  .map((id) => products.find((p) => p.id === id))
  .filter(Boolean);

const related = products
  .filter((p) => p.category === product.category && p.id !== product.id)
  .slice(0, 4);
    const cat = categories.find((c) => c.slug === product.category);
    const reviewsList = [...customReviews, ...sampleReviewsFor(product)];

    const handleAdd = () => {
      addItem(product.id, qty);
      setAdded(true);
      setTimeout(() => setAdded(false), 1800);
    };

    const submitReview = (e) => {
      e.preventDefault();
      if (revName.trim().length < 2 || revText.trim().length < 5) return;
      setCustomReviews((prev) => [
        {
          author: revName.trim(),
          city: "Verified buyer",
          rating: revRating,
          date: "Just now",
          text: revText.trim(),
        },
        ...prev,
      ]);
      setRevName("");
      setRevText("");
      setRevRating(5);
    };

    return (
      <div className="mx-auto max-w-6xl px-5 py-10">
        <Link to={`/shop?category=${product.category}`} className="inline-flex items-center gap-1 text-sm text-warmgrey hover:text-charcoal">
          <ChevronLeft size={16} /> {cat?.name || "Shop"}
        </Link>

        <div className="mt-6 grid gap-10 md:grid-cols-2">
          {/* Image */}
          <div className="aspect-[4/5] overflow-hidden rounded-t-[3rem] rounded-b-2xl border border-beige bg-sand/60 shadow-sm">
            <img
              key={product.id}
              src={product.image}
              alt={product.name}
              onError={(e) => { e.currentTarget.style.visibility = "hidden"; }}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Info */}
          <div>
            {product.badge && (
              <span
                className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${product.badge === "New"
                    ? "border border-gold/50 bg-butter text-charcoal"
                    : "bg-terracotta text-white"
                  }`}
              >
                {product.badge}
              </span>
            )}
            <h1 className="mt-3 text-3xl md:text-4xl">{product.name}</h1>

            <a href="#reviews" className="mt-3 inline-flex items-center gap-2 text-sm hover:text-olive">
              <Star size={16} className="fill-gold text-gold" />
              <span>{product.rating}</span>
              <span className="text-warmgrey underline decoration-line underline-offset-4">
                ({product.reviews + customReviews.length} reviews)
              </span>
            </a>

            <div className="mt-5 flex items-baseline gap-3">
              <span className="text-2xl">{formatPrice(product.price)}</span>
              {off > 0 && (
                <>
                  <span className="text-warmgrey line-through">{formatPrice(product.mrp)}</span>
                  <span className="text-sm font-medium text-terracotta">{off}% off</span>
                </>
              )}
            </div>

            <p className="mt-5 leading-relaxed text-warmgrey">{product.description}</p>

            {/* Plant care */}
            {product.care && (
              <div className="mt-6 grid grid-cols-3 gap-3">
                {[
                  { icon: Sun, label: "Light", value: product.care.light },
                  { icon: Droplets, label: "Water", value: product.care.water },
                  { icon: Sprout, label: "Care level", value: product.care.difficulty },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="rounded-2xl border border-gold/30 bg-butter/35 p-3 text-center">
                    <Icon className="mx-auto text-olive" size={22} />
                    <p className="mt-2 text-xs uppercase tracking-wide text-warmgrey">{label}</p>
                    <p className="mt-1 text-sm">{value}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Bundle contents */}
            {bundle.length > 0 && (
              <div className="mt-6 rounded-2xl border border-beige bg-sand/50 p-4">
                <p className="mb-3 text-sm font-medium">What&apos;s inside</p>
                <ul className="space-y-3">
                  {bundle.map((b) => (
                    <li key={b.id} className="flex items-center gap-3">
                      <div className="h-12 w-12 overflow-hidden rounded-lg bg-sand">
                        <img src={b.image} alt="" onError={(e) => { e.currentTarget.style.visibility = "hidden"; }} className="h-full w-full object-cover" />
                      </div>
                      <Link to={`/product/${b.slug}`} className="flex-1 text-sm hover:text-sage-dark">{b.name}</Link>
                      <span className="text-sm text-warmgrey">{formatPrice(b.price)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Quantity + add */}
            <div className="mt-8 flex items-center gap-4">
              <div className="flex items-center rounded-full border border-beige bg-sand/40">
                <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} className="cursor-pointer p-3" aria-label="Decrease quantity"><Minus size={16} /></button>
                <span className="w-8 text-center text-sm">{qty}</span>
                <button type="button" onClick={() => setQty(Math.min(10, qty + 1))} className="cursor-pointer p-3" aria-label="Increase quantity"><Plus size={16} /></button>
              </div>
              <button
                type="button"
                onClick={handleAdd}
                className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-olive px-7 py-3 text-sm text-ivory shadow-md shadow-olive/20 transition hover:bg-sage-dark active:scale-[0.99]"
              >
                {added ? <><Check size={18} /> Added to cart</> : "Add to cart"}
              </button>
              <button
                type="button"
                onClick={() => toggle(product.id)}
                aria-label="Toggle wishlist"
                className="cursor-pointer rounded-full border border-beige bg-sand/40 p-3 transition hover:border-terracotta"
              >
                <Heart size={18} className={has(product.id) ? "fill-terracotta text-terracotta" : ""} />
              </button>
            </div>

            <p className="mt-4 text-xs text-warmgrey">
              {product.stock <= 10 ? `Only ${product.stock} left in stock` : "In stock"} · Free delivery above ₹999
            </p>
          </div>
        </div>

        {/* Customer Reviews */}
        <section id="reviews" className="mt-20 rounded-[2.2rem] border border-gold/30 bg-sand/35 p-6 md:p-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 border-b border-beige pb-6 md:flex-row md:items-end">
              <div>
                <p className="mb-1.5 text-xs uppercase tracking-[0.3em] text-terracotta">Customer notes</p>
                <h2 className="text-3xl">Reviews ({product.reviews + customReviews.length})</h2>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-butter/65 px-4 py-2 text-sm">
                <Star size={16} className="fill-gold text-gold" />
                <span className="font-medium">{product.rating}</span>
                <span className="text-warmgrey">average rating</span>
              </div>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-2 lg:grid-cols-1">
              {reviewsList.map((r, idx) => (
                <div key={idx} className="rounded-2xl border border-beige bg-ivory/90 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: r.rating }).map((_, s) => (
                        <Star key={s} size={13} className="fill-gold text-gold" />
                      ))}
                    </div>
                    <span className="text-xs text-warmgrey">{r.date}</span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal">“{r.text}”</p>
                  <p className="mt-3 text-xs font-medium text-olive">
                    {r.author} <span className="font-normal text-warmgrey">· {r.city}</span>
                  </p>
                </div>
              ))}
            </div>

            <form onSubmit={submitReview} className="h-fit rounded-2xl border border-gold/35 bg-butter/40 p-5">
              <h3 className="text-xl">Leave a note</h3>
              <p className="mt-1 text-xs text-warmgrey">Share how this piece fits in your space.</p>
              <div className="mt-4 flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setRevRating(n)}
                    aria-label={`Rate ${n} stars`}
                    className="cursor-pointer p-0.5"
                  >
                    <Star size={18} className={n <= revRating ? "fill-gold text-gold" : "text-warmgrey/40"} />
                  </button>
                ))}
              </div>
              <input
                type="text"
                required
                value={revName}
                onChange={(e) => setRevName(e.target.value)}
                placeholder="Your name"
                className="mt-3 w-full rounded-xl border border-line bg-ivory px-3.5 py-2.5 text-sm outline-none focus:border-olive"
              />
              <textarea
                rows={3}
                required
                value={revText}
                onChange={(e) => setRevText(e.target.value)}
                placeholder="Your review..."
                className="mt-3 w-full rounded-xl border border-line bg-ivory px-3.5 py-2.5 text-sm outline-none focus:border-olive"
              />
              <button className="mt-3 w-full cursor-pointer rounded-full bg-terracotta py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-terracotta/90">
                Post review
              </button>
            </form>
          </div>
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-20">
            <h2 className="text-3xl">You may also like</h2>
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    );
  }
