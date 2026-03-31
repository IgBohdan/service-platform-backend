import { Router } from "express";
import authRoutes from "./modules/auth/auth.routes.js";

const publicRouter = Router();
const protectedRouter = Router();

// Public routes (no authentication required)
publicRouter.use("/auth", authRoutes);

// Protected routes (authentication required)
import analyticsRoutes from "./modules/analytics/analytics.routes.js";
import bookingsRoutes from "./modules/bookings/bookings.routes.js";
import customersRoutes from "./modules/customers/customers.routes.js";
import notificationsRoutes from "./modules/notifications/notifications.routes.js";
import scheduleRoutes from "./modules/schedule/schedule.routes.js";
import servicesRoutes from "./modules/services/services.routes.js";
import usersRoutes from "./modules/users/users.routes.js";
import chatRoutes from "./modules/chat/chat.routes.js";

protectedRouter.use("/users", usersRoutes);
protectedRouter.use("/services", servicesRoutes);
protectedRouter.use("/bookings", bookingsRoutes);
protectedRouter.use("/customers", customersRoutes);
protectedRouter.use("/notifications", notificationsRoutes);
protectedRouter.use("/schedule", scheduleRoutes);
protectedRouter.use("/analytics", analyticsRoutes);
protectedRouter.use("/chat", chatRoutes);

// Export both routers
export { protectedRouter, publicRouter };
