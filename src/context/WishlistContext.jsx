import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getProductById } from "../data/products";
import { playWishlistChime } from "../utils/sound";

const WishlistContext = createContext(null);
const KEY = "aurel-wishlist";

const load = () => {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
};

export function WishlistProvider({ children }) {
  const [ids, setIds] = useState(load);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(ids)); } catch { /* ignore */ }
  }, [ids]);

  const value = useMemo(() => ({
    count: ids.length,
    items: ids.map(getProductById).filter(Boolean),
    has: (id) => ids.includes(id),
    toggle: (id) => setIds((prev) => {
      const exists = prev.includes(id);
      if (!exists) playWishlistChime();
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    }),
  }), [ids]);

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export const useWishlist = () => useContext(WishlistContext);