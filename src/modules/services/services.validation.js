import Joi from "joi";

export const createServiceSchema = Joi.object({
  title: Joi.string().min(2).max(100).required(),
  description: Joi.string().max(500).optional(),
  price: Joi.number().min(0).required(),
  durationMinutes: Joi.number().min(5).required(),
  imageUrl: Joi.string().optional().empty(""),
  assignedStaff: Joi.array().items(Joi.string().hex().length(24)).optional(),
});

export const updateServiceSchema = Joi.object({
  title: Joi.string().min(2).max(10).optional(),
  description: Joi.string().max(500).optional(),
  price: Joi.number().min(0).optional(),
  durationMinutes: Joi.number().min(5).optional(),
  assignedStaff: Joi.array().items(Joi.string().hex().length(24)).optional(),
  isActive: Joi.boolean().optional(),
});
