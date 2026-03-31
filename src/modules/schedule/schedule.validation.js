import Joi from "joi";

export const createScheduleSchema = Joi.object({
  title: Joi.string().min(2).max(100).required(),
  description: Joi.string().max(500).optional(),
  startAt: Joi.date().iso().required(),
  endAt: Joi.date().iso().greater(Joi.ref("startAt")).required(),
  location: Joi.string().max(200).optional(),
  attendees: Joi.array().items(Joi.string().hex().length(24)).optional(),
  recurring: Joi.boolean().optional(),
  recurrenceRule: Joi.string().optional(),
});

export const updateScheduleSchema = Joi.object({
  title: Joi.string().min(2).max(100).optional(),
  description: Joi.string().max(500).optional(),
  startAt: Joi.date().iso().optional(),
  endAt: Joi.date().iso().greater(Joi.ref("startAt")).optional(),
  location: Joi.string().max(200).optional(),
  attendees: Joi.array().items(Joi.string().hex().length(24)).optional(),
  status: Joi.string()
    .valid("scheduled", "in-progress", "completed", "cancelled")
    .optional(),
  recurring: Joi.boolean().optional(),
  recurrenceRule: Joi.string().optional(),
});
