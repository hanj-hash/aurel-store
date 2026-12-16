AUREL — Objects for Everyday Living

AUREL is a curated lifestyle e-commerce storefront featuring thoughtfully selected products for home decor, stationery, workspace organisation and everyday living.

Designed around a warm, minimal visual identity, AUREL focuses on providing a clean and intuitive shopping experience through product discovery, personalised wishlists, cart management and a streamlined checkout flow.

Live Website: https://aurel-store-inky.vercel.app/

GitHub Repository: https://github.com/hanj-hash/aurel-store

---

Features

Product Discovery

- Browse products across multiple lifestyle categories.
- Search products by name and description.
- Filter products by category and price range.
- Sort products by price and customer rating.
- View detailed product information.
- Explore featured products and related shopping sections.

Shopping Experience

- Add products to the shopping cart.
- Update product quantities and remove items.
- View cart contents through a dedicated cart page and quick-access drawer.
- Save favourite products to a wishlist.
- Persist cart and wishlist data using browser local storage.
- Receive feedback through cart notifications.
- Preview products using a quick-view modal.

Checkout

- Customer information and delivery address form.
- Input validation for essential customer details.
- Order summary with subtotal and applicable charges.
- Coupon code functionality.
- Gift-wrapping options and custom gift messages.
- Order confirmation page with order details.

Additional Features

- Custom gift-box builder.
- Shipping and returns information.
- Contact page.
- Responsive layouts for different screen sizes.
- Custom visual styling, typography and interactive elements.

---

Technology Stack

Technology| Purpose
React| Component-based user interface
Vite| Development server and build tooling
JavaScript (ES Modules)| Application logic
Tailwind CSS v4| Styling and responsive layouts
React Router| Client-side navigation
React Context API| Shared cart, wishlist and quick-view state
React Hooks| State and lifecycle management
Lucide React| Interface icons
Local Storage| Client-side cart, wishlist and order persistence
Vercel| Deployment and hosting

---

Project Structure

aurel-store/
│
├── public/
│   └── images/
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── data/
│   ├── pages/
│   ├── utils/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── vercel.json

---

Getting Started

Follow these steps to run AUREL locally.

Prerequisites

- Node.js (compatible with the installed Vite version)
- npm
- Git

Installation

1. Clone the repository

git clone https://github.com/hanj-hash/aurel-store.git

2. Navigate to the project directory

cd aurel-store

3. Install dependencies

npm install

4. Start the development server

npm run dev

Open the local URL displayed in your terminal to view the application.

Production Build

To create an optimised production build:

npm run build

To preview the production build locally:

npm run preview

---

Data and Storage

AUREL currently uses a locally defined product catalogue.

Shopping cart contents, wishlist selections, coupon information and the most recent order are stored in the browser's local storage.

This implementation provides persistence across page refreshes within the same browser.

Note: This is a frontend demonstration project. It does not currently include server-side product management, user authentication, a persistent order database or real payment processing.

---

Deployment

The application is deployed using Vercel.

The included "vercel.json" configuration provides a rewrite to support client-side routing when navigating directly to application routes.

Live Demo: https://aurel-store-inky.vercel.app/

---

Project Purpose

AUREL was developed as an e-commerce application project to explore modern frontend development, reusable React components, shared application state, client-side routing, product discovery and shopping workflows.

The project emphasises usability, responsive design, visual consistency and a structured component-based approach.

---

AUREL — Objects for Everyday Living.
