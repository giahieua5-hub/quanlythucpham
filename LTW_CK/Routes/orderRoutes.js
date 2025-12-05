// routes/orderRoutes.js
const express = require("express");
const router = express.Router();
const OrderController = require("../Controllers/orderController");

router.get("/", OrderController.getOrders);
router.get("/:id/details", OrderController.getOrderDetails);

module.exports = router;
