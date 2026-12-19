import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from "react";
import { useProducts } from "./ProductContext";
import { checkCoupon, couponDiscount } from "../utils/pricing";
import { playCartChime } from "../utils/sound";

const CartContext = createContext(null);
const KEY = "aurel-cart";
const COUPON_KEY = "aurel-coupon";

const load = () => {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
};
const loadCoupon = () => {
  try { return localStorage.getItem(COUPON_KEY) || ""; } catch { return ""; }
};

function reducer(state, a) {
  switch (a.type) {
    case "ADD": {
      const found = state.find((i) => !i.isGiftBox && i.id === a.id);
      if (found) return state.map((i) => (!i.isGiftBox && i.id === a.id ? { ...i, qty: i.qty + a.qty } : i));
      return [...state, { id: a.id, qty: a.qty }];
    }
    case "ADD_GIFT_BOX":
      return [...state, { ...a.box, isGiftBox: true, qty: 1 }];
    case "SET_QTY":
      return state.map((i) => (i.id === a.id ? { ...i, qty: Math.max(1, a.qty) } : i));
    case "REMOVE":
      return state.filter((i) => i.id !== a.id);
    case "CLEAR":
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const { products } = useProducts();
  const [items, dispatch] = useReducer(reducer, [], load);
  const [couponCode, setCouponCode] = useState(loadCoupon);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* ignore */ }
  }, [items]);

  useEffect(() => {
    try { localStorage.setItem(COUPON_KEY, couponCode); } catch { /* ignore */ }
  }, [couponCode]);

  const dismissToast = useCallback(() => {
    setToast(null);
    if (toastTimer.current) clearTimeout(toastTimer.current);
  }, []);

  const showToast = useCallback((payload) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ key: Date.now(), ...payload });
    playCartChime();
    toastTimer.current = setTimeout(() => setToast(null), 3200);
  }, []);

  const addItem = useCallback((id, qty = 1) => {
    dispatch({ type: "ADD", id, qty });
    const product = products.find((p) => p.id === id);
    if (product) {
      showToast({
        id: product.id,
        name: product.name,
        image: product.image,
        price: product.price,
        qty,
      });
    }
  }, [showToast, products]);

  const addGiftBox = useCallback(({ first, second, wrapStyle, note, bundlePrice, rawTotal, savings }) => {
    const boxId = `gift-box-${Date.now()}`;
    const box = {
      id: boxId,
      name: "Custom Gift Box",
      slug: "gift-box",
      image: first?.image || second?.image || "/images/hero.jpg",
      price: bundlePrice,
      rawTotal,
      savings,
      wrapStyle,
      note: (note || "").trim(),
      items: [first, second].filter(Boolean).map((p) => ({
        id: p.id,
        name: p.name,
        price: p.price,
        image: p.image,
      })),
    };
    dispatch({ type: "ADD_GIFT_BOX", box });
    showToast({
      id: boxId,
      name: `Custom Gift Box (${box.items.map((x) => x.name).join(" + ")})`,
      image: box.image,
      price: bundlePrice,
      qty: 1,
    });
  }, [showToast]);

  const clearCart = useCallback(() => {
    dispatch({ type: "CLEAR" });
    setCouponCode("");
  }, []);

    const value = useMemo(() => {
    const detailed = items
      .map((i) => {
        if (i.isGiftBox) return i;

        const product = products.find((p) => p.id === i.id);

        if (!product) return null;

        return { ...product, qty: i.qty };
      })
      .filter(Boolean);

    const subtotal = detailed.reduce((n, i) => n + i.price * i.qty, 0);

    return {
      items: detailed,
      count: detailed.reduce((n, i) => n + i.qty, 0),
      subtotal,
      couponCode,
      discount: couponDiscount(couponCode, subtotal),
      drawerOpen,
      openDrawer: () => setDrawerOpen(true),
      closeDrawer: () => setDrawerOpen(false),
      toast,
      dismissToast,
      addItem,
      addGiftBox,
      setQty: (id, qty) => dispatch({ type: "SET_QTY", id, qty }),
      removeItem: (id) => dispatch({ type: "REMOVE", id }),
      applyCoupon: (raw) => {
        const result = checkCoupon(raw, subtotal);
        if (result.ok) setCouponCode(result.code);
        return result;
      },
      removeCoupon: () => setCouponCode(""),
      clearCart,
    };
  }, [items, products, couponCode, drawerOpen, toast, dismissToast, addItem, addGiftBox, clearCart]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
