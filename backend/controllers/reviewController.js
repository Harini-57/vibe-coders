const Review = require("../models/review");

// ADD REVIEW
exports.addReview = async (req, res) => {
  try {
    const { productId, userName, rating, comment } = req.body;

    const review = await Review.create({
      productId,
      userName,
      rating,
      comment,
    });

    res.json(review);
  } catch (err) {
    res.status(500).json({ message: "Review failed" });
  }
};

// GET REVIEWS
exports.getReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      productId: req.params.id,
    }).sort({ createdAt: -1 });

    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: "Fetch failed" });
  }
};