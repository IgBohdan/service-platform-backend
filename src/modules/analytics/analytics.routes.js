import express from "express";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { roleMiddleware } from "../../middlewares/role.middleware.js";
import {
  getBookingAnalytics,
  getDashboardStats,
  getRevenueAnalytics,
  getServiceAnalytics,
  getTopServicesAnalytics,
  getTrends,
  getUserAnalytics,
} from "./analytics.controller.js";

const router = express.Router();

// All analytics routes require authentication and admin/manager role
router.use(authMiddleware);
router.use(roleMiddleware(["admin", "manager"]));

router.get("/dashboard", getDashboardStats);
router.get("/bookings", getBookingAnalytics);
router.get("/users", getUserAnalytics);
router.get("/services", getServiceAnalytics);
router.get("/revenue", getRevenueAnalytics);
router.get("/trends", getTrends);
router.get("/top-services", getTopServicesAnalytics);

export default router;
