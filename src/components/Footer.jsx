import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-24 bg-olive text-ivory">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-3xl tracking-[0.3em]">AUREL</p>
          <p className="mt-4 max-w-sm text-sm text-ivory/80">
            Considered things for home, desk and gifting.
          </p>
        </div>
        <div>
          <p className="mb-3 text-sm font-medium">Shop</p>
          <ul className="space-y-2 text-sm text-ivory/80">
            <li><Link to="/shop?category=plants">Plants</Link></li>
            <li><Link to="/shop?category=home-decor">Home Decor</Link></li>
            <li><Link to="/shop?category=stationery">Stationery</Link></li>
            <li><Link to="/shop?category=gifting">Gifting</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-sm font-medium">Help</p>
          <ul className="space-y-2 text-sm text-ivory/80">
            <li><Link to="/cart">Cart</Link></li>
            <li><Link to="/wishlist">Wishlist</Link></li>
            <li>Shipping and returns</li>
            <li>Contact us</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/20 py-5 text-center text-xs text-ivory/70">
        © 2026 Aurel.
      </div>
    </footer>
  );
}