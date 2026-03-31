import { pubsub } from "../../graphql/context.js";
import Notification from "./notifications.model.js";

export const createNotification = async ({
  userId,
  title,
  message,
  type,
  data,
}) => {
  const notification = await Notification.create({
    userId,
    title,
    message,
    type,
    data,
  });

  // Publish subscription event for notification creation
  await pubsub.publish("NOTIFICATION_CREATED", {
    notificationCreated: notification,
  });

  return notification;
};

export const getNotifications = async (userId) => {
  return Notification.find({ userId }).sort({ createdAt: -1 });
};

export const getUnreadNotifications = async (userId) => {
  return Notification.find({ userId, read: false }).sort({ createdAt: -1 });
};

export const markAsRead = async (notificationId, userId) => {
  const notification = await Notification.findOneAndUpdate(
    { _id: notificationId, userId },
    { read: true },
    { new: true }
  );

  // Publish subscription event for notification update
  if (notification) {
    await pubsub.publish("NEW_NOTIFICATION", { newNotification: notification });
  }

  return notification;
};

export const markAllAsRead = async (userId) => {
  return Notification.updateMany({ userId, read: false }, { read: true });
};

export const deleteNotification = async (notificationId, userId) => {
  const notification = await Notification.findOneAndDelete({
    _id: notificationId,
    userId,
  });

  return notification;
};
