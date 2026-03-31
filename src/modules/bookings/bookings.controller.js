import { BookingsService } from "./bookings.service.js";
import {
  createBookingSchema,
  updateBookingSchema,
} from "./bookings.validation.js";

const service = new BookingsService();

export class BookingsController {
  static async getAll(req, res, next) {
    try {
      const bookings = await service.getAll(req.user.id);
      res.json({ success: true, data: bookings });
    } catch (e) {
      next(e);
    }
  }

  static async getById(req, res, next) {
    try {
      const booking = await service.getById(req.params.id, req.user.id);
      res.json({ success: true, data: booking });
    } catch (e) {
      next(e);
    }
  }

  static async create(req, res, next) {
    try {
      const { error, value } = createBookingSchema.validate(req.body);
      if (error) {
        return res.status(400).json({ success: false, message: error.message });
      }

      const booking = await service.create({
        userId: req.user.id,
        ...value,
      });

      res.status(201).json({ success: true, data: booking });
    } catch (e) {
      next(e);
    }
  }

  static async update(req, res, next) {
    try {
      const { error, value } = updateBookingSchema.validate(req.body);
      if (error) {
        return res.status(400).json({ success: false, message: error.message });
      }

      const booking = await service.update(req.params.id, req.user.id, value);
      res.json({ success: true, data: booking });
    } catch (e) {
      next(e);
    }
  }

  static async delete(req, res, next) {
    try {
      await service.delete(req.params.id, req.user.id);
      res.json({ success: true });
    } catch (e) {
      next(e);
    }
  }
}
