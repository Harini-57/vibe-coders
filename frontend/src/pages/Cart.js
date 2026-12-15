import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";

function Cart() {
  const [cart, setCart] = useState([]);
  const email = localStorage.getItem("email");

  const [address, setAddress] = useState({
    doorNo: "",
    streetName: "",
    townName: "",
    district: "",
    state: "",
    phone: "",
    altPhone: "",
    pincode: "",
  });

  const [deleteQty, setDeleteQty] = useState({});
  const [isEditingAddress, setIsEditingAddress] = useState(false);

  const fetchCart = useCallback(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  const fetchAddress = useCallback(() => {
    const savedAddress = JSON.parse(
      localStorage.getItem(`address_${email}`)
    );

    if (savedAddress) {
      setAddress(savedAddress);
      setIsEditingAddress(false);
    } else {
      setIsEditingAddress(true);
    }
  }, [email]);

  useEffect(() => {
    fetchCart();
    fetchAddress();
  }, [fetchCart, fetchAddress]);

  const handleChange = (e) => {
    setAddress({
      ...address,
      [e.target.name]: e.target.value,
    });
  };

  // ✅ SAVE / UPDATE ADDRESS
  const saveAddress = () => {
    localStorage.setItem(
      `address_${email}`,
      JSON.stringify(address)
    );

    alert("✅ Address saved successfully");
    setIsEditingAddress(false);
  };

  // ✅ EDIT ADDRESS
  const editAddress = () => {
    setIsEditingAddress(true);
  };

  // ✅ REMOVE QUANTITY
  const deleteCartQuantity = (index) => {
    const qtyToDelete = Number(deleteQty[index] || 1);
    const updatedCart = [...cart];
    const currentQty = updatedCart[index].quantity || 1;

    if (qtyToDelete > currentQty) {
      alert(`❌ Only ${currentQty} item(s) in cart`);
      return;
    }

    updatedCart[index].quantity = currentQty - qtyToDelete;

    if (updatedCart[index].quantity <= 0) {
      updatedCart.splice(index, 1);
    }

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));

    setDeleteQty({
      ...deleteQty,
      [index]: "",
    });

    alert("🗑 Cart updated");
  };

  // ✅ PLACE ORDER FIX
  const placeOrder = async () => {
    if (cart.length === 0) {
      alert("❌ Your cart is empty");
      return;
    }

    const requiredFields = [
      "doorNo",
      "streetName",
      "townName",
      "district",
      "state",
      "phone",
      "pincode",
    ];

    const isAddressIncomplete = requiredFields.some(
      (field) => !address[field]
    );

    if (isAddressIncomplete) {
      alert("❌ Please save complete address before placing order");
      return;
    }

    const totalAmount = cart.reduce(
      (sum, item) => sum + item.price * (item.quantity || 1),
      0
    );

    await axios.post("http://localhost:5000/api/orders", {
      userEmail: email,
      products: cart,
      totalAmount,
      address,
    });

    localStorage.removeItem("cart");
    setCart([]);

    alert("✅ Order placed successfully");
  };

  return (
    <div className="page-container">
      <h1>🛒 My Cart</h1>

      {/* ✅ CART ITEMS */}
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        cart.map((item, index) => (
          <div key={index} className="cart-item">
            <img
              src={item.image}
              alt={item.name}
              className="product-small-img"
            />

            <p><strong>{item.name}</strong></p>
            <p>{item.description}</p>
            <p>₹{item.price}</p>
            <p>Qty: {item.quantity}</p>

            <input
              className="input"
              type="number"
              min="1"
              max={item.quantity}
              placeholder="Qty to remove"
              value={deleteQty[index] || ""}
              onChange={(e) =>
                setDeleteQty({
                  ...deleteQty,
                  [index]: e.target.value,
                })
              }
            />

            <button
              className="btn danger"
              onClick={() => deleteCartQuantity(index)}
            >
              🗑 Remove Quantity
            </button>
          </div>
        ))
      )}

      {/* ✅ ADDRESS SECTION */}
      <h3 style={{ marginTop: "20px" }}>📍 Address</h3>

      {!isEditingAddress ? (
        <div className="order-card">
          <p>{address.doorNo}, {address.streetName}</p>
          <p>{address.townName}, {address.district}</p>
          <p>{address.state} - {address.pincode}</p>
          <p>📞 {address.phone}</p>
          <p>📞 Alt: {address.altPhone}</p>

          <button
            className="btn info"
            onClick={editAddress}
          >
            ✏ Edit Address
          </button>
        </div>
      ) : (
        <>
          <input className="input" name="doorNo" placeholder="Door No" value={address.doorNo} onChange={handleChange} />
          <input className="input" name="streetName" placeholder="Street Name" value={address.streetName} onChange={handleChange} />
          <input className="input" name="townName" placeholder="Town Name" value={address.townName} onChange={handleChange} />
          <input className="input" name="district" placeholder="District" value={address.district} onChange={handleChange} />
          <input className="input" name="state" placeholder="State" value={address.state} onChange={handleChange} />
          <input className="input" name="phone" placeholder="Phone" value={address.phone} onChange={handleChange} />
          <input className="input" name="altPhone" placeholder="Alternate Phone" value={address.altPhone} onChange={handleChange} />
          <input className="input" name="pincode" placeholder="Pincode" value={address.pincode} onChange={handleChange} />

          <button
            className="btn info"
            onClick={saveAddress}
          >
            💾 Save Address
          </button>
        </>
      )}

      <br />

      {/* ✅ PLACE ORDER */}
      <button
        className="btn success"
        onClick={placeOrder}
        style={{ marginTop: "20px" }}
      >
        📦 Place Order
      </button>
    </div>
  );
}

export default Cart;