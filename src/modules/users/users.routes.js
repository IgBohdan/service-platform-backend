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
} from "./users.controller.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/", roleMiddleware(["admin"]), list);
router.get("/:id", getById);
router.post("/", roleMiddleware(["admin"]), create);
router.put("/:id", roleMiddleware(["admin"]), update); // Додаємо маршрут для оновлення
router.patch("/:id/deactivate", roleMiddleware(["admin"]), deactivate);
router.delete("/:id", roleMiddleware(["admin"]), remove);

export default router;
