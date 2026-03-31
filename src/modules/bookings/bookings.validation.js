import Joi from "joi";

export const createBookingSchema = Joi.object({
  resourceId: Joi.string().required(),
  startAt: Joi.date().iso().required(),
  endAt: Joi.date().iso().greater(Joi.ref("startAt")).required(),
  customerName: Joi.string().optional(),
  customerEmail: Joi.string().email().optional(),
  customerPhone: Joi.string().optional(),
  notes: Joi.string().optional(),
});

export const updateBookingSchema = Joi.object({
  resourceId: Joi.string().optional(),
  startAt: Joi.date().iso().optional(),
  endAt: Joi.date().iso().greater(Joi.ref("startAt")).optional(),
  status: Joi.string()
    .valid("pending", "confirmed", "cancelled", "completed")
    .optional(),
});
