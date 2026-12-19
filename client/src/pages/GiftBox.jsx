import { useEffect, useState } from "react";
import { Check, Gift, Sparkles, ShoppingBag } from "lucide-react";
import Reveal from "../components/Reveal";
import { formatPrice } from "../data/products";
import { useProducts } from "../context/ProductContext";
import { useCart } from "../context/CartContext";

export default function GiftBox() {
  const { products, loading, error } = useProducts();
  const { addGiftBox, openDrawer } = useCart();

  const stepOneItems = products
    .filter((p) => p.category === "plants" || p.category === "home-decor")
    .slice(0, 4);

  const stepTwoItems = products
    .filter((p) => p.category === "stationery" || p.category === "workspace")
    .slice(0, 4);

  const [first, setFirst] = useState(null);
  const [second, setSecond] = useState(null);
  const [note, setNote] = useState("");
  const [wrapStyle, setWrapStyle] = useState("Sage linen & twine");

  useEffect(() => {
    if (stepOneItems.length > 0) {
      setFirst((current) => current || stepOneItems[0]);
    }

    if (stepTwoItems.length > 0) {
      setSecond((current) => current || stepTwoItems[0]);
    }
  }, [products]);

  const rawTotal = (first?.price || 0) + (second?.price || 0);
  const bundlePrice = Math.round(rawTotal * 0.9);
  const savings = rawTotal - bundlePrice;

  const handleAddGiftBox = () => {
    if (!first || !second) return;

    addGiftBox({ first, second, wrapStyle, note, bundlePrice, rawTotal, savings });
    openDrawer();
  };

  if (loading) {
    return (
      <div className="py-24 text-center text-warmgrey">
        Loading gift box products...
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-24 text-center text-terracotta">
        Unable to load gift box products. Please try again later.
      </div>
    );
  }

  if (!first || !second) {
    return (
      <div className="py-24 text-center text-warmgrey">
        Gift box products are currently unavailable.
      </div>
    );
  }
  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.2rem] border border-gold/30 bg-gradient-to-br from-sand/80 via-butter/45 to-blush/55 px-7 py-10 md:px-12">
          <div className="float-slower pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border-2 border-gold/55" />
          <div className="pointer-events-none absolute bottom-3 right-14 h-12 w-12 shape-pebble bg-butter/80" />
          <p className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-butter/70 px-3 py-1 text-xs uppercase tracking-[0.25em] text-olive">
            <Sparkles size={13} className="text-gold" /> Custom curated · 10% bundle savings
          </p>
          <h1 className="text-4xl md:text-5xl">Build your own gift box</h1>
          <p className="mt-2 max-w-xl text-warmgrey">
            Pair a living plant or home accent with desk stationery, finished with Aurel wrapping and a personal card.
          </p>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-10 lg:grid-cols-3">
        <div className="space-y-10 lg:col-span-2">
          {/* Step 1 */}
          <section>
            <p className="text-xs uppercase tracking-[0.25em] text-terracotta">Step 01</p>
            <h2 className="mt-1 text-2xl">Choose a plant or home accent</h2>
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stepOneItems.map((p) => {
                const selected = first?.id === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setFirst(p)}
                    className={`group cursor-pointer rounded-2xl border p-2.5 text-left transition ${
                      selected
                        ? "border-sage-dark bg-sand/50 shadow-sm"
                        : "border-line bg-white hover:border-sage-dark/60"
                    }`}
                  >
                    <div className="relative aspect-[4/5] overflow-hidden rounded-t-[2rem] rounded-b-xl bg-sand">
                      <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
                      {selected && (
                        <span className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-sage-dark text-white">
                          <Check size={13} />
                        </span>
                      )}
                    </div>
                    <p className="mt-2.5 line-clamp-1 text-xs font-medium text-charcoal">{p.name}</p>
                    <p className="text-xs text-warmgrey">{formatPrice(p.price)}</p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Step 2 */}
          <section>
            <p className="text-xs uppercase tracking-[0.25em] text-terracotta">Step 02</p>
            <h2 className="mt-1 text-2xl">Pair with stationery or desk</h2>
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stepTwoItems.map((p) => {
                const selected = second?.id === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSecond(p)}
                    className={`group cursor-pointer rounded-2xl border p-2.5 text-left transition ${
                      selected
                        ? "border-sage-dark bg-sand/50 shadow-sm"
                        : "border-line bg-white hover:border-sage-dark/60"
                    }`}
                  >
                    <div className="relative aspect-[4/5] overflow-hidden rounded-t-[2rem] rounded-b-xl bg-sand">
                      <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
                      {selected && (
                        <span className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-sage-dark text-white">
                          <Check size={13} />
                        </span>
                      )}
                    </div>
                    <p className="mt-2.5 line-clamp-1 text-xs font-medium text-charcoal">{p.name}</p>
                    <p className="text-xs text-warmgrey">{formatPrice(p.price)}</p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Step 3 */}
          <section>
            <p className="text-xs uppercase tracking-[0.25em] text-terracotta">Step 03</p>
            <h2 className="mt-1 text-2xl">Add a finishing touch</h2>
            <div className="mt-4 rounded-3xl border border-gold/30 bg-butter/40 p-6">
              <div className="flex flex-wrap gap-2.5">
                {["Sage linen & twine", "Warm sand & gold ribbon", "Blush paper & dried sprig"].map((style) => (
                  <button
                    key={style}
                    type="button"
                    onClick={() => setWrapStyle(style)}
                    className={`cursor-pointer rounded-full border px-4 py-2 text-xs transition ${
                      wrapStyle === style
                        ? "border-sage-dark bg-sage-dark text-white"
                        : "border-line bg-ivory text-charcoal hover:border-sage-dark"
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
              <textarea
                rows={2}
                maxLength={160}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Write a personal note for the gift card (optional)..."
                className="mt-4 w-full rounded-2xl border border-line bg-ivory/60 px-4 py-3 text-sm outline-none focus:border-sage-dark"
              />
            </div>
          </section>
        </div>

        {/* Sticky summary */}
        <aside className="h-fit rounded-[2rem] border border-terracotta/25 bg-sand/75 p-6 shadow-sm lg:sticky lg:top-28">
          <div className="flex items-center gap-2 text-terracotta">
            <Gift size={18} />
            <h2 className="text-2xl text-charcoal">Your gift box</h2>
          </div>

          <ul className="mt-5 space-y-3 border-b border-line pb-5">
            {[first, second].filter(Boolean).map((item) => (
              <li key={item.id} className="flex items-center gap-3 text-sm">
                <img src={item.image} alt="" className="h-12 w-12 shrink-0 rounded-xl bg-sand object-cover" />
                <span className="flex-1 truncate">{item.name}</span>
                <span className="text-warmgrey">{formatPrice(item.price)}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between text-warmgrey">
              <span>Wrap</span>
              <span className="text-charcoal">{wrapStyle}</span>
            </div>
            <div className="flex justify-between text-sage-dark">
              <span>Bundle savings (10%)</span>
              <span>-{formatPrice(savings)}</span>
            </div>
            <div className="flex justify-between border-t border-line pt-3 text-base font-medium">
              <span>Box estimate</span>
              <span className="font-display text-2xl">{formatPrice(bundlePrice)}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAddGiftBox}
            className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-sage-dark py-3.5 text-sm font-medium text-white shadow-md shadow-sage-dark/20 transition hover:bg-olive"
          >
            <ShoppingBag size={16} /> Add gift box to bag
          </button>
          <p className="mt-2.5 text-center text-xs text-warmgrey">
            Adds both pieces to your bag ready for checkout.
          </p>
        </aside>
      </div>
    </div>
  );
}
