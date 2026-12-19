import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import { QuickViewProvider } from "./context/QuickViewContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import Wishlist from "./pages/Wishlist";
import Contact from "./pages/Contact";
import ShippingReturns from "./pages/ShippingReturns";
import GiftBox from "./pages/GiftBox";
import Orders from "./pages/Orders";
import NotFound from "./pages/NotFound";
import Splash from "./components/Splash";
import CartDrawer from "./components/CartDrawer";
import CartToast from "./components/CartToast";
import QuickViewModal from "./components/QuickViewModal";
import PageBackdrop from "./components/PageBackdrop";
import { ProductProvider } from "./context/ProductContext";
import Spaces from "./pages/Spaces";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  return (
    <ProductProvider>
      <CartProvider>
        <WishlistProvider>
          <QuickViewProvider>
            <Splash />
            <CartDrawer />
            <CartToast />
            <QuickViewModal />
            <ScrollToTop />
            {pathname !== "/" && <PageBackdrop />}
            <Navbar />
            <main key={pathname} className="page-in min-h-[60vh]">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/product/:slug" element={<ProductDetail />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/order-success" element={<OrderSuccess />} />
                <Route path="/wishlist" element={<Wishlist />} />
                <Route path="/gift-box" element={<GiftBox />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/shipping-returns" element={<ShippingReturns />} />
                <Route path="*" element={<NotFound />} />
                <Route path="/spaces/:slug" element={<Spaces />} />
              </Routes>
            </main>
            <Footer />
          </QuickViewProvider>
        </WishlistProvider>
      </CartProvider>
    </ProductProvider>
  );
}