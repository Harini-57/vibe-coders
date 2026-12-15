import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";

function Orders() {
  const [orders, setOrders] = useState([]);
  const isAdmin = localStorage.getItem("isAdmin");
  const email = localStorage.getItem("email");

  const fetchOrders = useCallback(async () => {
    const url =
      isAdmin === "true"
        ? "http://localhost:5000/api/orders"
        : `http://localhost:5000/api/orders?email=${email}`;

    const res = await axios.get(url);

    if (isAdmin === "true") {
      setOrders(res.data.filter((o) => o.orderStatus === "Placed"));
    } else {
      setOrders(res.data);
    }
  }, [isAdmin, email]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const startDelivery = async (id) => {
    await axios.put(`http://localhost:5000/api/orders/${id}/start-delivery`);
    await fetchOrders();
  };

  const paymentDone = async (id) => {
    await axios.put(`http://localhost:5000/api/orders/${id}/payment-done`);
    await fetchOrders();
  };

  return (
    <div className="page-container">
      <h1>{isAdmin === "true" ? "📦 Admin Orders" : "🛍 My Orders"}</h1>

      {orders.map((order) => (
        <div key={order._id} className="order-card">
          <p><strong>Email:</strong> {order.userEmail}</p>
          <p><strong>Status:</strong> {order.orderStatus}</p>
          <p><strong>Payment:</strong> {order.paymentStatus}</p>

          <h3>🛒 Products</h3>
          <div className="grid-products">
            {order.products.map((p, i) => (
              <div key={i} className="card">
                <img src={p.image} alt={p.name} className="product-small-img" />
                <h4>{p.name}</h4>
                <p>₹{p.price}</p>
                <p>Qty: {p.quantity}</p>
              </div>
            ))}
          </div>

          {isAdmin === "true" && (
            <button
              className="btn primary"
              onClick={() => startDelivery(order._id)}
            >
              🚚 Start Delivery
            </button>
          )}

          {isAdmin !== "true" &&
            order.orderStatus === "Out for Delivery" && (
              <button
                className="btn success"
                onClick={() => paymentDone(order._id)}
              >
                ✅ Payment Done
              </button>
            )}
        </div>
      ))}
    </div>
  );
}

export default Orders;