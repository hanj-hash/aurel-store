import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useProducts } from "./ProductContext";
import { playWishlistChime } from "../utils/sound";

const WishlistContext = createContext(null);
const KEY = "aurel-wishlist";

const load = () => {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
};

export function WishlistProvider({ children }) {
  const { products } = useProducts();
  const [ids, setIds] = useState(load);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(ids)); } catch { /* ignore */ }
  }, [ids]);

  const value = useMemo(() => ({
    count: ids.length,
    items: ids.map((id) => products.find((p) => p.id === id)).filter(Boolean),
    has: (id) => ids.includes(id),
    toggle: (id) => setIds((prev) => {
      const exists = prev.includes(id);
      if (!exists) playWishlistChime();
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    }),
  }), [ids, products]);

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export const useWishlist = () => useContext(WishlistContext);