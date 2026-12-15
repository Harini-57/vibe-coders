import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import "./styles/main.scss";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import Profile from "./pages/Profile";
import ProductDetails from "./pages/ProductDetails";
import Checkout from "./pages/Checkout";

function App() {
  const email = localStorage.getItem("email");
  const isAdmin = localStorage.getItem("isAdmin");

  return (
    <Router>
      <nav className="navbar">
        <div className="nav-links">
          {!email ? (
            <>
              <Link to="/register">Register</Link>
              <Link to="/login">Login</Link>
            </>
          ) : isAdmin === "true" ? (
            <>
              <Link to="/orders">📦 Orders</Link>
              <Link to="/checkout">🚚 Delivery Checkout</Link>
              <Link to="/products">🛍 Manage Products</Link>
            </>
          ) : (
            <>
              <Link to="/products">🛍 Products</Link>
              <Link to="/cart">🛒 Cart</Link>
              <Link to="/orders">📦 My Orders</Link>
            </>
          )}
        </div>

        <div>
          {email && (
            <Link to="/profile">
              👤 {isAdmin === "true" ? "Admin" : email}
            </Link>
          )}
        </div>
      </nav>

      <div className="page-container">
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/products" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
