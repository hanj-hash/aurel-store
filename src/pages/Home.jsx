import { useState } from "react";
import { Link } from "react-router-dom";
import { Truck, RotateCcw, ShieldCheck, Gift } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { categories, products } from "../data/products";

const featured = products.filter((p) => p.badge === "Bestseller" || p.badge === "New").slice(0, 8);

const values = [
  { icon: Truck, title: "Free delivery", text: "On orders above ₹999" },
  { icon: RotateCcw, title: "Easy returns", text: "Within 7 days" },
  { icon: ShieldCheck, title: "Secure payment", text: "Safe checkout" },
  { icon: Gift, title: "Gift ready", text: "Curated sets" },
];

export default function Home() {
  const [done, setDone] = useState(false);

  return (
    <div>
      {/* Hero */}
      <section className="bg-sand">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-2 md:py-20">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-sage-dark">New collection</p>
            <h1 className="text-4xl leading-tight md:text-6xl">
              Considered things for home, desk and gifting.
            </h1>
            <p className="mt-5 max-w-md text-warmgrey">
              Plants, candles, journals and quiet little details, chosen to make everyday spaces feel calmer.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/shop" className="rounded-full bg-sage-dark px-7 py-3 text-sm text-white transition hover:bg-olive">
                Shop the collection
              </Link>
              <Link to="/shop?category=gifting" className="rounded-full border border-charcoal px-7 py-3 text-sm transition hover:bg-charcoal hover:text-ivory">
                Gift sets
              </Link>
            </div>
          </div>
          <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-beige">
            <img src="/images/hero.jpg" alt="Aurel home collection" onError={(e) => { e.currentTarget.style.visibility = "hidden"; }} className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-6xl px-5 pt-20">
        <h2 className="text-3xl">Shop by category</h2>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
          {categories.map((c) => (
            <Link key={c.slug} to={`/shop?category=${c.slug}`} className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-sand">
              <img src={c.image} alt={c.name} loading="lazy" onError={(e) => { e.currentTarget.style.visibility = "hidden"; }} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
              <div className="absolute bottom-4 left-4 text-ivory">
                <p className="font-display text-xl">{c.name}</p>
                <p className="text-xs text-ivory/80">{c.blurb}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-6xl px-5 pt-20">
        <div className="flex items-end justify-between">
          <h2 className="text-3xl">Favourites</h2>
          <Link to="/shop" className="text-sm text-sage-dark underline">View all</Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
          {featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Story */}
      <section className="mt-20 bg-olive text-ivory">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2">
          <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-sage-dark">
            <img src="/images/story.jpg" alt="Our story" loading="lazy" onError={(e) => { e.currentTarget.style.visibility = "hidden"; }} className="h-full w-full object-cover" />
          </div>
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-ivory/70">Our story</p>
            <h2 className="text-3xl md:text-4xl">Slow, beautiful things for everyday spaces.</h2>
            <p className="mt-5 text-ivory/80">
              Aurel began with a simple idea: the small things around you shape how a day feels.
              Every piece is chosen for quality, calm colours and lasting use.
            </p>
            <Link to="/shop" className="mt-7 inline-block rounded-full bg-ivory px-7 py-3 text-sm text-charcoal transition hover:bg-sand">
              Explore the shop
            </Link>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-5 py-16 md:grid-cols-4">
        {values.map(({ icon: Icon, title, text }) => (
          <div key={title} className="text-center">
            <Icon className="mx-auto text-sage-dark" />
            <p className="mt-3 font-medium">{title}</p>
            <p className="text-sm text-warmgrey">{text}</p>
          </div>
        ))}
      </section>

      {/* Newsletter */}
      <section className="mx-auto max-w-2xl px-5 text-center">
        <h2 className="text-3xl">Join the Aurel list</h2>
        <p className="mt-3 text-warmgrey">New arrivals and quiet offers, once in a while.</p>
        {done ? (
          <p className="mt-6 text-sage-dark">Thank you for subscribing.</p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="mt-6 flex flex-col gap-3 sm:flex-row">
            <input type="email" required placeholder="Your email" className="flex-1 rounded-full border border-line bg-white px-5 py-3 text-sm outline-none focus:border-sage-dark" />
            <button className="rounded-full bg-sage-dark px-7 py-3 text-sm text-white transition hover:bg-olive">Subscribe</button>
          </form>
        )}
      </section>
    </div>
  );
}