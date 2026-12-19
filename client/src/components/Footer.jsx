import { Link } from "react-router-dom";
import LogoMark from "./LogoMark";

export default function Footer() {
  const linkCls = "inline-block transition hover:text-gold hover:translate-x-0.5";

  return (
    <footer className="relative mt-24 overflow-hidden rounded-t-[2.5rem] bg-olive text-ivory md:rounded-t-[3.5rem]">
      {/* Story-inspired kolagi background accents */}
      <div className="float-slower pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border-2 border-gold/30" />
      <div className="float-slow pointer-events-none absolute -bottom-12 -left-10 h-44 w-44 shape-leaf bg-ivory/5" />
      <div className="float-slower pointer-events-none absolute right-1/4 top-10 h-3.5 w-3.5 rounded-full bg-blush/70" />
      <div className="float-slow pointer-events-none absolute bottom-14 right-12 h-24 w-24 shape-pebble border border-ivory/15 bg-ivory/5" />
      <div className="pointer-events-none absolute left-1/3 top-14 h-2.5 w-2.5 rounded-full bg-gold/80" />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-3"
          >
            <LogoMark size={38} variant="dark" />
            <p className="font-display text-3xl tracking-[0.3em]">AUREL</p>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/80">
            Considered things for home, desk and gifting. Chosen for quality, calm colours and lasting use.
          </p>

          {/* Mini story-style highlight pills */}
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="rounded-full border border-ivory/20 bg-ivory/5 px-4 py-1.5 text-xs text-ivory/90">
              Free delivery <span className="text-gold">₹999+</span>
            </span>
            <span className="rounded-full border border-ivory/20 bg-ivory/5 px-4 py-1.5 text-xs text-ivory/90">
              <span className="text-gold">7-day</span> easy returns
            </span>
          </div>
        </div>

        <div className="rounded-3xl border border-ivory/15 bg-ivory/5 p-6">
          <p className="mb-3 text-xs uppercase tracking-[0.25em] text-gold">Shop</p>
          <ul className="space-y-2.5 text-sm text-ivory/85">
            <li><Link to="/shop?category=plants" className={linkCls}>Plants</Link></li>
            <li><Link to="/shop?category=home-decor" className={linkCls}>Home Decor</Link></li>
            <li><Link to="/shop?category=stationery" className={linkCls}>Stationery</Link></li>
            <li><Link to="/shop?category=gifting" className={linkCls}>Gifting</Link></li>
          </ul>
        </div>

        <div className="rounded-3xl border border-ivory/15 bg-ivory/5 p-6">
          <p className="mb-3 text-xs uppercase tracking-[0.25em] text-gold">Help</p>
          <ul className="space-y-2.5 text-sm text-ivory/85">
            <li><Link to="/orders" className={linkCls}>Orders</Link></li>
            <li><Link to="/cart" className={linkCls}>Cart</Link></li>
            <li><Link to="/wishlist" className={linkCls}>Wishlist</Link></li>
            <li><Link to="/shipping-returns" className={linkCls}>Shipping and returns</Link></li>
            <li><Link to="/contact" className={linkCls}>Contact us</Link></li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-ivory/15 py-5 text-center text-xs text-ivory/70">
        © 2026 Aurel. Slow, beautiful things for everyday spaces.
      </div>
    </footer>
  );
}
