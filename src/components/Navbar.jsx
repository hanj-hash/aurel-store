import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { ShoppingBag, Heart, Menu, X, Search } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const links = [
  { to: "/shop", label: "Shop" },
  { to: "/shop?category=plants", label: "Plants" },
  { to: "/shop?category=home-decor", label: "Decor" },
  { to: "/shop?category=gifting", label: "Gifting" },
];

export default function Navbar() {
  const { count } = useCart();
  const { count: wishCount } = useWishlist();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    navigate(`/shop?q=${encodeURIComponent(q.trim())}`);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-olive py-2 text-center text-xs tracking-wide text-ivory">
        Free delivery on orders above ₹999
      </div>
      <nav className="border-b border-line bg-ivory/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X /> : <Menu />}
          </button>

          <Link to="/" className="font-display text-2xl tracking-[0.3em]"><b>AUREL</b></Link>

          <div className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <NavLink key={l.label} to={l.to} className="text-sm hover:text-sage-dark">
                {l.label}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <form onSubmit={submit} className="hidden items-center rounded-full border border-line bg-white px-3 py-1.5 md:flex">
              <Search size={16} className="text-warmgrey" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search"
                className="w-28 bg-transparent px-2 text-sm outline-none"
              />
            </form>
            <Link to="/wishlist" aria-label="Wishlist" className="relative">
              <Heart size={22} />
              {wishCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-sage-dark px-1 text-[11px] text-white">
                  {wishCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {open && (
          <div className="border-t border-line px-5 pb-5 md:hidden">
            <form onSubmit={submit} className="my-4 flex items-center rounded-full border border-line bg-white px-3 py-2">
              <Search size={16} className="text-warmgrey" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products" className="w-full bg-transparent px-2 text-sm outline-none" />
            </form>
            <div className="flex flex-col gap-4">
              {links.map((l) => (
                <Link key={l.label} to={l.to} onClick={() => setOpen(false)}>{l.label}</Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}