// routes/productRoutes.js
const express = require("express");
const router = express.Router();
const ProductController = require("../Controllers/ProductController");

router.get("/", ProductController.getProducts);
router.get("/:id", ProductController.getProductById);

module.exports = router;
