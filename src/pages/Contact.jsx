import { useState } from "react";
import { Mail, MapPin, Clock, CheckCircle2 } from "lucide-react";
import Reveal from "../components/Reveal";

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <div className="mx-auto max-w-5xl px-5 py-14">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.2rem] border border-gold/30 bg-gradient-to-br from-sand/80 via-butter/40 to-blush/50 px-7 py-10 md:px-12">
          <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full border-2 border-gold/55" />
          <div className="pointer-events-none absolute bottom-3 right-14 h-12 w-12 shape-pebble bg-butter/80" />
          <p className="mb-2 text-xs uppercase tracking-[0.3em] text-sage-dark">Get in touch</p>
          <h1 className="text-4xl md:text-5xl">Contact us</h1>
          <p className="mt-3 max-w-lg text-warmgrey">
            Questions about an order, plant care, or bulk gifting? Write to us and we will reply within one business day.
          </p>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-10 md:grid-cols-5">
        <Reveal className="space-y-4 md:col-span-2">
          {[
            { icon: Mail, title: "Email", text: "hello@aurelhome.in", card: "border-gold/35 bg-butter/40" },
            { icon: Clock, title: "Studio hours", text: "Mon – Sat, 10 am to 6 pm IST", card: "border-terracotta/25 bg-blush/40" },
            { icon: MapPin, title: "Studio", text: "Indiranagar, Bengaluru", card: "border-sage/35 bg-sage/20" },
          ].map(({ icon: Icon, title, text, card }, i) => (
            <div key={title} className={`flex items-start gap-4 rounded-3xl border p-5 ${card}`}>
              <div className={`flex h-11 w-11 shrink-0 items-center justify-center ${i === 0 ? "shape-arch bg-butter/80" : i === 1 ? "shape-pebble bg-blush/70" : "shape-leaf bg-sage/20"}`}>
                <Icon size={18} className="text-sage-dark" />
              </div>
              <div>
                <p className="font-medium">{title}</p>
                <p className="text-sm text-warmgrey">{text}</p>
              </div>
            </div>
          ))}
        </Reveal>

        <Reveal delay={120} className="md:col-span-3">
          <div className="rounded-[2rem] border border-beige bg-sand/55 p-7 shadow-sm md:p-9">
            {sent ? (
              <div className="py-10 text-center">
                <CheckCircle2 size={40} className="mx-auto text-sage-dark" />
                <h2 className="mt-4 text-2xl">Message received</h2>
                <p className="mt-2 text-sm text-warmgrey">
                  Thank you for writing to Aurel. Our team will get back to you shortly.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-6 rounded-full border border-charcoal px-6 py-2.5 text-sm transition hover:bg-charcoal hover:text-ivory"
                >
                  Send another note
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-4"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs uppercase tracking-wider text-warmgrey">Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      className="w-full rounded-2xl border border-line bg-ivory/50 px-4 py-3 text-sm outline-none focus:border-sage-dark"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs uppercase tracking-wider text-warmgrey">Email</label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full rounded-2xl border border-line bg-ivory/50 px-4 py-3 text-sm outline-none focus:border-sage-dark"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-wider text-warmgrey">Topic</label>
                  <select className="w-full rounded-2xl border border-line bg-ivory/50 px-4 py-3 text-sm outline-none focus:border-sage-dark">
                    <option>Order &amp; delivery</option>
                    <option>Returns &amp; exchanges</option>
                    <option>Corporate &amp; event gifting</option>
                    <option>Plant care &amp; product question</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-wider text-warmgrey">Message</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="How can we help?"
                    className="w-full rounded-2xl border border-line bg-ivory/50 px-4 py-3 text-sm outline-none focus:border-sage-dark"
                  />
                </div>
                <button className="rounded-full bg-sage-dark px-7 py-3 text-sm text-white shadow-md shadow-sage-dark/20 transition hover:bg-olive">
                  Send message
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </div>
  );
}
