import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Heart,
  ShoppingBag,
  Sparkles,
  Share2,
  Check,
  Copy,
  MessageCircle,
  Mail,
  X,
  Pencil,
  Trash2,
} from "lucide-react";
import ProductCard from "../components/ProductCard";
import Reveal from "../components/Reveal";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../data/products";
import { useProducts } from "../context/ProductContext";

const NOTE_KEY = "aurel-wishlist-note";
const loadNote = () => {
  try { return localStorage.getItem(NOTE_KEY) || ""; } catch { return ""; }
};

export default function Wishlist() {
  const { products } = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();
  const { items: myItems, has, toggle } = useWishlist();
  const { addItem, openDrawer } = useCart();

  // Support viewing a shared wishlist via ?items=1,3,5&note=...
  const sharedParam = searchParams.get("items");
  const sharedNote = searchParams.get("note") || "";
  const isSharedView = Boolean(sharedParam);

  const sharedItems = useMemo(() => {
  if (!sharedParam) return [];

  return sharedParam
    .split(",")
    .map((s) => products.find((p) => p.id === Number(s.trim())))
    .filter(Boolean);
}, [sharedParam, products]);
  const items = isSharedView ? sharedItems : myItems;

  const [savedNote, setSavedNote] = useState(loadNote);
  const [draftNote, setDraftNote] = useState(loadNote);
  const [editingNote, setEditingNote] = useState(() => !loadNote());
  const [noteStatus, setNoteStatus] = useState(""); // "saved" | ""

  const [shareOpen, setShareOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [savedSharedAll, setSavedSharedAll] = useState(false);

  const saveNote = (e) => {
    e.preventDefault();
    const cleaned = draftNote.trim();
    setSavedNote(cleaned);
    setDraftNote(cleaned);
    try { localStorage.setItem(NOTE_KEY, cleaned); } catch { /* ignore */ }
    setEditingNote(!cleaned);
    setNoteStatus("saved");
    setTimeout(() => setNoteStatus(""), 2200);
  };

  const clearNote = () => {
    setSavedNote("");
    setDraftNote("");
    setEditingNote(true);
    try { localStorage.removeItem(NOTE_KEY); } catch { /* ignore */ }
  };

  const moveAllToBag = () => {
    items.forEach((p) => addItem(p.id, 1));
    openDrawer();
  };

  const saveSharedToMine = () => {
    sharedItems.forEach((p) => {
      if (!has(p.id)) toggle(p.id);
    });
    setSavedSharedAll(true);
    setTimeout(() => setSavedSharedAll(false), 2200);
  };

  const shareUrl = useMemo(() => {
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    const ids = myItems.map((p) => p.id).join(",");
    const params = new URLSearchParams();
    if (ids) params.set("items", ids);
    if (savedNote) params.set("note", savedNote);
    return `${origin}/wishlist?${params.toString()}`;
  }, [myItems, savedNote]);

  const copyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch { /* ignore */ }
  };

  const handleShareClick = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: "My Aurel Wishlist",
          text: savedNote ? `My Aurel Wishlist — “${savedNote}”` : "Pieces I’ve saved from Aurel:",
          url: shareUrl,
        });
        return;
      } catch {
        // Fall back to Share modal if dismissed or unavailable
      }
    }
    setShareOpen(true);
  };

  const totalValue = items.reduce((sum, p) => sum + p.price, 0);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-16">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-gold/30 bg-gradient-to-br from-sand/80 via-butter/40 to-blush/50 px-6 py-16 text-center md:px-14">
            <div className="float-slower pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border-2 border-gold/50" />
            <div className="float-slow pointer-events-none absolute -bottom-8 -left-8 h-28 w-28 shape-pebble bg-sage/20" />

            <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-t-[2rem] rounded-b-xl bg-blush/80 text-terracotta">
              <Heart size={28} />
            </div>
            <p className="relative mt-5 text-xs uppercase tracking-[0.3em] text-sage-dark">Your quiet corner</p>
            <h1 className="relative mt-2 text-3xl md:text-4xl">
              {isSharedView ? "This shared wishlist is empty" : "Nothing saved yet"}
            </h1>
            <p className="relative mx-auto mt-3 max-w-md text-warmgrey">
              As you browse, tap the heart on pieces that feel like your space. They’ll wait right here for you.
            </p>
            <div className="relative mt-8 flex flex-wrap justify-center gap-3">
              {isSharedView && (
                <button
                  type="button"
                  onClick={() => setSearchParams({})}
                  className="cursor-pointer rounded-full border border-olive px-6 py-3 text-sm text-olive transition hover:bg-olive hover:text-ivory"
                >
                  View my wishlist
                </button>
              )}
              <Link to="/shop" className="rounded-full bg-olive px-7 py-3 text-sm text-ivory shadow-md shadow-olive/20 transition hover:bg-sage-dark">
                Explore the collection
              </Link>
              <Link to="/shop?category=gifting" className="rounded-full border border-charcoal px-6 py-3 text-sm transition hover:bg-charcoal hover:text-ivory">
                Browse gift sets
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      {/* Personalised editorial header */}
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.2rem] border border-terracotta/25 bg-gradient-to-br from-sand/80 via-butter/45 to-blush/65 px-6 py-9 md:px-10">
          <div className="float-slower pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border-2 border-gold/55" />
          <div className="pointer-events-none absolute bottom-3 right-14 h-12 w-12 shape-pebble bg-terracotta/15" />

          <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-2 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.3em] text-terracotta">
                <Sparkles size={13} className="text-terracotta" />
                {isSharedView ? "Shared with you" : "Curated by you"}
              </p>
              <h1 className="text-4xl md:text-5xl">
                {isSharedView ? "Aurel Wishlist" : "Your saved pieces"}
              </h1>
              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                <span className="rounded-full bg-olive/10 px-3.5 py-1 font-medium text-olive">
                  {items.length} {items.length === 1 ? "piece" : "pieces"}
                </span>
                <span className="rounded-full border border-terracotta/30 bg-terracotta/10 px-3.5 py-1 font-medium text-terracotta">
                  Total {formatPrice(totalValue)}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {isSharedView ? (
                <>
                  <button
                    type="button"
                    onClick={saveSharedToMine}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-olive bg-ivory px-5 py-2.5 text-sm text-olive transition hover:bg-olive hover:text-ivory"
                  >
                    {savedSharedAll ? <Check size={15} /> : <Heart size={15} />}
                    {savedSharedAll ? "Saved to your list" : "Save all to my wishlist"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSearchParams({})}
                    className="cursor-pointer rounded-full border border-line bg-white/80 px-4 py-2.5 text-sm text-warmgrey hover:text-charcoal"
                  >
                    Back to my list
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={handleShareClick}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-gold/40 bg-ivory/90 px-5 py-2.5 text-sm text-charcoal transition hover:border-olive hover:bg-butter/60"
                >
                  <Share2 size={15} className="text-olive" /> Share list
                </button>
              )}

              <button
                type="button"
                onClick={moveAllToBag}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-olive px-6 py-2.5 text-sm text-ivory shadow-md shadow-olive/20 transition hover:bg-sage-dark"
              >
                <ShoppingBag size={15} /> Move all to bag
              </button>
            </div>
          </div>

          {/* Personal note: interactive saved card OR editable input with explicit Save */}
          <div className="relative mt-6 max-w-xl">
            {isSharedView ? (
              sharedNote && (
                <div className="rounded-2xl border border-gold/35 bg-ivory/85 px-5 py-3.5 text-sm">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-olive">Note from sender</span>
                  <p className="mt-1 italic text-charcoal">“{sharedNote}”</p>
                </div>
              )
            ) : editingNote || !savedNote ? (
              <form onSubmit={saveNote} className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <input
                  type="text"
                  maxLength={120}
                  value={draftNote}
                  onChange={(e) => setDraftNote(e.target.value)}
                  placeholder="Add a note for your space or gift hints (e.g. “For my reading nook”)..."
                  className="flex-1 rounded-full border border-line bg-ivory/90 px-5 py-2.5 text-sm text-charcoal placeholder:text-warmgrey/80 outline-none focus:border-olive"
                />
                <div className="flex items-center gap-2">
                  <button
                    type="submit"
                    className="cursor-pointer rounded-full bg-charcoal px-5 py-2.5 text-xs font-medium text-ivory transition hover:bg-olive"
                  >
                    Save note
                  </button>
                  {noteStatus === "saved" && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-olive">
                      <Check size={14} /> Saved
                    </span>
                  )}
                </div>
              </form>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gold/40 bg-butter/65 px-5 py-3">
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-olive">
                    <Check size={12} /> Saved note (included when sharing)
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-charcoal">“{savedNote}”</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingNote(true)}
                    aria-label="Edit note"
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-ivory/90 px-3 py-1.5 text-xs text-charcoal transition hover:bg-ivory"
                  >
                    <Pencil size={12} /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={clearNote}
                    aria-label="Clear note"
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-ivory/90 px-3 py-1.5 text-xs text-warmgrey transition hover:text-terracotta"
                  >
                    <Trash2 size={12} /> Clear
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </Reveal>

      <div className="mt-8 rounded-[2.2rem] border border-line/80 bg-sand/30 p-5 md:p-8">
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
          {items.map((p, i) => (
            <Reveal key={p.id} delay={(i % 4) * 70}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </div>

      {/* Share Wishlist Modal */}
      {shareOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Share your wishlist">
          <div onClick={() => setShareOpen(false)} className="fixed inset-0 bg-charcoal/40 backdrop-blur-[2px]" />
          <div className="rise relative z-10 w-full max-w-md rounded-[2rem] border border-gold/35 bg-ivory p-6 shadow-2xl md:p-7">
            <button
              type="button"
              onClick={() => setShareOpen(false)}
              aria-label="Close share dialog"
              className="absolute right-4 top-4 cursor-pointer rounded-full p-2 text-warmgrey hover:bg-sand hover:text-charcoal"
            >
              <X size={18} />
            </button>

            <p className="text-xs uppercase tracking-[0.25em] text-olive">Share your curation</p>
            <h2 className="mt-1 text-2xl">Send your wishlist</h2>
            <p className="mt-2 text-sm text-warmgrey">
              Anyone with this link can view your {items.length} saved {items.length === 1 ? "piece" : "pieces"}
              {savedNote ? " and your personal note" : ""}.
            </p>

            <div className="mt-5 flex items-center gap-2 rounded-2xl border border-beige bg-sand/50 p-2 pl-4">
              <input
                type="text"
                readOnly
                value={shareUrl}
                className="min-w-0 flex-1 bg-transparent text-xs text-charcoal outline-none"
              />
              <button
                type="button"
                onClick={copyShareLink}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-olive px-4 py-2 text-xs font-medium text-ivory transition hover:bg-sage-dark"
              >
                {copiedLink ? <Check size={13} /> : <Copy size={13} />}
                {copiedLink ? "Copied" : "Copy link"}
              </button>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(`Take a look at my Aurel wishlist${savedNote ? ` (“${savedNote}”)` : ""}: ${shareUrl}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full border border-gold/40 bg-butter/50 py-2.5 text-sm font-medium text-charcoal transition hover:bg-butter"
              >
                <MessageCircle size={16} className="text-olive" /> WhatsApp
              </a>
              <a
                href={`mailto:?subject=${encodeURIComponent("My Aurel Wishlist")}&body=${encodeURIComponent(`Here are the pieces I saved on Aurel${savedNote ? ` (“${savedNote}”)` : ""}:\n\n${shareUrl}`)}`}
                className="flex items-center justify-center gap-2 rounded-full border border-beige bg-sand/60 py-2.5 text-sm font-medium text-charcoal transition hover:bg-sand"
              >
                <Mail size={16} className="text-terracotta" /> Email
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
