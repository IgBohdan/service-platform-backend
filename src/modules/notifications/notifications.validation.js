import Joi from "joi";

export const createNotificationSchema = Joi.object({
  userId: Joi.string().hex().length(24).required(),
  title: Joi.string().min(2).max(100).required(),
  message: Joi.string().min(1).max(500).required(),
  type: Joi.string().valid("info", "warning", "error", "success").optional(),
  data: Joi.object().optional(),
});

export const updateNotificationSchema = Joi.object({
  title: Joi.string().min(2).max(100).optional(),
  message: Joi.string().min(1).max(500).optional(),
  type: Joi.string().valid("info", "warning", "error", "success").optional(),
  read: Joi.boolean().optional(),
  data: Joi.object().optional(),
});
