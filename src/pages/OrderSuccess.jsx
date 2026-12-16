import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { formatPrice } from "../data/products";

function loadOrder() {
  try { return JSON.parse(localStorage.getItem("aurel-last-order")); } catch { return null; }
}

export default function OrderSuccess() {
  const order = loadOrder();

  if (!order) {
    return (
      <div className="mx-auto max-w-6xl px-5 py-24 text-center">
        <h1 className="text-3xl">No recent order found</h1>
        <Link to="/shop" className="mt-6 inline-block text-sage-dark underline">Go to the shop</Link>
      </div>
    );
  }

  const arrival = new Date(order.date);
  arrival.setDate(arrival.getDate() + 5);

  return (
    <div className="mx-auto max-w-2xl px-5 py-16 text-center">
      <CheckCircle2 className="mx-auto text-sage-dark" size={56} />
      <h1 className="mt-5 text-4xl">Thank you, {order.customer.name.split(" ")[0]}</h1>
      <p className="mt-3 text-warmgrey">
        Your order <span className="font-medium text-charcoal">{order.id}</span> has been placed.
        A confirmation will be sent to {order.customer.email}.
      </p>
      <p className="mt-1 text-sm text-warmgrey">
        Estimated delivery by {arrival.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
      </p>

      <div className="mt-8 rounded-2xl border border-line bg-white p-6 text-left">
        <ul className="space-y-3">
          {order.items.map((i) => (
            <li key={i.id} className="flex items-center gap-3 text-sm">
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-sand">
                <img src={i.image} alt="" onError={(e) => { e.currentTarget.style.visibility = "hidden"; }} className="h-full w-full object-cover" />
              </div>
              <span className="flex-1">{i.name} × {i.qty}</span>
              <span>{formatPrice(i.price * i.qty)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex justify-between border-t border-line pt-4 font-medium">
          <span>Total paid</span><span>{formatPrice(order.total)}</span>
        </div>
        <p className="mt-4 text-sm text-warmgrey">
          Delivering to {order.customer.address}, {order.customer.city} {order.customer.pincode}
        </p>
      </div>

      <Link to="/shop" className="mt-8 inline-block rounded-full bg-sage-dark px-7 py-3 text-sm text-white hover:bg-olive">
        Continue shopping
      </Link>
    </div>
  );
}