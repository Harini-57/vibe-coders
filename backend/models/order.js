const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    userEmail: {
      type: String,
      required: true,
    },

    products: [
      {
        _id: String,
        name: String,
        image: String,
        description: String,
        price: Number,
        quantity: {
          type: Number,
          default: 1,
        },
      },
    ],

    totalAmount: {
      type: Number,
      required: true,
    },

    address: {
      doorNo: String,
      streetName: String,
      townName: String,
      district: String,
      state: String,
      phone: String,
      altPhone: String,
      pincode: String,
    },

    paymentMethod: {
      type: String,
      default: "COD",
    },

    paymentStatus: {
      type: String,
      default: "Pending",
    },

    orderStatus: {
      type: String,
      default: "Placed",
    },
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.Order ||
  mongoose.model("Order", orderSchema);