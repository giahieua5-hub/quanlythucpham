import express from "express";
import { getDashboardStats } from "../Controllers/dashboardController.js";

const router = express.Router();

router.get("/", getDashboardStats);

export default router;
