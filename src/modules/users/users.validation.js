import Joi from "joi";

export const createUserSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid("admin", "manager", "employee").optional(),
});

export const updateUserSchema = Joi.object({
  email: Joi.string().email().optional(),
  password: Joi.string().min(6).optional(),
  role: Joi.string().valid("admin", "manager", "employee").optional(),
  isActive: Joi.boolean().optional(),
});

export const deactivateUserSchema = Joi.object({
  isActive: Joi.boolean().required(),
});
