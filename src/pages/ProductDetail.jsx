import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Star, Minus, Plus, Check, Sun, Droplets, Sprout, ChevronLeft, Heart } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import {
    getProductBySlug, getRelated, getBundleItems, formatPrice, discountPercent, categories,
} from "../data/products";
import { useWishlist } from "../context/WishlistContext";
import { recordRecentId } from "../utils/recent";

export default function ProductDetail() {
    const { slug } = useParams();
    const product = getProductBySlug(slug);
    const { addItem } = useCart();
    const { has, toggle } = useWishlist();
    const [qty, setQty] = useState(1);
    const [added, setAdded] = useState(false);

    useEffect(() => {
        if (product?.id) recordRecentId(product.id);
    }, [product?.id]);

    if (!product) {
        return (
            <div className="mx-auto max-w-6xl px-5 py-24 text-center">
                <h1 className="text-4xl">Product not found</h1>
                <Link to="/shop" className="mt-6 inline-block text-sage-dark underline">Back to shop</Link>
            </div>
        );
    }

    const off = discountPercent(product);
    const bundle = getBundleItems(product);
    const related = getRelated(product);
    const cat = categories.find((c) => c.slug === product.category);

    const handleAdd = () => {
        addItem(product.id, qty);
        setAdded(true);
        setTimeout(() => setAdded(false), 1800);
    };

    return (
        <div className="mx-auto max-w-6xl px-5 py-10">
            <Link to={`/shop?category=${product.category}`} className="inline-flex items-center gap-1 text-sm text-warmgrey hover:text-charcoal">
                <ChevronLeft size={16} /> {cat?.name || "Shop"}
            </Link>

            <div className="mt-6 grid gap-10 md:grid-cols-2">
                {/* Image */}
                <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-sand">
                    <img
                        key={product.id}
                        src={product.image}
                        alt={product.name}
                        onError={(e) => { e.currentTarget.style.visibility = "hidden"; }}
                        className="h-full w-full object-cover"
                    />
                </div>

                {/* Info */}
                <div>
                    {product.badge && (
                        <span className="rounded-full bg-terracotta px-3 py-1 text-xs font-medium text-white">{product.badge}</span>
                    )}
                    <h1 className="mt-3 text-3xl md:text-4xl">{product.name}</h1>

                    <div className="mt-3 flex items-center gap-2 text-sm">
                        <Star size={16} className="fill-gold text-gold" />
                        <span>{product.rating}</span>
                        <span className="text-warmgrey">({product.reviews} reviews)</span>
                    </div>

                    <div className="mt-5 flex items-baseline gap-3">
                        <span className="text-2xl">{formatPrice(product.price)}</span>
                        {off > 0 && (
                            <>
                                <span className="text-warmgrey line-through">{formatPrice(product.mrp)}</span>
                                <span className="text-sm text-sage-dark">{off}% off</span>
                            </>
                        )}
                    </div>

                    <p className="mt-5 leading-relaxed text-warmgrey">{product.description}</p>

                    {/* Plant care */}
                    {product.care && (
                        <div className="mt-6 grid grid-cols-3 gap-3">
                            {[
                                { icon: Sun, label: "Light", value: product.care.light },
                                { icon: Droplets, label: "Water", value: product.care.water },
                                { icon: Sprout, label: "Care level", value: product.care.difficulty },
                            ].map(({ icon: Icon, label, value }) => (
                                <div key={label} className="rounded-xl border border-gold/30 bg-butter/35 p-3 text-center">
                                    <Icon className="mx-auto text-olive" size={22} />
                                    <p className="mt-2 text-xs uppercase tracking-wide text-warmgrey">{label}</p>
                                    <p className="mt-1 text-sm">{value}</p>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Bundle contents */}
                    {bundle.length > 0 && (
                        <div className="mt-6 rounded-xl border border-line bg-white p-4">
                            <p className="mb-3 text-sm font-medium">What's inside</p>
                            <ul className="space-y-3">
                                {bundle.map((b) => (
                                    <li key={b.id} className="flex items-center gap-3">
                                        <div className="h-12 w-12 overflow-hidden rounded-lg bg-sand">
                                            <img src={b.image} alt="" onError={(e) => { e.currentTarget.style.visibility = "hidden"; }} className="h-full w-full object-cover" />
                                        </div>
                                        <Link to={`/product/${b.slug}`} className="flex-1 text-sm hover:text-sage-dark">{b.name}</Link>
                                        <span className="text-sm text-warmgrey">{formatPrice(b.price)}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Quantity + add */}
                    <div className="mt-8 flex items-center gap-4">
                        <div className="flex items-center rounded-full border border-line bg-white">
                            <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-3" aria-label="Decrease quantity"><Minus size={16} /></button>
                            <span className="w-8 text-center text-sm">{qty}</span>
                            <button onClick={() => setQty(Math.min(10, qty + 1))} className="p-3" aria-label="Increase quantity"><Plus size={16} /></button>
                        </div>
                        <button
                            onClick={handleAdd}
                            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-sage-dark px-7 py-3 text-sm text-white transition hover:bg-olive"
                        >
                            {added ? <><Check size={18} /> Added to cart</> : "Add to cart"}
                        </button>
                        <button
                            onClick={() => toggle(product.id)}
                            aria-label="Toggle wishlist"
                            className="rounded-full border border-line bg-white p-3 transition hover:border-terracotta"
                        >
                            <Heart size={18} className={has(product.id) ? "fill-terracotta text-terracotta" : ""} />
                        </button>
                    </div>

                    <p className="mt-4 text-xs text-warmgrey">
                        {product.stock <= 10 ? `Only ${product.stock} left in stock` : "In stock"} · Free delivery above ₹999
                    </p>
                </div>
            </div>

            {/* Related */}
            {related.length > 0 && (
                <section className="mt-20">
                    <h2 className="text-3xl">You may also like</h2>
                    <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
                        {related.map((p) => <ProductCard key={p.id} product={p} />)}
                    </div>
                </section>
            )}
        </div>
    );
}