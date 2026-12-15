import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";

function Checkout() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/orders");

      const filtered = res.data.filter(
        (o) =>
          o.orderStatus === "Out for Delivery" ||
          o.orderStatus === "Delivered"
      );

      setOrders(filtered);
    } catch (err) {
      console.log(err.message);
    }
  }, []);

  useEffect(() => {
    fetchOrders();

    const interval = setInterval(fetchOrders, 3000);
    return () => clearInterval(interval);
  }, [fetchOrders]);

  return (
    <div className="page-container">
      <h1>🚚 Delivery Checkout</h1>

      {orders.length === 0 ? (
        <p>No delivery orders available</p>
      ) : (
        orders.map((order) => (
          <div key={order._id} className="order-card">
            <h3>📦 Delivery Order</h3>

            <p><strong>Email:</strong> {order.userEmail}</p>
            <p><strong>Status:</strong> {order.orderStatus}</p>
            <p><strong>Payment:</strong> {order.paymentStatus}</p>

            {/* ✅ FULL DELIVERY ADDRESS */}
            <div style={{ marginTop: "15px" }}>
              <h3>📍 Delivery Address</h3>
              <p>
                {order.address?.doorNo}, {order.address?.streetName}
              </p>
              <p>
                {order.address?.townName}, {order.address?.district}
              </p>
              <p>
                {order.address?.state} - {order.address?.pincode}
              </p>

              {/* ✅ PHONE FIX */}
              <p>📞 Phone: {order.address?.phone}</p>
              <p>📞 Alt Phone: {order.address?.altPhone}</p>
            </div>

            <h3 style={{ marginTop: "20px" }}>🛍 Products</h3>

            {order.products.map((p, i) => (
              <div key={i} className="cart-item">
                <img
                  src={p.image}
                  alt={p.name}
                  className="product-small-img"
                />
                <p><strong>{p.name}</strong></p>
                <p>₹{p.price}</p>
                <p>Qty: {p.quantity || 1}</p>
              </div>
            ))}

            {order.paymentStatus === "Paid" && (
              <p
                style={{
                  color: "green",
                  fontWeight: "bold",
                  marginTop: "15px",
                }}
              >
                ✅ Payment Received - Delivered
              </p>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default Checkout;