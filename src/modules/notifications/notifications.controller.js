import {
  createNotification,
  deleteNotification,
  getNotifications,
  getUnreadNotifications,
  markAllAsRead,
  markAsRead,
} from "./notifications.service.js";
import { createNotificationSchema } from "./notifications.validation.js";

export const create = async (req, res, next) => {
  try {
    const { error, value } = createNotificationSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ success: false, message: error.message });
    }

    const notification = await createNotification(value);
    res.status(201).json({ success: true, data: notification });
  } catch (err) {
    next(err);
  }
};

export const list = async (req, res, next) => {
  try {
    const userId = req.user.id || req.user._id;
    const notifications = await getNotifications(userId);
    res.json({ success: true, data: notifications });
  } catch (err) {
    next(err);
  }
};

export const listUnread = async (req, res, next) => {
  try {
    const userId = req.user.id || req.user._id;
    const notifications = await getUnreadNotifications(userId);
    res.json({ success: true, data: notifications });
  } catch (err) {
    next(err);
  }
};

export const markRead = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id || req.user._id;
    const notification = await markAsRead(id, userId);

    if (!notification) {
      return res
        .status(404)
        .json({ success: false, message: "Notification not found" });
    }

    res.json({ success: true, data: notification });
  } catch (err) {
    next(err);
  }
};

export const markAllRead = async (req, res, next) => {
  try {
    const userId = req.user.id || req.user._id;
    await markAllAsRead(userId);
    res.json({ success: true, message: "All notifications marked as read" });
  } catch (err) {
    next(err);
  }
};

export const deleteNotificationById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id || req.user._id;
    const deleted = await deleteNotification(id, userId);

    if (!deleted) {
      return res
        .status(404)
        .json({ success: false, message: "Notification not found" });
    }

    res.json({ success: true, message: "Notification deleted" });
  } catch (err) {
    next(err);
  }
};
