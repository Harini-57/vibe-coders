const express = require("express");
const router = express.Router();

const orderController = require("../controllers/orderController");

// ✅ ROUTES
router.post("/", orderController.placeOrder);
router.get("/", orderController.getOrders);
router.put("/:id/start-delivery", orderController.startDelivery);
router.put("/:id/payment-done", orderController.confirmPaymentDone);

module.exports = router;
