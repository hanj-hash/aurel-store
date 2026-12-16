import { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import { getProductById } from "../data/products";

const CartContext = createContext(null);
const KEY = "aurel-cart";

const load = () => {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
};

function reducer(state, a) {
  switch (a.type) {
    case "ADD": {
      const found = state.find((i) => i.id === a.id);
      if (found) return state.map((i) => (i.id === a.id ? { ...i, qty: i.qty + a.qty } : i));
      return [...state, { id: a.id, qty: a.qty }];
    }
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
  const [items, dispatch] = useReducer(reducer, [], load);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* ignore */ }
  }, [items]);

  const value = useMemo(() => {
    const detailed = items
      .map((i) => ({ ...getProductById(i.id), qty: i.qty }))
      .filter((i) => i.id);
    return {
      items: detailed,
      count: detailed.reduce((n, i) => n + i.qty, 0),
      subtotal: detailed.reduce((n, i) => n + i.price * i.qty, 0),
      addItem: (id, qty = 1) => dispatch({ type: "ADD", id, qty }),
      setQty: (id, qty) => dispatch({ type: "SET_QTY", id, qty }),
      removeItem: (id) => dispatch({ type: "REMOVE", id }),
      clearCart: () => dispatch({ type: "CLEAR" }),
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);