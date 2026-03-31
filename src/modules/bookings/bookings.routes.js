import { Router } from "express";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { BookingsController } from "./bookings.controller.js";

const router = Router();

router.use(authMiddleware);

router.get("/", BookingsController.getAll);
router.get("/:id", BookingsController.getById);
router.post("/", BookingsController.create);
router.put("/:id", BookingsController.update);
router.delete("/:id", BookingsController.delete);
router.patch("/:id", BookingsController.update);

export default router;
