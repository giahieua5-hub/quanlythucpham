import express from "express";
import { adminAuth } from "../middleware/adminAuth.js";

import {
    dashboardStats
} from "../Controllers/AdminDashboardController.js";

import {
    listProducts, addProduct, updateProduct, deleteProduct
} from "../Controllers/AdminProductController.js";

import {
    listOrders, orderDetail, updateOrderStatus
} from "../Controllers/AdminOrderController.js";

import {
    listUsers, toggleUserStatus
} from "../Controllers/AdminUserController.js";

const router = express.Router();

// Dashboard
router.get("/dashboard", adminAuth, dashboardStats);

// Products
router.get("/products", adminAuth, listProducts);
router.post("/products/add", adminAuth, addProduct);
router.put("/products/update", adminAuth, updateProduct);
router.delete("/products/delete/:id", adminAuth, deleteProduct);

// Orders
router.get("/orders", adminAuth, listOrders);
router.get("/orders/:id", adminAuth, orderDetail);
router.put("/orders/status", adminAuth, updateOrderStatus);

// Users
router.get("/users", adminAuth, listUsers);
router.put("/users/toggle", adminAuth, toggleUserStatus);

export default router;
