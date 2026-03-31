import express from "express";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import {
  create,
  deleteNotificationById,
  list,
  listUnread,
  markAllRead,
  markRead,
} from "./notifications.controller.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/", list);
router.get("/unread", listUnread);
router.post("/", create);
router.patch("/:id/read", markRead);
router.patch("/read/all", markAllRead);
router.delete("/:id", deleteNotificationById);

export default router;
