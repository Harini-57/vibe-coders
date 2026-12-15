const express = require("express");
const router = express.Router();

const {
  getProducts,
  getSingleProduct,
  createProduct,
  deleteProduct,
  addReview,
} = require("../controllers/productController");

router.get("/", getProducts);

// ✅ VIEW PAGE FIX
router.get("/:id", getSingleProduct);

router.post("/", createProduct);

// ✅ ADD REVIEW
router.post("/:id/review", addReview);

router.put("/:id", deleteProduct);

module.exports = router;