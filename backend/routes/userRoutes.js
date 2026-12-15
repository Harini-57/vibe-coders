const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
  saveAddress,
  getAddress,
  getProfile,
} = require("../controllers/userController");

router.post("/address", auth, saveAddress);
router.get("/address", auth, getAddress);
router.get("/profile", auth, getProfile);

module.exports = router;