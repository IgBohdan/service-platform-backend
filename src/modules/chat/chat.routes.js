import express from "express";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import { listMessages, send } from "./chat.controller.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/messages", listMessages);
router.post("/messages", send);

export default router;
