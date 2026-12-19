# AUREL — Objects for Everyday Living

AUREL is a curated full-stack lifestyle e-commerce storefront featuring thoughtfully selected products for plants, home decor, stationery, desk essentials, storage, and gifting.

Designed around a warm, minimal visual identity (olive, sage, butter, sand, blush, and terracotta), AUREL combines a React + Vite frontend with an Express + MongoDB backend.

- **Live Frontend**: https://aurel-store-inky.vercel.app/
- **GitHub Repository**: https://github.com/hanj-hash/aurel-store

---

## Features

### Product Discovery & Spaces
- Browse products across 6 lifestyle categories and 5 curated home spaces (**Living Room**, **Bedroom**, **Workspace**, **Kitchen**, **Entryway**).
- Live search bar with instant product dropdown results.
- Filter by category and price range; sort by featured, price (low/high), rating, and discount.
- Quick-view modal on product cards with mobile scroll lock and back-button support.
- Dedicated product detail pages with plant care guides, bundle breakdowns, customer reviews, and a **Recently Viewed** strip.

### Shopping, Wishlist & Gifting
- Slide-in shopping bag drawer with a free-delivery progress meter (`₹999+`), toast notifications, and subtle Web Audio feedback.
- Personalised **Wishlist** with custom saved notes, **Move all to bag**, and shareable URL links (`/wishlist?items=...`).
- **Build Your Own Gift Box** (`/gift-box`) 3-step customizer with 10% bundle savings and grouped cart/invoice display.

### Checkout, Orders & PDF Bill
- Checkout form with Indian `+91` mobile number, 6-digit pincode, address, and state validation, plus optional linen-paper gift wrap and message.
- Coupon support (`AUREL10`, `GIFT150`).
- **Order Confirmation** with a printable/downloadable PDF invoice (`Download / Print Bill (PDF)`).
- **Order History** (`/orders`) to view past orders, reprint bills, or reorder items in one click.

---

## Project Structure

```text
aurel/
├── client/          # React + Vite + Tailwind CSS v4 frontend
│   ├── public/      # Favicon and product/category/space images
│   ├── src/
│   │   ├── components/
│   │   ├── context/ # ProductContext, CartContext, WishlistContext, QuickViewContext
│   │   ├── data/    # Category & Space metadata and formatting helpers
│   │   ├── pages/   # Home, Shop, Spaces, ProductDetail, Cart, Checkout, Orders, etc.
│   │   └── utils/   # Pricing, orders, recently viewed, Web Audio chimes
│   └── vercel.json  # SPA rewrite config for Vercel
└── server/          # Express + Mongoose REST API
    ├── config/      # MongoDB connection
    ├── controllers/ # Product query handlers
    ├── data/        # Seed product catalogue & space mappings
    ├── models/      # Mongoose Product schema
    ├── routes/      # /api/products routes
    ├── seed.js      # Database seed script
    └── updateSpaces.js
```

---

## Getting Started Locally

### Prerequisites
- Node.js (v18+) and npm
- MongoDB Atlas connection string (or local MongoDB instance)

### 1. Clone the repository
```sh
git clone https://github.com/hanj-hash/aurel-store.git
cd aurel-store
```

### 2. Configure & start the Backend (`server/`)
```sh
cd server
npm install
```
Create `server/.env` (see `server/.env.example`):
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```
Seed the database (first time) and start the API server:
```sh
node seed.js
npm run dev
```

### 3. Configure & start the Frontend (`client/`)
Open a second terminal:
```sh
cd client
npm install
```
Optionally create `client/.env` (defaults to `http://localhost:5000`):
```env
VITE_API_URL=http://localhost:5000
```
Start the Vite dev server:
```sh
npm run dev
```

---

## Deployment

### Backend (`server/`) — Render / Railway
1. Create a new Web Service pointing to the `server` root directory.
2. Build command: `npm install`
3. Start command: `npm start` (`node server.js`)
4. Environment variables: `MONGO_URI` (and `PORT` if required by the host).

### Frontend (`client/`) — Vercel
1. Import the repo in Vercel and set **Root Directory** to `client`.
2. Framework Preset: **Vite** (`npm run build`, output directory `dist`).
3. Environment variable: `VITE_API_URL=https://<your-deployed-backend-url>`
4. `client/vercel.json` handles client-side route rewrites automatically.
