const Product = require("../models/product");
const Review = require("../models/review");

// ✅ GET PRODUCTS
exports.getProducts = async (req, res) => {
  try {
    const { category } = req.query;

    let filter = { stock: { $gt: 0 } };

    if (category && category !== "All") {
      filter.category = category;
    }

    const products = await Product.find(filter);
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Fetch failed" });
  }
};

// ✅ GET SINGLE PRODUCT FOR VIEW PAGE
exports.getSingleProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    // ✅ fetch separate reviews
    const reviews = await Review.find({
      productId: req.params.id,
    }).sort({ createdAt: -1 });

    res.json({
      ...product.toObject(),
      reviews,
    });
  } catch (err) {
    res.status(500).json({
      message: "Single product fetch failed",
    });
  }
};

// ✅ CREATE PRODUCT
exports.createProduct = async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    const saved = await newProduct.save();

    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({
      message: "Create failed",
      error: err.message,
    });
  }
};

// ✅ DELETE PRODUCT BY QUANTITY
exports.deleteProduct = async (req, res) => {
  try {
    const { quantity } = req.body;

    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    if (quantity >= product.stock) {
      await Product.findByIdAndDelete(req.params.id);
      return res.json({
        message: "Product deleted completely",
      });
    }

    product.stock -= quantity;
    await product.save();

    res.json(product);
  } catch (err) {
    res.status(500).json({
      message: "Delete failed",
    });
  }
};

// ✅ ADD REVIEW
exports.addReview = async (req, res) => {
  try {
    const { userName, rating, comment } = req.body;

    const review = new Review({
      productId: req.params.id,
      userName,
      rating,
      comment,
    });

    const savedReview = await review.save();

    res.status(201).json(savedReview);
  } catch (err) {
    res.status(500).json({
      message: "Review failed",
    });
  }
};