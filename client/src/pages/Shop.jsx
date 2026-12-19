import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SearchX } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { categories, discountPercent } from "../data/products";
import { useProducts } from "../context/ProductContext";

const priceRanges = [
  { id: "all", label: "Any price", test: () => true },
  { id: "u500", label: "Under ₹500", test: (p) => p.price < 500 },
  { id: "500-1000", label: "₹500 to ₹1,000", test: (p) => p.price >= 500 && p.price <= 1000 },
  { id: "1000-2000", label: "₹1,000 to ₹2,000", test: (p) => p.price > 1000 && p.price <= 2000 },
  { id: "o2000", label: "Above ₹2,000", test: (p) => p.price > 2000 },
];

export default function Shop() {
  const { products, loading, error } = useProducts();
  const [params, setParams] = useSearchParams();
  const category = params.get("category") || "all";
  const q = params.get("q") || "";
  const price = params.get("price") || "all";
  const sort = params.get("sort") || "featured";

  const update = (key, value) => {
    const next = new URLSearchParams(params);
    if (!value || value === "all" || value === "featured") next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const list = useMemo(() => {
    const range = priceRanges.find((r) => r.id === price) || priceRanges[0];
    const term = q.trim().toLowerCase();
    let out = products.filter(
      (p) =>
        (category === "all" || p.category === category) &&
        range.test(p) &&
        (!term || `${p.name} ${p.description}`.toLowerCase().includes(term))
    );
    if (sort === "price-asc") out = [...out].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") out = [...out].sort((a, b) => b.price - a.price);
    if (sort === "rating") out = [...out].sort((a, b) => b.rating - a.rating);
    if (sort === "discount") {
  out = [...out].sort(
    (a, b) => discountPercent(b) - discountPercent(a)
  );
}
    return out;
  }, [products, category, price, sort, q]);

  const active = categories.find((c) => c.slug === category);
  const hasFilters = category !== "all" || q || price !== "all" || sort !== "featured";

  const chip = (selected) =>
    `whitespace-nowrap rounded-full border px-4 py-2 text-sm transition ${
      selected ? "border-olive bg-olive text-ivory" : "border-beige bg-sand/55 hover:border-gold hover:bg-butter/60"
    }`;

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <div className="relative overflow-hidden rounded-[2rem] border border-terracotta/25 bg-gradient-to-r from-sand/75 via-butter/45 to-blush/55 px-6 py-8 md:px-10">
        <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full border-2 border-gold/55" />
        <div className="pointer-events-none absolute bottom-2 right-14 h-12 w-12 shape-leaf bg-terracotta/15" />
        <p className="mb-1.5 text-xs uppercase tracking-[0.3em] text-terracotta">Catalogue</p>
        <h1 className="text-4xl">{active ? active.name : "All products"}</h1>
        <p className="mt-2 text-warmgrey">{active ? active.blurb : "Everything in the Aurel collection"}</p>
      </div>

      {/* Search + dropdowns */}
      <div className="mt-8 flex flex-col gap-3 md:flex-row md:items-center">
        <div className="flex flex-1 items-center rounded-full border border-line bg-white px-4 py-2.5">
          <Search size={18} className="text-warmgrey" />
          <input
            value={q}
            onChange={(e) => update("q", e.target.value)}
            placeholder="Search products"
            className="w-full bg-transparent px-3 text-sm outline-none"
          />
        </div>
        <select
          value={price}
          onChange={(e) => update("price", e.target.value)}
          className="rounded-full border border-line bg-white px-4 py-2.5 text-sm outline-none"
        >
          {priceRanges.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
        </select>
        <select
          value={sort}
          onChange={(e) => update("sort", e.target.value)}
          className="rounded-full border border-line bg-white px-4 py-2.5 text-sm outline-none"
        >
          <option value="featured">Featured</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="rating">Top rated</option>
          <option value="discount">Highest discount</option>
        </select>
      </div>

      {/* Category chips */}
      <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
        <button className={chip(category === "all")} onClick={() => update("category", "all")}>All</button>
        {categories.map((c) => (
          <button key={c.slug} className={chip(category === c.slug)} onClick={() => update("category", c.slug)}>
            {c.name}
          </button>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between text-sm text-warmgrey">
        <span>{list.length} {list.length === 1 ? "product" : "products"}</span>
        {hasFilters && (
          <button onClick={() => setParams({}, { replace: true })} className="cursor-pointer font-medium text-terracotta underline">
            Clear filters
          </button>
        )}
      </div>

      {loading ? (
        <p className="py-24 text-center text-warmgrey">
          Loading products...
        </p>
      ) : error ? (
        <p className="py-24 text-center text-terracotta">
          Unable to load products. Please try again later.
        </p>
      ) : list.length > 0 ? (
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {list.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      ) : (
        <div className="py-24 text-center">
          <SearchX className="mx-auto text-warmgrey" size={40} />
          <p className="mt-4 text-lg">No products match your search</p>
          <button onClick={() => setParams({}, { replace: true })} className="mt-4 rounded-full bg-sage-dark px-6 py-2.5 text-sm text-white hover:bg-olive">
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}