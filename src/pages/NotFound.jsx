import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-28 text-center">
      <p className="font-display text-7xl text-sage-dark">404</p>
      <h1 className="mt-4 text-3xl">This page seems to have wandered off</h1>
      <p className="mt-2 text-warmgrey">The page you are looking for does not exist.</p>
      <Link to="/shop" className="mt-6 inline-block rounded-full bg-sage-dark px-7 py-3 text-sm text-white hover:bg-olive">
        Back to the shop
      </Link>
    </div>
  );
}