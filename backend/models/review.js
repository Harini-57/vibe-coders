const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    productId: String,

    userName: String,

    rating: {
      type: Number,
      min: 1,
      max: 5,
    },

    comment: String,
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.Review ||
  mongoose.model("Review", reviewSchema);