import express from "express";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { roleMiddleware } from "../../middlewares/role.middleware.js";
import {
  create,
  deactivate,
  getById,
  list,
  remove,
  update,
} from "./services.controller.js";

const router = express.Router();

router.use(authMiddleware);

// Public (для менеджера та персоналу)
router.get("/", list);
router.get("/:id", getById);

// Admin / Manager
router.post("/", roleMiddleware(["admin", "manager"]), create);
router.put("/:id", roleMiddleware(["admin", "manager"]), update);
router.patch(
  "/:id/deactivate",
  roleMiddleware(["admin", "manager"]),
  deactivate
);
router.delete("/:id", roleMiddleware(["admin", "manager"]), remove);

export default router;
