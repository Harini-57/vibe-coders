import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";

function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const isAdmin = localStorage.getItem("isAdmin");

  const fetchOrders = useCallback(async () => {
    const res = await axios.get("http://localhost:5000/api/orders");
    setOrders(res.data);
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  if (isAdmin !== "true") {
    return <h2>Access Denied 🚫</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>🛠 Admin Dashboard</h1>

      {orders.map(order => (
        <div key={order._id} style={{ border: "2px solid orange", padding: "15px", marginBottom: "15px" }}>
          <p><strong>Email:</strong> {order.userEmail}</p>
          <p><strong>Status:</strong> {order.orderStatus}</p>
          <p><strong>Payment:</strong> {order.paymentStatus}</p>

          {/* ✅ FULL ADDRESS FIX */}
          <p>
            <strong>Address:</strong><br />
            {order.address?.doorNo}, {order.address?.streetName},<br />
            {order.address?.townName}, {order.address?.district},<br />
            {order.address?.state}<br />
            📞 {order.address?.phone}<br />
            📞 Alt: {order.address?.altPhone}<br />
            📮 {order.address?.pincode}
          </p>

          {order.paymentStatus === "Paid" && (
            <p style={{ color: "green" }}>
              ✅ Customer has paid cash
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

export default AdminDashboard;