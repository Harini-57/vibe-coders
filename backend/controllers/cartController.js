const Cart = require("../models/cart");

// ✅ ADD TO CART
exports.addToCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId } = req.body;

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({ userId, items: [] });
    }

    const itemIndex = cart.items.findIndex(
      (item) => item.productId.toString() === productId
    );

    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += 1;
    } else {
      cart.items.push({ productId, quantity: 1 });
    }

    await cart.save();
    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: "Add to cart failed" });
  }
};

// ✅ GET CART
exports.getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user.id })
      .populate("items.productId");

    res.json(cart || { items: [] });
  } catch (err) {
    res.status(500).json({ message: "Fetch cart failed" });
  }
};

// ✅ REMOVE ITEM (FIXED ERROR)
exports.removeFromCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user.id });

    if (!cart) return res.json({ items: [] });

    cart.items = cart.items.filter(
      (item) => item.productId.toString() !== req.params.id
    );

    await cart.save();

    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: "Remove failed" });
  }
};