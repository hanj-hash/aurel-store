// src/data/products.js
// Sample catalogue for Aurel. Images go in /public/images/ (jpg, ~800px wide).
// Ratings and review counts are demo data.

export const categories = [
  { slug: "plants", name: "Plants", image: "/images/cat-plants.jpg", blurb: "Easy, living greenery" },
  { slug: "home-decor", name: "Home Decor", image: "/images/cat-decor.jpg", blurb: "Vases, candles, quiet details" },
  { slug: "stationery", name: "Stationery", image: "/images/cat-stationery.jpg", blurb: "Journals, planners, pens" },
  { slug: "workspace", name: "Workspace", image: "/images/cat-workspace.jpg", blurb: "A calmer desk" },
  { slug: "storage", name: "Storage & Organisation", image: "/images/cat-storage.jpg", blurb: "Boxes, trays, baskets" },
  { slug: "gifting", name: "Gifting", image: "/images/cat-gifting.jpg", blurb: "Curated sets, ready to give" },
];

export const products = [
  // ---------- PLANTS ----------
  {
    id: 1, slug: "snake-plant-ceramic-pot", name: "Snake Plant in Ceramic Pot",
    category: "plants", price: 699, mrp: 799, rating: 4.7, reviews: 128, stock: 25,
    image: "/images/plant-snake.jpg", badge: "Bestseller",
    description: "A sturdy, upright plant in a matte ceramic pot. Forgiving, tall and very easy to look after.",
    care: { light: "Low to bright indirect", water: "Every 2 to 3 weeks", difficulty: "Easy" },
  },
  {
    id: 2, slug: "money-plant-glass-jar", name: "Money Plant in Glass Jar",
    category: "plants", price: 399, mrp: null, rating: 4.5, reviews: 96, stock: 40,
    image: "/images/plant-money.jpg", badge: null,
    description: "Trailing green vines in a clear glass jar. Looks lovely on a shelf or a window ledge.",
    care: { light: "Indirect light", water: "Change the water weekly", difficulty: "Easy" },
  },
  {
    id: 3, slug: "jade-succulent-terracotta", name: "Jade Succulent in Terracotta",
    category: "plants", price: 549, mrp: null, rating: 4.6, reviews: 74, stock: 18,
    image: "/images/plant-jade.jpg", badge: "New",
    description: "A compact jade plant with thick glossy leaves, planted in a small terracotta pot.",
    care: { light: "Bright light", water: "Every 2 weeks", difficulty: "Easy" },
  },
  {
    id: 4, slug: "zz-plant-stone-planter", name: "ZZ Plant in Stone Planter",
    category: "plants", price: 899, mrp: 999, rating: 4.8, reviews: 61, stock: 12,
    image: "/images/plant-zz.jpg", badge: null,
    description: "Deep green, shiny leaves that suit any corner. Thrives on very little attention.",
    care: { light: "Low to medium light", water: "Every 2 to 3 weeks", difficulty: "Easy" },
  },

  // ---------- HOME DECOR ----------
  {
    id: 5, slug: "ribbed-ceramic-vase", name: "Ribbed Ceramic Vase",
    category: "home-decor", price: 849, mrp: null, rating: 4.7, reviews: 83, stock: 20,
    image: "/images/decor-vase.jpg", badge: "Bestseller",
    description: "A softly ribbed vase in a warm sand glaze. Beautiful with dried stems or on its own.",
  },
  {
    id: 6, slug: "vanilla-sandalwood-candle", name: "Vanilla & Sandalwood Soy Candle",
    category: "home-decor", price: 599, mrp: 699, rating: 4.8, reviews: 152, stock: 35,
    image: "/images/decor-candle.jpg", badge: null,
    description: "Hand-poured soy wax in a reusable glass jar with a warm, soft scent. Burns for about 40 hours.",
  },
  {
    id: 7, slug: "brass-taper-candle-holders", name: "Brass Taper Candle Holders (Set of 2)",
    category: "home-decor", price: 749, mrp: null, rating: 4.4, reviews: 47, stock: 15,
    image: "/images/decor-holders.jpg", badge: null,
    description: "Slim brass-finish holders with a gentle curve. A small detail that lifts any table.",
  },
  {
    id: 8, slug: "terracotta-decor-bowl", name: "Hand-Painted Terracotta Bowl",
    category: "home-decor", price: 499, mrp: null, rating: 4.3, reviews: 39, stock: 22,
    image: "/images/decor-bowl.jpg", badge: "New",
    description: "A shallow terracotta bowl with a simple hand-painted rim. Holds keys, fruit or small treasures.",
  },

  // ---------- STATIONERY ----------
  {
    id: 9, slug: "linen-bound-journal", name: "Linen-Bound Journal",
    category: "stationery", price: 449, mrp: null, rating: 4.7, reviews: 110, stock: 50,
    image: "/images/stat-journal.jpg", badge: "Bestseller",
    description: "A5 journal with a natural linen cover and 160 pages of thick, cream paper that lies flat.",
  },
  {
    id: 10, slug: "weekly-planner-undated", name: "Undated Weekly Planner",
    category: "stationery", price: 549, mrp: 649, rating: 4.6, reviews: 88, stock: 30,
    image: "/images/stat-planner.jpg", badge: null,
    description: "Start any week of the year. Weekly spreads, a priorities list and a notes section.",
  },
  {
    id: 11, slug: "dotted-notebook-set", name: "Dotted Notebook Set (Pack of 3)",
    category: "stationery", price: 399, mrp: null, rating: 4.4, reviews: 65, stock: 45,
    image: "/images/stat-notebooks.jpg", badge: null,
    description: "Three slim notebooks in soft sage, sand and charcoal, with dotted pages for notes and sketches.",
  },
  {
    id: 12, slug: "refillable-metal-pen", name: "Refillable Metal Pen",
    category: "stationery", price: 349, mrp: null, rating: 4.5, reviews: 72, stock: 60,
    image: "/images/stat-pen.jpg", badge: null,
    description: "A weighted pen with a smooth black gel refill that writes cleanly. Replace the refill when it runs out.",
  },

  // ---------- WORKSPACE ----------
  {
    id: 13, slug: "warm-glow-desk-lamp", name: "Warm Glow Desk Lamp",
    category: "workspace", price: 1799, mrp: 1999, rating: 4.7, reviews: 94, stock: 14,
    image: "/images/work-lamp.jpg", badge: "Bestseller",
    description: "A touch-dimmable lamp with three warm light levels and an adjustable arm. Easy on the eyes.",
  },
  {
    id: 14, slug: "wooden-desk-organiser", name: "Wooden Desk Organiser",
    category: "workspace", price: 999, mrp: null, rating: 4.5, reviews: 58, stock: 20,
    image: "/images/work-organiser.jpg", badge: null,
    description: "Compartments for pens, notes and a phone, made from smooth natural wood.",
  },
  {
    id: 15, slug: "felt-desk-mat", name: "Felt Desk Mat",
    category: "workspace", price: 1199, mrp: null, rating: 4.6, reviews: 51, stock: 16,
    image: "/images/work-mat.jpg", badge: "New",
    description: "A large warm-grey felt mat that protects the desk and keeps the keyboard and mouse in place.",
  },
  {
    id: 16, slug: "bamboo-laptop-stand", name: "Bamboo Laptop Stand",
    category: "workspace", price: 1299, mrp: 1499, rating: 4.4, reviews: 43, stock: 18,
    image: "/images/work-stand.jpg", badge: null,
    description: "Lifts your laptop to a more comfortable height. Light, foldable and finished in natural bamboo.",
  },

  // ---------- STORAGE & ORGANISATION ----------
  {
    id: 17, slug: "woven-seagrass-basket", name: "Woven Seagrass Basket",
    category: "storage", price: 899, mrp: null, rating: 4.6, reviews: 69, stock: 24,
    image: "/images/store-basket.jpg", badge: "Bestseller",
    description: "A handwoven basket with a cotton lining. Good for blankets, magazines or laundry.",
  },
  {
    id: 18, slug: "stackable-storage-boxes", name: "Stackable Storage Boxes (Set of 3)",
    category: "storage", price: 1099, mrp: 1299, rating: 4.5, reviews: 55, stock: 17,
    image: "/images/store-boxes.jpg", badge: null,
    description: "Three lidded boxes in graduated sizes. They stack neatly or sit side by side on a shelf.",
  },
  {
    id: 19, slug: "marble-trinket-tray", name: "Marble-Finish Trinket Tray",
    category: "storage", price: 449, mrp: null, rating: 4.3, reviews: 37, stock: 30,
    image: "/images/store-tray.jpg", badge: null,
    description: "A small tray with a soft marble finish for jewellery, rings and everyday bits.",
  },
  {
    id: 20, slug: "acacia-organiser-tray", name: "Acacia Wood Organiser Tray",
    category: "storage", price: 799, mrp: null, rating: 4.5, reviews: 41, stock: 19,
    image: "/images/store-wood-tray.jpg", badge: "New",
    description: "A shallow acacia tray with a raised edge. Works on a desk, a dresser or a coffee table.",
  },

  // ---------- GIFTING (bundles) ----------
  // bundleItems lists the product ids that get added to the cart together.
  {
    id: 21, slug: "desk-companion-set", name: "Desk Companion Set",
    category: "gifting", price: 1299, mrp: 1447, rating: 4.8, reviews: 34, stock: 10,
    image: "/images/gift-desk.jpg", badge: "Gift set",
    description: "A jade succulent, an undated weekly planner and a refillable metal pen. A thoughtful start to a better desk.",
    bundleItems: [3, 10, 12],
  },
  {
    id: 22, slug: "cosy-evening-set", name: "Cosy Evening Set",
    category: "gifting", price: 1899, mrp: 2197, rating: 4.9, reviews: 29, stock: 8,
    image: "/images/gift-evening.jpg", badge: "Gift set",
    description: "A ribbed ceramic vase, brass taper holders and a vanilla and sandalwood candle for slow evenings.",
    bundleItems: [5, 7, 6],
  },
  {
    id: 23, slug: "fresh-start-journal-set", name: "Fresh Start Journal Set",
    category: "gifting", price: 999, mrp: 1197, rating: 4.7, reviews: 26, stock: 12,
    image: "/images/gift-journal.jpg", badge: "Gift set",
    description: "A linen-bound journal, a dotted notebook pack and a metal pen. Perfect for new beginnings.",
    bundleItems: [9, 11, 12],
  },
  {
    id: 24, slug: "tidy-desk-set", name: "Tidy Desk Set",
    category: "gifting", price: 2299, mrp: 2647, rating: 4.8, reviews: 22, stock: 7,
    image: "/images/gift-tidy.jpg", badge: "Gift set",
    description: "A wooden desk organiser, a marble-finish tray and a felt desk mat for a clear, calm workspace.",
    bundleItems: [14, 19, 15],
  },
];

// ---------- helpers ----------
export const getProductBySlug = (slug) => products.find((p) => p.slug === slug);
export const getProductById = (id) => products.find((p) => p.id === id);
export const getByCategory = (slug) => products.filter((p) => p.category === slug);
export const getRelated = (product, limit = 4) =>
  products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, limit);
export const getBundleItems = (product) =>
  (product.bundleItems || []).map(getProductById).filter(Boolean);
export const discountPercent = (p) =>
  p.mrp && p.mrp > p.price ? Math.round(((p.mrp - p.price) / p.mrp) * 100) : 0;
export const formatPrice = (n) => `₹${n.toLocaleString("en-IN")}`;