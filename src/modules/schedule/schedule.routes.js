import express from "express";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import {
  create,
  deleteScheduleById,
  getByDateRange,
  getById,
  list,
  update,
  updateStatus,
} from "./schedule.controller.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/", list);
router.get("/date-range", getByDateRange);
router.get("/:id", getById);
router.post("/", create);
router.patch("/:id", update);
router.patch("/:id/status", updateStatus);
router.delete("/:id", deleteScheduleById);
router.patch("/:id/deactivate", updateStatus);

export default router;
