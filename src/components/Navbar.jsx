import { useEffect, useMemo, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { ShoppingBag, Heart, Menu, X, Search } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { products, formatPrice } from "../data/products";
import LogoMark from "./LogoMark";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/shop", label: "Shop", end: true },
  { to: "/shop?category=plants", label: "Plants" },
  { to: "/shop?category=home-decor", label: "Decor" },
  { to: "/gift-box", label: "Gift Box" },
  { to: "/orders", label: "Orders" },
];

export default function Navbar() {
  const { count, openDrawer } = useCart();
  const { count: wishCount } = useWishlist();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [focused, setFocused] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const searchRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const matches = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return [];
    return products
      .filter((p) => `${p.name} ${p.description} ${p.category}`.toLowerCase().includes(term))
      .slice(0, 5);
  }, [q]);

  useEffect(() => {
    const onDocClick = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setFocused(false);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") setFocused(false);
    };
    document.addEventListener("mousedown", onDocClick);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const submit = (e) => {
    e.preventDefault();
    navigate(`/shop?q=${encodeURIComponent(q.trim())}`);
    setFocused(false);
    setOpen(false);
  };

  const isLinkActive = (l) => {
    const full = `${location.pathname}${location.search}`;
    if (l.to === "/") return location.pathname === "/";
    if (l.to === "/shop") return location.pathname === "/shop" && !location.search;
    return full === l.to || location.pathname === l.to;
  };

  const badge = "absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[11px] text-white";

  return (
    <header className="sticky top-0 z-40">
      {/* Collapsing delivery bar on scroll */}
      <div
        className={`overflow-hidden bg-sage-dark text-center text-[11px] uppercase tracking-[0.24em] text-ivory transition-all duration-300 ${
          scrolled ? "max-h-0 py-0 opacity-0" : "max-h-10 py-1.5 opacity-100"
        }`}
      >
        Complimentary delivery on orders above <span className="font-medium text-butter">₹999</span>
      </div>

      {/* Scroll-reactive floating sand pill */}
      <div className={`transition-all duration-300 ${scrolled ? "px-3 pt-2.5 md:px-6" : ""}`}>
        <nav
          className={`border-beige bg-sand/95 backdrop-blur-md transition-all duration-300 ${
            scrolled
              ? "mx-auto max-w-6xl rounded-full border shadow-lg shadow-olive/10"
              : "border-b shadow-sm shadow-olive/5"
          }`}
        >
          <div className={`mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 ${scrolled ? "py-3" : "py-4"}`}>
            <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
              {open ? <X /> : <Menu />}
            </button>

            <Link
              to="/"
              onClick={() => {
                setOpen(false);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex shrink-0 items-center gap-2.5"
            >
              <LogoMark size={30} />
              <span className="font-display text-2xl tracking-[0.3em]">AUREL</span>
            </Link>

            <div className="hidden items-center gap-7 md:flex">
              {links.map((l) => {
                const active = isLinkActive(l);
                return (
                  <NavLink
                    key={l.label}
                    to={l.to}
                    end={l.end}
                    className={`relative py-1 text-sm transition hover:text-olive ${
                      active ? "font-medium text-olive" : "text-charcoal/85"
                    }`}
                  >
                    {l.label}
                    {active && (
                      <span className="absolute -bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-terracotta" />
                    )}
                  </NavLink>
                );
              })}
            </div>

            <div className="flex shrink-0 items-center gap-4">
              <div ref={searchRef} className="relative hidden lg:block">
                <form onSubmit={submit} className="flex items-center rounded-full border border-line bg-ivory/90 px-3 py-1.5">
                  <Search size={16} className="text-warmgrey" />
                  <input
                    value={q}
                    onFocus={() => setFocused(true)}
                    onChange={(e) => { setQ(e.target.value); setFocused(true); }}
                    placeholder="Search"
                    className="w-32 bg-transparent px-2 text-sm outline-none transition-all focus:w-44"
                  />
                  {q && (
                    <button
                      type="button"
                      onClick={() => setQ("")}
                      aria-label="Clear search"
                      className="text-warmgrey hover:text-charcoal"
                    >
                      <X size={14} />
                    </button>
                  )}
                </form>

                {focused && q.trim().length > 0 && (
                  <div className="absolute right-0 top-full mt-2 w-80 overflow-hidden rounded-2xl border border-line bg-ivory shadow-xl">
                    {matches.length === 0 ? (
                      <p className="px-4 py-5 text-center text-sm text-warmgrey">No pieces match “{q.trim()}”</p>
                    ) : (
                      <>
                        <ul className="divide-y divide-line">
                          {matches.map((p) => (
                            <li key={p.id}>
                              <Link
                                to={`/product/${p.slug}`}
                                onClick={() => { setFocused(false); setQ(""); }}
                                className="flex items-center gap-3 px-4 py-2.5 transition hover:bg-sand/50"
                              >
                                <img
                                  src={p.image}
                                  alt=""
                                  className="h-11 w-11 shrink-0 rounded-lg bg-sand object-cover"
                                />
                                <div className="min-w-0 flex-1">
                                  <p className="truncate text-sm font-medium text-charcoal">{p.name}</p>
                                  <p className="text-xs text-warmgrey">{formatPrice(p.price)}</p>
                                </div>
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <Link
                          to={`/shop?q=${encodeURIComponent(q.trim())}`}
                          onClick={() => setFocused(false)}
                          className="block border-t border-line bg-sand/40 px-4 py-2.5 text-center text-xs font-medium text-sage-dark hover:bg-sand"
                        >
                          View all results for “{q.trim()}”
                        </Link>
                      </>
                    )}
                  </div>
                )}
              </div>

              <Link to="/wishlist" aria-label="Wishlist" className="relative">
                <Heart size={22} />
                {wishCount > 0 && <span className={`${badge} bg-sage-dark`}>{wishCount}</span>}
              </Link>

              <button
                type="button"
                onClick={openDrawer}
                aria-label="Open bag"
                className="relative cursor-pointer"
              >
                <ShoppingBag size={22} />
                {count > 0 && (
                  <span key={count} className={`pop ${badge} bg-terracotta`}>{count}</span>
                )}
              </button>
            </div>
          </div>

          {open && (
            <div className="border-t border-beige px-5 pb-5 md:hidden">
              <form onSubmit={submit} className="my-4 flex items-center rounded-full border border-line bg-ivory px-3 py-2">
                <Search size={16} className="text-warmgrey" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search products"
                  className="w-full bg-transparent px-2 text-sm outline-none"
                />
              </form>
              <div className="flex flex-col gap-4">
                {links.map((l) => (
                  <Link key={l.label} to={l.to} onClick={() => setOpen(false)}>{l.label}</Link>
                ))}
                <Link to="/wishlist" onClick={() => setOpen(false)}>Wishlist ({wishCount})</Link>
                <Link to="/orders" onClick={() => setOpen(false)}>Orders</Link>
                <Link to="/cart" onClick={() => setOpen(false)}>Cart ({count})</Link>
              </div>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
