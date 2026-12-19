// src/data/products.js
// Sample catalogue for Aurel. Images go in /public/images/ (jpg, ~800px wide).
// Ratings and review counts are demo data.

export const categories = [
  { slug: "plants", name: "Plants", image: "/images/plants.jpg", blurb: "Easy, living greenery" },
  { slug: "home-decor", name: "Home Decor", image: "/images/decor.jpg", blurb: "Vases, candles, quiet details" },
  { slug: "stationery", name: "Stationery", image: "/images/stat.jpg", blurb: "Journals, planners, pens" },
  { slug: "desk-essentials", name: "Desk Essentials", image: "/images/desk.jpg", blurb: "A calmer desk" },
  { slug: "storage", name: "Storage & Organisation", image: "/images/storage.jpg", blurb: "Boxes, trays, baskets" },
  { slug: "gifting", name: "Gifting", image: "/images/gift.jpg", blurb: "Curated sets, ready to give" },
];


// ---------- helpers ----------
export const discountPercent = (p) =>
  p.mrp && p.mrp > p.price ? Math.round(((p.mrp - p.price) / p.mrp) * 100) : 0;
export const formatPrice = (n) => `₹${n.toLocaleString("en-IN")}`;

export const spaces = [
    {
        slug: "living-room",
        name: "Living Room",
        description: "Thoughtful touches for a warm and welcoming living space.",
        image: "/images/living.jpg",
    },
    {
        slug: "bedroom",
        name: "Bedroom",
        description: "Create a calm, comfortable space to unwind and recharge.",
        image: "/images/bedroom.jpg",
    },
    {
        slug: "workspace",
        name: "Workspace",
        description: "Make your everyday work environment inspiring and organised.",
        image: "/images/workspace.jpg",
    },
    {
        slug: "kitchen",
        name: "Kitchen",
        description: "Practical and beautiful essentials for your kitchen.",
        image: "/images/kitchen.jpg",
    },
    {
        slug: "entryway",
        name: "Entryway",
        description: "Make every arrival feel welcoming with thoughtful details.",
        image: "/images/entryway.jpg",
    },
];