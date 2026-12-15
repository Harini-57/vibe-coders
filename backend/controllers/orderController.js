const Order = require("../models/order");
const Product = require("../models/product");

// PLACE ORDER
exports.placeOrder = async (req, res) => {
  try {
    const order = await Order.create(req.body);

    for (const item of req.body.products) {
      const product = await Product.findById(item._id);

      if (product) {
        const orderedQty = item.quantity || 1;

        if (product.stock < orderedQty) {
          return res.status(400).json({
            message: `${product.name} only has ${product.stock} left`,
          });
        }

        product.stock -= orderedQty;
        await product.save();
      }
    }

    res.status(201).json(order);
  } catch (err) {
    console.log(err.message);
    res.status(500).json({ message: "Order failed" });
  }
};

// GET ORDERS
exports.getOrders = async (req, res) => {
  try {
    const { email } = req.query;
    const filter = email ? { userEmail: email } : {};

    const orders = await Order.find(filter).sort({ createdAt: -1 });

    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Fetch failed" });
  }
};

// START DELIVERY
exports.startDelivery = async (req, res) => {
  try {
    const updated = await Order.findByIdAndUpdate(
      req.params.id,
      { orderStatus: "Out for Delivery" },
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Start delivery failed" });
  }
};

// PAYMENT DONE
exports.confirmPaymentDone = async (req, res) => {
  try {
    const updated = await Order.findByIdAndUpdate(
      req.params.id,
      {
        paymentStatus: "Paid",
        orderStatus: "Delivered",
      },
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Payment failed" });
  }
};