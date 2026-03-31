import express from "express";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { roleMiddleware } from "../../middlewares/role.middleware.js";
import * as customersController from "./customers.controller.js";

const router = express.Router();

/**
 * Global middleware for this module
 */
router.use(authMiddleware);

/**
 * GET /customers
 * Roles: admin, manager
 */
router.get("/", roleMiddleware(["admin", "manager"]), customersController.list);

/**
 * GET /customers/:id
 * Roles: admin, manager
 */
router.get(
  "/:id",
  roleMiddleware(["admin", "manager"]),
  customersController.getById
);

/**
 * POST /customers
 * Roles: admin, manager
 */
router.post(
  "/",
  roleMiddleware(["admin", "manager"]),
  customersController.create
);

/**
 * PUT /customers/:id
 * Roles: admin, manager
 */
router.put(
  "/:id",
  roleMiddleware(["admin", "manager"]),
  customersController.update
);

/**
 * PATCH /customers/:id/deactivate
 * Soft delete (isActive = false)
 * Roles: admin, manager
 */
router.patch(
  "/:id/deactivate",
  roleMiddleware(["admin", "manager"]),
  customersController.deactivate
);

/**
 * DELETE /customers/:id
 * Roles: admin, manager
 */
router.delete(
  "/:id",
  roleMiddleware(["admin", "manager"]),
  customersController.remove
);

export default router;
