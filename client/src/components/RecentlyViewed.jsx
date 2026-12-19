import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";
import { useProducts } from "../context/ProductContext";
import { loadRecentIds } from "../utils/recent";

export default function RecentlyViewed() {
  const { products } = useProducts();

  const recent = loadRecentIds()
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  if (recent.length === 0) return null;

  return (
    <section className="mx-auto max-w-6xl px-5 pt-20">
      <Reveal>
        <div className="flex items-end justify-between">
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.3em] text-sage-dark">
              Pick up where you left off
            </p>
            <h2 className="text-3xl md:text-4xl">Recently viewed</h2>
          </div>
          <Link to="/shop" className="text-sm text-sage-dark underline">
            View all
          </Link>
        </div>
      </Reveal>

      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
        {recent.map((p, i) => (
          <Reveal key={p.id} delay={i * 70}>
            <ProductCard product={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}