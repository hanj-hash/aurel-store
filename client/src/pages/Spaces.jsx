import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Leaf } from "lucide-react";
import ProductCard from "../components/ProductCard";
import Reveal from "../components/Reveal";
import { useProducts } from "../context/ProductContext";
import { spaces } from "../data/products";

const formatName = (slug) =>
  slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

export default function Spaces() {
  const { slug } = useParams();
  const { products, loading, error } = useProducts();
  const spaceInfo = spaces.find((s) => s.slug === slug);

  const filteredProducts = products.filter((product) =>
    product.spaces?.includes(slug)
  );

  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm text-warmgrey hover:text-terracotta">
        <ArrowLeft size={16} /> Back to home
      </Link>

      <p className="mb-2 text-xs uppercase tracking-[0.3em] text-terracotta">
        Curated for your space
      </p>

      <h1 className="text-4xl md:text-5xl">{spaceInfo ? spaceInfo.name : formatName(slug)}</h1>

      <p className="mt-3 text-warmgrey">
        {spaceInfo ? spaceInfo.description : "Thoughtfully selected pieces for your everyday spaces."}
      </p>

      <div className="mt-12">
        {loading ? (
          <p className="py-12 text-center text-warmgrey">Loading products...</p>
        ) : error ? (
          <p className="py-12 text-center text-terracotta">Unable to load products.</p>
        ) : filteredProducts.length ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
            {filteredProducts.map((product, i) => (
              <Reveal key={product.id} delay={(i % 4) * 80}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="py-16 text-center">
            <Leaf size={30} className="mx-auto text-sage-dark" />
            <h2 className="mt-4 font-display text-2xl">No products in this space yet.</h2>
            <Link to="/shop" className="mt-5 inline-block text-terracotta underline">
              Explore all products
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}