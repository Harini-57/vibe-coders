import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import "../styles/main.scss";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [quantity, setQuantity] = useState(1);

  const [review, setReview] = useState({
    userName: "",
    rating: "",
    comment: "",
  });

  const fetchProduct = useCallback(async () => {
    try {
      const productRes = await axios.get(
        `http://localhost:5000/api/products/${id}`
      );
      setProduct(productRes.data);

      const reviewRes = await axios.get(
        `http://localhost:5000/api/reviews/${id}`
      );
      setReviews(reviewRes.data);
    } catch (err) {
      console.log("Fetch error:", err.message);
    }
  }, [id]);

  useEffect(() => {
    fetchProduct();
  }, [fetchProduct]);

  // ✅ ADD TO CART WITH SELECTED QUANTITY
  const addToCart = () => {
    const qty = Number(quantity);

    if (qty < 1) {
      alert("❌ Quantity must be at least 1");
      return;
    }

    if (qty > product.stock) {
      alert(`❌ Only ${product.stock} item(s) available`);
      return;
    }

    const existingCart =
      JSON.parse(localStorage.getItem("cart")) || [];

    const existingIndex = existingCart.findIndex(
      (item) => item._id === product._id
    );

    if (existingIndex !== -1) {
      const newQty = existingCart[existingIndex].quantity + qty;

      if (newQty > product.stock) {
        alert(`❌ Only ${product.stock} item(s) available`);
        return;
      }

      existingCart[existingIndex].quantity = newQty;
    } else {
      existingCart.push({
        ...product,
        quantity: qty,
      });
    }

    localStorage.setItem("cart", JSON.stringify(existingCart));
    alert("✅ Added to cart");
  };

  // ✅ SUBMIT REVIEW WITH AUTO REFRESH
  const submitReview = async () => {
    try {
      await axios.post("http://localhost:5000/api/reviews", {
        productId: id,
        ...review,
      });

      alert("✅ Review added");

      setReview({
        userName: "",
        rating: "",
        comment: "",
      });

      // ✅ instantly refresh reviews
      await fetchProduct();
    } catch (err) {
      console.log("Review error:", err.message);
      alert("❌ Review failed");
    }
  };

  if (!product) return <p>Loading...</p>;

  return (
    <div className="page-container">
      {/* ✅ PRODUCT DETAILS */}
      <div className="card">
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: "100%",
            maxHeight: "350px",
            objectFit: "contain",
          }}
        />

        <h1>{product.name}</h1>
        <p>{product.description}</p>
        <h2>₹{product.price}</h2>
        <p>📦 Stock: {product.stock}</p>

        {/* ✅ QUANTITY SELECTOR */}
        <input
          className="input"
          type="number"
          min="1"
          max={product.stock}
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          placeholder="Enter quantity"
        />

        <button className="btn primary" onClick={addToCart}>
          🛒 Add to Cart
        </button>
      </div>

      <br />

      {/* ✅ REVIEW FORM */}
      <div className="card">
        <h2>⭐ Add Review</h2>

        <input
          className="input"
          placeholder="Your Name"
          value={review.userName}
          onChange={(e) =>
            setReview({
              ...review,
              userName: e.target.value,
            })
          }
        />

        <input
          className="input"
          type="number"
          min="1"
          max="5"
          placeholder="Rating (1-5)"
          value={review.rating}
          onChange={(e) =>
            setReview({
              ...review,
              rating: e.target.value,
            })
          }
        />

        <textarea
          className="textarea"
          placeholder="Comment"
          value={review.comment}
          onChange={(e) =>
            setReview({
              ...review,
              comment: e.target.value,
            })
          }
        />

        <button className="btn success" onClick={submitReview}>
          Submit Review
        </button>
      </div>

      <br />

      {/* ✅ REVIEW LIST */}
      <div className="card">
        <h2>📝 Reviews</h2>

        {reviews.length === 0 ? (
          <p>No reviews yet</p>
        ) : (
          reviews.map((r, i) => (
            <div key={i} className="order-card">
              <h4>{r.userName}</h4>
              <p>⭐ {r.rating}/5</p>
              <p>{r.comment}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ProductDetails;