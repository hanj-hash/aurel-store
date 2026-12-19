import { useState } from "react";
import { Link } from "react-router-dom";
import { Truck, RotateCcw, ShieldCheck, Gift, Leaf, Star } from "lucide-react";
import ProductCard from "../components/ProductCard";
import Reveal from "../components/Reveal";
import Tilt from "../components/Tilt";
import RecentlyViewed from "../components/RecentlyViewed";
import { categories, spaces } from "../data/products";

import { useProducts } from "../context/ProductContext";

const words = ["Plants", "Candles", "Journals", "Desk essentials", "Gift sets", "Home decor"];

const values = [
  { icon: Truck, title: "Free delivery", text: "On orders above ₹999" },
  { icon: RotateCcw, title: "Easy returns", text: "Within 7 days" },
  { icon: ShieldCheck, title: "Secure payment", text: "Safe checkout" },
  { icon: Gift, title: "Gift ready", text: "Curated sets" },
];

const hide = (e) => { e.currentTarget.style.visibility = "hidden"; };
const cardShape = "rounded-t-[3.25rem] rounded-b-2xl";

export default function Home() {
  const [done, setDone] = useState(false);
  const { products, loading, error } = useProducts();

  const featured = products
    .filter((p) => p.badge === "Bestseller" || p.badge === "New")
    .slice(0, 8);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-ivory via-sand/70 to-blush/45">
        {/* Bold editorial kolagi color-theme blocks */}
        <div className="pointer-events-none absolute -right-24 top-0 hidden h-full w-[44%] rounded-bl-[6rem] bg-olive/12 lg:block" />
        <div className="pointer-events-none absolute -left-20 top-12 h-64 w-64 rounded-full bg-sage/25 blur-3xl float-slow" />
        <div className="pointer-events-none absolute bottom-0 right-1/3 h-64 w-64 rounded-full bg-terracotta/15 blur-3xl float-slower" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 md:grid-cols-2 md:py-20">
          <div>
            <span className="rise mb-5 inline-flex items-center gap-2 rounded-full border border-olive/20 bg-olive/10 px-4 py-1.5 text-[11px] uppercase tracking-[0.28em] text-olive" style={{ animationDelay: "100ms" }}>
              <span className="h-2 w-2 rounded-full bg-terracotta" />
              New collection
            </span>
            <h1 className="rise text-4xl leading-[1.1] md:text-6xl" style={{ animationDelay: "250ms" }}>
              Considered things for <span className="text-olive">home</span>, desk and <span className="text-terracotta">gifting</span>.
            </h1>
            <p className="rise mt-5 max-w-md text-warmgrey" style={{ animationDelay: "420ms" }}>
              Plants, candles, journals and quiet little details, chosen to make everyday spaces feel calmer.
            </p>
            <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "580ms" }}>
              <Link to="/shop" className="rounded-full bg-olive px-7 py-3 text-sm text-ivory shadow-lg shadow-olive/25 transition hover:-translate-y-0.5 hover:bg-sage-dark">
                Shop the collection
              </Link>
              <Link to="/gift-box" className="rounded-full border border-terracotta/60 bg-ivory/70 px-7 py-3 text-sm text-charcoal transition hover:-translate-y-0.5 hover:border-terracotta hover:bg-terracotta hover:text-ivory">
                Build a gift box
              </Link>
            </div>

            {/* Subtle Aurel palette swatch strip */}
            <div className="rise mt-9 flex items-center gap-2.5" style={{ animationDelay: "700ms" }} aria-hidden="true">
              <span className="h-3 w-8 rounded-full bg-olive" />
              <span className="h-3 w-3 rounded-full bg-sage" />
              <span className="h-3 w-6 rounded-full bg-terracotta" />
              <span className="h-3 w-3 rounded-full bg-gold" />
              <span className="h-3 w-5 rounded-full bg-blush" />
            </div>
          </div>

          <div className="rise relative mx-auto w-full max-w-md" style={{ animationDelay: "350ms" }}>
            {/* Signature color-theme kolagi backing behind the shaped photo */}
            <div className="float-slower pointer-events-none absolute -right-5 -top-5 h-44 w-36 rounded-t-full rounded-b-3xl bg-olive/85 shadow-lg shadow-olive/15" />
            <div className="float-slow pointer-events-none absolute -bottom-5 -left-5 h-32 w-40 rounded-3xl bg-terracotta/85 shadow-lg shadow-terracotta/15" />
            <div className="float-slower pointer-events-none absolute -left-7 top-1/4 h-24 w-24 shape-pebble bg-sage/55" />
            <div className="float-slow pointer-events-none absolute -right-6 bottom-20 h-24 w-24 rounded-full border-2 border-gold/75" />
            <div className="float-slower pointer-events-none absolute left-1/3 -top-4 h-4 w-4 rounded-full bg-gold" />

            <Tilt max={5}>
              <div className="relative aspect-[5/6] w-full drop-shadow-xl">
                <svg
                  viewBox="0 0 400 480"
                  className="h-full w-full"
                  role="img"
                  aria-label="Aurel home collection"
                >
                  <defs>
                    <clipPath id="hero-collage">
                      {/* Left tall arch */}
                      <path d="M12 110C12 50.353 60.353 2 120 2C179.647 2 228 50.353 228 110V364C228 377.255 217.255 388 204 388H36C22.745 388 12 377.255 12 364V110Z" />
                      {/* Top-right soft squircle */}
                      <rect x="244" y="24" width="144" height="196" rx="34" />
                      {/* Middle-right organic petal */}
                      <path d="M244 276C244 252.804 262.804 234 286 234H364C377.255 234 388 244.745 388 258V346C388 369.196 369.196 388 346 388H268C254.745 388 244 377.255 244 364V276Z" />
                      {/* Bottom wide pill */}
                      <rect x="38" y="404" width="324" height="68" rx="34" />
                    </clipPath>
                  </defs>
                  {/* Warm sand backing shapes */}
                  <g fill="#E8DFD0">
                    <path d="M12 110C12 50.353 60.353 2 120 2C179.647 2 228 50.353 228 110V364C228 377.255 217.255 388 204 388H36C22.745 388 12 377.255 12 364V110Z" />
                    <rect x="244" y="24" width="144" height="196" rx="34" />
                    <path d="M244 276C244 252.804 262.804 234 286 234H364C377.255 234 388 244.745 388 258V346C388 369.196 369.196 388 346 388H268C254.745 388 244 377.255 244 364V276Z" />
                    <rect x="38" y="404" width="324" height="68" rx="34" />
                  </g>
                  <image
                    href="/images/hero.jpg"
                    width="400"
                    height="480"
                    preserveAspectRatio="xMidYMid slice"
                    clipPath="url(#hero-collage)"
                  />
                </svg>
              </div>
            </Tilt>

            <div className="float-slow absolute -left-4 bottom-24 flex items-center gap-2 rounded-full border border-line bg-white/95 px-4 py-2 text-sm shadow-lg backdrop-blur">
              <Leaf size={16} className="text-sage-dark" /> Free delivery above ₹999
            </div>
            <div className="float-slower absolute -right-3 bottom-8 flex items-center gap-1.5 rounded-full border border-line bg-white/95 px-4 py-2 text-sm shadow-lg backdrop-blur">
              <Star size={14} className="fill-gold text-gold" /> 4.8 rated
            </div>
          </div>
        </div>
      </section>


      {/* Word strip */}
      <div className="overflow-hidden border-y border-gold/35 bg-butter/55 py-4">
        <div className="marquee-track">
          {[...words, ...words, ...words, ...words].map((w, i) => (
            <span key={i} className="mx-6 flex items-center gap-6 font-display text-xl text-olive">
              {w} <Leaf size={16} className="fill-olive/20 text-olive" />
            </span>
          ))}
        </div>
      </div>

      {/* Categories */}
      <section className="mx-auto max-w-6xl px-5 pt-20">
        <Reveal>
          <div className="flex items-end justify-between">
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.3em] text-terracotta">Curated rooms</p>
              <h2 className="text-3xl md:text-4xl">Shop by category</h2>
            </div>
            <div className="hidden items-center gap-2 sm:flex" aria-hidden="true">
              <span className="h-3 w-3 rounded-full bg-terracotta/80" />
              <span className="h-3 w-6 rounded-full bg-sage/50" />
              <span className="h-3 w-3 rounded-full bg-gold/80" />
            </div>
          </div>
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3">
          {categories.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 3) * 100}>
              <Link to={`/shop?category=${c.slug}`} className="group block text-center">
                <div className={`aspect-[4/5] overflow-hidden ${cardShape} border border-line/70 bg-sand transition duration-500 group-hover:-translate-y-2 group-hover:shadow-xl group-hover:shadow-sage-dark/15`}>
                  <img src={c.image} alt={c.name} loading="lazy" onError={hide} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                </div>
                <p className="mt-4 font-display text-xl">{c.name}</p>
                <p className="text-sm text-warmgrey">{c.blurb}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Shop by Space */}
      <section className="mx-auto max-w-6xl px-5 pt-24">
        <Reveal>
          <p className="mb-2 text-xs uppercase tracking-[0.3em] text-terracotta">
            Find your corner
          </p>
          <h2 className="text-3xl md:text-4xl">Shop by space</h2>
          <p className="mt-3 text-sm text-warmgrey">
            Thoughtful pieces for every corner of your home.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
          {spaces.map((space, i) => (
            <Reveal key={space.slug} delay={(i % 5) * 80}>
              <Link to={`/spaces/${space.slug}`} className="group block text-center">
                <div className={`aspect-[4/5] overflow-hidden ${cardShape} border border-line/70 bg-sand transition duration-500 group-hover:-translate-y-2 group-hover:shadow-xl group-hover:shadow-sage-dark/15`}>
                  <img
                    src={space.image}
                    alt={space.name}
                    loading="lazy"
                    onError={hide}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="mt-4 font-display text-xl">{space.name}</p>
                <p className="mt-1 text-xs leading-relaxed text-warmgrey">{space.description}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="mt-24 border-y border-line/70 bg-sand/45 py-20">
        {loading ? (
          <p className="py-12 text-center text-warmgrey">
            Loading our favourites...
          </p>
        ) : error ? (
          <p className="py-12 text-center text-terracotta">
            Unable to load products. Please try again later.
          </p>
        ) : (
          <div className="mx-auto max-w-6xl px-5">
            <Reveal>
              <div className="flex items-end justify-between">
                <div>
                  <p className="mb-2 text-xs uppercase tracking-[0.3em] text-terracotta">Most loved</p>
                  <h2 className="text-3xl md:text-4xl">Favourites</h2>
                </div>
                <Link to="/shop" className="text-sm font-medium text-terracotta underline underline-offset-4 hover:text-olive">View all</Link>
              </div>
            </Reveal>
            <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
              {featured.map((p, i) => (
                <Reveal key={p.id} delay={(i % 4) * 90}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Story */}
      <section className="relative overflow-hidden bg-olive text-ivory">
        <div className="float-slower pointer-events-none absolute -right-16 top-10 h-64 w-64 rounded-full border-2 border-gold/40" />
        <div className="float-slow pointer-events-none absolute bottom-10 right-1/3 h-4 w-4 rounded-full bg-gold" />
        <div className="float-slower pointer-events-none absolute left-1/2 top-16 h-3 w-3 rounded-full bg-blush" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-5 py-24 md:grid-cols-2">
          <Reveal>
            <div className="relative mx-auto max-w-sm">
              <div className="shape-leaf aspect-[4/5] overflow-hidden bg-sage-dark">
                <img src="/images/story.jpg" alt="Our story" loading="lazy" onError={hide} className="h-full w-full object-cover" />
              </div>
              <div className="shape-pebble float-slow absolute -bottom-8 -right-8 h-40 w-40 overflow-hidden border-4 border-olive bg-beige">
                <img src="/images/story2.jpg" alt="" loading="lazy" onError={hide} className="h-full w-full object-cover" />
              </div>
              <svg viewBox="0 0 120 120" className="spin-slow absolute -left-8 -top-8 h-28 w-28 text-gold" aria-hidden="true">
                <defs><path id="ring" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
                <text fontSize="11" letterSpacing="3" fill="currentColor">
                  <textPath href="#ring" textLength="282" lengthAdjust="spacing">SLOW · LIVING · AUREL · </textPath>
                </text>
              </svg>
              <div className="float-slower absolute -left-4 bottom-12 h-6 w-6 rounded-full bg-gold" />
            </div>
          </Reveal>

          <Reveal delay={150}>
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-ivory/70">Our story</p>
            <h2 className="text-3xl md:text-4xl">Slow, beautiful things for everyday spaces.</h2>
            <p className="mt-5 text-ivory/80">
              Aurel began with a simple idea: the small things around you shape how a day feels.
              Every piece is chosen for quality, calm colours and lasting use.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4 text-center">
              {[["24", "Curated pieces"], ["₹999+", "Free delivery"], ["7 days", "Easy returns"]].map(([n, l]) => (
                <div key={l} className="rounded-2xl border border-ivory/20 bg-ivory/5 px-2 py-4">
                  <p className="font-display text-2xl text-gold">{n}</p>
                  <p className="mt-1 text-xs text-ivory/70">{l}</p>
                </div>
              ))}
            </div>
            <Link to="/shop" className="mt-8 inline-block rounded-full bg-ivory px-7 py-3 text-sm text-charcoal transition hover:-translate-y-0.5 hover:bg-sand">Explore the shop</Link>
          </Reveal>
        </div>
      </section>
      {/* Values */}
      <section className="border-y border-gold/25 bg-butter/40 py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 md:grid-cols-4">
          {values.map(({ icon: Icon, title, text }, i) => {
            const tileShapes = ["shape-arch", "shape-pebble", "shape-leaf", "shape-squircle"];
            const tileBgs = [
              "bg-butter border border-gold/40 text-olive",
              "bg-blush/90 border border-terracotta/30 text-terracotta",
              "bg-ivory border border-gold/30 text-olive",
              "bg-terracotta/15 border border-terracotta/30 text-terracotta",
            ];
            return (
              <Reveal
                key={title}
                delay={i * 100}
                className="rounded-3xl border border-gold/25 bg-ivory/90 px-4 py-6 text-center transition hover:-translate-y-1 hover:shadow-md hover:shadow-terracotta/10"
              >
                <div className={`mx-auto flex h-14 w-14 items-center justify-center ${tileShapes[i]} ${tileBgs[i]}`}>
                  <Icon size={22} />
                </div>
                <p className="mt-3 font-medium">{title}</p>
                <p className="text-sm text-warmgrey">{text}</p>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Recently viewed */}
      <RecentlyViewed />

      {/* Newsletter */}
      <Reveal className="mx-auto max-w-4xl px-5 pt-20">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-line bg-gradient-to-br from-butter/60 via-sand/80 to-blush/60 px-6 py-14 text-center md:px-14">
          <div className="float-slower pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border-2 border-gold/40" />
          <div className="float-slow pointer-events-none absolute -bottom-8 -left-8 h-28 w-28 shape-leaf bg-sage/20" />
          <div className="float-slower pointer-events-none absolute left-10 top-8 h-3 w-3 rounded-full bg-terracotta/60" />

          <p className="relative mb-2 text-xs uppercase tracking-[0.3em] text-terracotta">Notes from Aurel</p>
          <h2 className="relative text-3xl md:text-4xl">Join the Aurel list</h2>
          <p className="relative mx-auto mt-3 max-w-md text-warmgrey">
            New arrivals and quiet offers, once in a while.
          </p>
          {done ? (
            <p className="relative mt-6 font-medium text-olive">Thank you for subscribing.</p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setDone(true);
              }}
              className="relative mx-auto mt-7 flex max-w-lg flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                placeholder="Your email"
                className="flex-1 rounded-full border border-line bg-white px-5 py-3 text-sm outline-none focus:border-terracotta"
              />
              <button className="cursor-pointer rounded-full bg-terracotta px-7 py-3 text-sm font-medium text-white shadow-md shadow-terracotta/25 transition hover:bg-terracotta/90">
                Subscribe
              </button>
            </form>
          )}
        </div>
      </Reveal>
    </div>
  );
}