import { Routes, Route, Link } from "react-router-dom";

const Page = ({ title }) => (
  <div className="mx-auto max-w-6xl px-6 py-20">
    <h1 className="text-4xl">{ title }</h1>
    <Link to="/" className="mt-4 inline-block text-sage-dark underline" >Home</Link>
  </div>
);

function App() {

  return (
    <Routes>
      <Route path="/" element={ <Page title="AUREL" /> }></Route>
      <Route path="/shop" element={ <Page title="Shop" /> }></Route>
      <Route path="/product/:slug" element={ <Page title="Product" /> }></Route> 
      <Route path="/cart" element={ <Page title="Cart" /> }></Route>
      <Route path="/checkout" element={ <Page title="Checkout" /> }></Route>
      <Route path="/order-success" element={ <Page title="Order Placed" /> }></Route>
      <Route path="/wishlist" element={ <Page title="Wishlist" /> }></Route>
      <Route path="*" element={ <Page title="Page not found" /> }></Route>
    </Routes>
  );
}

export default App
