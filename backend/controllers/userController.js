const User = require("../models/user");

// SAVE ADDRESS
exports.saveAddress = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { address: req.body },
      { new: true }
    );

    res.json(user.address);
  } catch (err) {
    res.status(500).json({ message: "Failed to save address" });
  }
};

// GET ADDRESS
exports.getAddress = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.json(user.address || {});
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch address" });
  }
};

// GET PROFILE (NEW)
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch profile" });
  }
};