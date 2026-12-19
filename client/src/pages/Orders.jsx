import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Package, Printer, RotateCcw, ShoppingBag, Gift } from "lucide-react";
import Reveal from "../components/Reveal";
import { loadOrders } from "../utils/orders";
import { API_BASE } from "../utils/api";
import { formatPrice } from "../data/products";
import { useProducts } from "../context/ProductContext";
import { useCart } from "../context/CartContext";

export default function Orders() {
  const { products } = useProducts();
  const [orders, setOrders] = useState(loadOrders);
  const { addItem, addGiftBox, openDrawer } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE}/api/orders`)
      .then((res) => (res.ok ? res.json() : null))
      .then((remote) => {
        if (!active || !Array.isArray(remote) || remote.length === 0) return;
        setOrders((local) => {
          const seen = new Set(remote.map((o) => o.id));
          return [...remote, ...local.filter((o) => !seen.has(o.id))];
        });
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  const reorder = (order) => {
    order.items.forEach((item) => {
      if (item.isGiftBox && item.subItems?.length) {
        const first = products.find(
  (p) => p.id === item.subItems[0]?.id
);

const second = products.find(
  (p) => p.id === item.subItems[1]?.id
);
        if (first || second) {
          const rawTotal = (first?.price || 0) + (second?.price || 0);
          const bundlePrice = Math.round(rawTotal * 0.9);
          addGiftBox({
            first,
            second,
            wrapStyle: item.wrapStyle || "Sage linen & twine",
            note: item.note || "",
            bundlePrice,
            rawTotal,
            savings: rawTotal - bundlePrice,
          });
        }
      } else {
        addItem(item.id, item.qty || 1);
      }
    });
    openDrawer();
  };

  if (orders.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-16">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-gold/30 bg-gradient-to-br from-sand/80 via-butter/40 to-blush/50 px-6 py-16 text-center md:px-14">
            <div className="float-slower pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border-2 border-gold/50" />
            <div className="float-slow pointer-events-none absolute -bottom-8 -left-8 h-28 w-28 shape-pebble bg-sage/20" />
            <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-t-[2rem] rounded-b-xl bg-butter/80 text-olive">
              <Package size={28} />
            </div>
            <p className="relative mt-5 text-xs uppercase tracking-[0.3em] text-olive">Your archive</p>
            <h1 className="relative mt-2 text-3xl md:text-4xl">No orders yet</h1>
            <p className="relative mx-auto mt-3 max-w-md text-warmgrey">
              Once you place an order, your receipts, delivery estimates and quick-reorder options will appear here.
            </p>
            <Link
              to="/shop"
              className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-olive px-7 py-3 text-sm text-ivory shadow-md shadow-olive/20 transition hover:bg-sage-dark"
            >
              <ShoppingBag size={16} /> Explore the shop
            </Link>
          </div>
        </Reveal>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-5 py-12">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.2rem] border border-terracotta/25 bg-gradient-to-br from-sand/85 via-butter/45 to-blush/60 px-6 py-9 md:px-10">
          <div className="float-slower pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full border-2 border-gold/55" />
          <p className="mb-1.5 text-xs uppercase tracking-[0.3em] text-terracotta">Your archive</p>
          <h1 className="text-4xl md:text-5xl">Past orders</h1>
          <p className="mt-2 text-warmgrey">
            {orders.length} {orders.length === 1 ? "order" : "orders"} placed on this device.
          </p>
        </div>
      </Reveal>

      <div className="mt-10 space-y-6">
        {orders.map((order, idx) => {
          const placed = new Date(order.date);
          const arrival = new Date(order.date);
          arrival.setDate(arrival.getDate() + 5);

          return (
            <Reveal key={order.id} delay={idx * 70}>
              <article className="overflow-hidden rounded-[2rem] border border-beige bg-sand/35 p-6 shadow-sm md:p-7">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-beige pb-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2 className="text-2xl">Order #{order.id}</h2>
                      <span className="rounded-full border border-gold/40 bg-butter/80 px-3 py-0.5 text-xs font-medium text-olive">
                        Confirmed
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-warmgrey">
                      Placed on {placed.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                      {" · "}Est. delivery {arrival.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                    </p>
                  </div>

                  <div className="text-left sm:text-right">
                    <p className="text-xs uppercase tracking-wider text-warmgrey">Total paid</p>
                    <p className="font-display text-2xl text-charcoal">{formatPrice(order.total)}</p>
                  </div>
                </div>

                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {order.items.map((item) => (
                    <li key={item.id} className="flex items-center gap-3 rounded-2xl border border-line bg-ivory/90 p-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        onError={(e) => { e.currentTarget.style.visibility = "hidden"; }}
                        className="h-14 w-12 shrink-0 rounded-t-xl rounded-b-lg bg-sand object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-charcoal">{item.name}</p>
                        <p className="text-xs text-warmgrey">
                          Qty {item.qty} · {formatPrice(item.price * item.qty)}
                        </p>
                        {item.isGiftBox && item.subItems && (
                          <p className="truncate text-[11px] text-sage-dark">
                            {item.subItems.map((x) => x.name).join(" + ")}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-beige pt-4">
                  <div className="text-xs text-warmgrey">
                    <span>Delivering to {order.customer.city}{order.customer.state ? `, ${order.customer.state}` : ""}</span>
                    {order.giftWrap && (
                      <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-blush/60 px-2.5 py-0.5 text-terracotta">
                        <Gift size={11} /> Gift wrapped
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => navigate("/order-success", { state: { order } })}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-olive bg-ivory px-4 py-2 text-xs font-medium text-olive transition hover:bg-olive hover:text-ivory"
                    >
                      <Printer size={14} /> View / Print Bill
                    </button>
                    <button
                      type="button"
                      onClick={() => reorder(order)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-olive px-4 py-2 text-xs font-medium text-ivory transition hover:bg-sage-dark"
                    >
                      <RotateCcw size={14} /> Reorder
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
