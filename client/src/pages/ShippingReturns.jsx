import { Link } from "react-router-dom";
import { Truck, RotateCcw, PackageCheck, ShieldCheck } from "lucide-react";
import Reveal from "../components/Reveal";

const policies = [
  {
    icon: Truck,
    shape: "shape-arch bg-butter/80",
    title: "Shipping across India",
    body: "Orders are dispatched within 24–48 hours from our studio. Delivery takes 3–5 business days in metro cities and 5–7 business days elsewhere.",
  },
  {
    icon: PackageCheck,
    shape: "shape-pebble bg-blush/70",
    title: "Free delivery above ₹999",
    body: "Enjoy complimentary shipping on all orders of ₹999 or more. For orders under ₹999, a flat shipping fee of ₹79 applies.",
  },
  {
    icon: RotateCcw,
    shape: "shape-leaf bg-sage/20",
    title: "7-day easy returns",
    body: "If something isn’t quite right, request a return or exchange within 7 days of delivery for unused items in their original packaging.",
  },
  {
    icon: ShieldCheck,
    shape: "shape-squircle bg-sand",
    title: "Safe plant & ceramic transit",
    body: "Plants and ceramics are packed in breathable, cushioned sleeves. If an item arrives damaged, share a photo within 48 hours for an instant replacement.",
  },
];

export default function ShippingReturns() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-14">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.2rem] border border-gold/30 bg-gradient-to-br from-sand/80 via-butter/40 to-blush/50 px-7 py-10 md:px-12">
          <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full border-2 border-gold/55" />
          <div className="pointer-events-none absolute bottom-3 right-14 h-12 w-12 shape-leaf bg-butter/80" />
          <p className="mb-2 text-xs uppercase tracking-[0.3em] text-terracotta">Care &amp; delivery</p>
          <h1 className="text-4xl md:text-5xl">Shipping and returns</h1>
          <p className="mt-3 max-w-lg text-warmgrey">
            Thoughtful packaging, transparent timelines and straightforward returns.
          </p>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {policies.map(({ icon: Icon, shape, title, body }, i) => {
          const cardTones = [
            "border-gold/35 bg-butter/40",
            "border-terracotta/25 bg-blush/40",
            "border-sage/35 bg-sage/18",
            "border-beige bg-sand/65",
          ];
          return (
            <Reveal key={title} delay={i * 90}>
              <div className={`h-full rounded-3xl border p-7 transition hover:-translate-y-1 hover:shadow-md hover:shadow-sage-dark/10 ${cardTones[i % cardTones.length]}`}>
                <div className={`flex h-12 w-12 items-center justify-center ${shape}`}>
                  <Icon size={20} className="text-sage-dark" />
                </div>
                <h2 className="mt-4 text-2xl">{title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-warmgrey">{body}</p>
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={160} className="mt-12">
        <div className="flex flex-col items-start justify-between gap-4 rounded-3xl bg-olive px-7 py-8 text-ivory sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl">Need help with an order?</h2>
            <p className="mt-1 text-sm text-ivory/80">Our team is happy to help with tracking or exchanges.</p>
          </div>
          <Link
            to="/contact"
            className="shrink-0 rounded-full bg-ivory px-6 py-2.5 text-sm text-charcoal transition hover:bg-sand"
          >
            Contact us
          </Link>
        </div>
      </Reveal>
    </div>
  );
}
