import { useState } from "react";
import { Mail, MapPin, Clock, CheckCircle2 } from "lucide-react";
import Reveal from "../components/Reveal";
import { API_BASE } from "../utils/api";

const initial = { name: "", email: "", topic: "Order & delivery", message: "" };

function validate(f) {
  const e = {};
  const name = f.name.trim();
  if (name.length < 2) e.name = "Please enter your name";
  else if (!/^[A-Za-z\s.'-]{2,}$/.test(name)) e.name = "Name should contain letters only";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Enter a valid email address";
  if (f.message.trim().length < 10) e.message = "Please write at least 10 characters";
  return e;
}

export default function Contact() {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const change = (e) => {
    const { name } = e.target;
    let { value } = e.target;
    if (name === "name") value = value.replace(/[0-9]/g, "");
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSending(true);
    try {
      await fetch(`${API_BASE}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } catch { /* fallback silently to demo confirmation */ }
    setSending(false);
    setSent(true);
    setForm(initial);
  };

  const fieldCls = (err) =>
    `w-full rounded-2xl border bg-ivory/80 px-4 py-3 text-sm outline-none focus:border-sage-dark ${
      err ? "border-terracotta" : "border-line"
    }`;

  return (
    <div className="mx-auto max-w-5xl px-5 py-14">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.2rem] border border-gold/30 bg-gradient-to-br from-sand/80 via-butter/40 to-blush/50 px-7 py-10 md:px-12">
          <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full border-2 border-gold/55" />
          <div className="pointer-events-none absolute bottom-3 right-14 h-12 w-12 shape-pebble bg-butter/80" />
          <p className="mb-2 text-xs uppercase tracking-[0.3em] text-terracotta">Get in touch</p>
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
                  className="mt-6 cursor-pointer rounded-full border border-charcoal px-6 py-2.5 text-sm transition hover:bg-charcoal hover:text-ivory"
                >
                  Send another note
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs uppercase tracking-wider text-warmgrey">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={change}
                      placeholder="Your name"
                      className={fieldCls(errors.name)}
                    />
                    {errors.name && <p className="mt-1 text-xs text-terracotta">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs uppercase tracking-wider text-warmgrey">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={change}
                      placeholder="you@example.com"
                      className={fieldCls(errors.email)}
                    />
                    {errors.email && <p className="mt-1 text-xs text-terracotta">{errors.email}</p>}
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-wider text-warmgrey">Topic</label>
                  <select
                    name="topic"
                    value={form.topic}
                    onChange={change}
                    className={fieldCls(false)}
                  >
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
                    name="message"
                    value={form.message}
                    onChange={change}
                    placeholder="How can we help?"
                    className={fieldCls(errors.message)}
                  />
                  {errors.message && <p className="mt-1 text-xs text-terracotta">{errors.message}</p>}
                </div>
                <button
                  disabled={sending}
                  className="cursor-pointer rounded-full bg-sage-dark px-7 py-3 text-sm text-white shadow-md shadow-sage-dark/20 transition hover:bg-olive disabled:opacity-60"
                >
                  {sending ? "Sending..." : "Send message"}
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </div>
  );
}
