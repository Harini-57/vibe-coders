import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Products() {
  const isAdmin = localStorage.getItem("isAdmin");

  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("All");
  const [categories, setCategories] = useState(["All"]);
  const [deleteQty, setDeleteQty] = useState({});

  const [newProduct, setNewProduct] = useState({
    name: "",
    image: "",
    description: "",
    price: "",
    category: "",
    stock: "",
  });

  const fetchProducts = async (selectedCategory = "All") => {
    const url =
      selectedCategory === "All"
        ? "http://localhost:5000/api/products"
        : `http://localhost:5000/api/products?category=${selectedCategory}`;

    const res = await axios.get(url);
    setProducts(res.data);

    const uniqueCategories = [
      "All",
      ...new Set(res.data.map((p) => p.category)),
    ];
    setCategories(uniqueCategories);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleCategoryChange = (e) => {
    const selected = e.target.value;
    setCategory(selected);
    fetchProducts(selected);
  };

  const addProduct = async () => {
    await axios.post("http://localhost:5000/api/products", {
      ...newProduct,
      price: Number(newProduct.price),
      stock: Number(newProduct.stock),
    });

    alert("✅ Product added");

    setNewProduct({
      name: "",
      image: "",
      description: "",
      price: "",
      category: "",
      stock: "",
    });

    fetchProducts();
  };

  const deleteProductQty = async (id) => {
    const qty = Number(deleteQty[id] || 1);

    await axios.put(`http://localhost:5000/api/products/${id}`, {
      quantity: qty,
    });

    alert("✅ Stock updated");
    fetchProducts();
  };

  // ================= USER SIDE =================
  if (isAdmin !== "true") {
    return (
      <div className="page-container">
        <h1>🛍 Products</h1>

        <select
          className="select"
          value={category}
          onChange={handleCategoryChange}
        >
          {categories.map((cat, i) => (
            <option key={i}>{cat}</option>
          ))}
        </select>

        <div className="grid-products">
          {products.map((product) => (
            <div key={product._id} className="card">
              <img
                src={product.image}
                alt={product.name}
              />
              <h3>{product.name}</h3>
              <p>₹{product.price}</p>
              <Link to={`/product/${product._id}`}>
                <button className="btn primary">
                  👀 View
                </button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ================= ADMIN SIDE =================
  return (
    <div className="page-container">
      <h1>🛠 Manage Products</h1>

      <h3>Add Product</h3>

      <input
        className="input"
        placeholder="Name"
        value={newProduct.name}
        onChange={(e) =>
          setNewProduct({ ...newProduct, name: e.target.value })
        }
      />

      <input
        className="input"
        placeholder="Image URL"
        value={newProduct.image}
        onChange={(e) =>
          setNewProduct({ ...newProduct, image: e.target.value })
        }
      />

      <textarea
        className="textarea"
        placeholder="Description"
        value={newProduct.description}
        onChange={(e) =>
          setNewProduct({
            ...newProduct,
            description: e.target.value,
          })
        }
      />

      <input
        className="input"
        placeholder="Price"
        type="number"
        value={newProduct.price}
        onChange={(e) =>
          setNewProduct({ ...newProduct, price: e.target.value })
        }
      />

      <input
        className="input"
        placeholder="Category"
        value={newProduct.category}
        onChange={(e) =>
          setNewProduct({ ...newProduct, category: e.target.value })
        }
      />

      <input
        className="input"
        placeholder="Stock"
        type="number"
        value={newProduct.stock}
        onChange={(e) =>
          setNewProduct({ ...newProduct, stock: e.target.value })
        }
      />

      <button className="btn success" onClick={addProduct}>
        ➕ Add Product
      </button>

      <hr />

      <h2>📦 Product Inventory</h2>

      <div className="grid-products">
        {products.map((p) => (
          <div key={p._id} className="card">
            <img
              src={p.image}
              alt={p.name}
              className="product-small-img"
            />
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <p>₹{p.price}</p>
            <p>📦 Stock: {p.stock}</p>

            <input
              className="input"
              type="number"
              min="1"
              max={p.stock}
              placeholder="Qty to delete"
              value={deleteQty[p._id] || ""}
              onChange={(e) =>
                setDeleteQty({
                  ...deleteQty,
                  [p._id]: e.target.value,
                })
              }
            />

            <button
              className="btn danger"
              onClick={() => deleteProductQty(p._id)}
            >
              🗑 Delete Quantity
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;