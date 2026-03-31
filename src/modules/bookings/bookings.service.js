import { pubsub } from "../../graphql/context.js";
import { BookingModel } from "./booking.model.js";

export class BookingsService {
  async getAll(userId) {
    return BookingModel.find({ userId }).sort({ startAt: 1 });
  }

  async getById(id, userId) {
    const booking = await BookingModel.findOne({ _id: id, userId });
    if (!booking) {
      throw new Error("Booking not found");
    }
    return booking;
  }

  async create({
    userId,
    resourceId,
    startAt,
    endAt,
    customerName,
    customerEmail,
    customerPhone,
    notes,
  }) {
    // availability logic буде додана окремо
    const booking = await BookingModel.create({
      userId,
      resourceId,
      startAt,
      endAt,
      customerName,
      customerEmail,
      customerPhone,
      notes,
    });

    // Publish subscription event for booking creation
    await pubsub.publish("BOOKING_CREATED", { bookingCreated: booking });

    return booking;
  }

  async update(id, userId, updateData) {
    // Check if booking exists and belongs to user before updating
    const existingBooking = await BookingModel.findOne({ _id: id, userId });
    if (!existingBooking) {
      throw new Error("Booking not found");
    }

    const booking = await BookingModel.findOneAndUpdate(
      { _id: id, userId },
      updateData,
      { new: true }
    );

    if (!booking) {
      throw new Error("Booking not found");
    }

    // Publish subscription events based on the update
    if (updateData.status && existingBooking.status !== updateData.status) {
      await pubsub.publish("BOOKING_STATUS_CHANGED", {
        bookingStatusChanged: booking,
      });
    }
    await pubsub.publish("BOOKING_UPDATED", { bookingUpdated: booking });

    return booking;
  }

  async delete(id, userId) {
    const booking = await BookingModel.findOne({ _id: id, userId });
    if (!booking) {
      throw new Error("Booking not found");
    }

    const result = await BookingModel.deleteOne({ _id: id, userId });
    if (result.deletedCount === 0) {
      throw new Error("Booking not found");
    }

    // Publish subscription event for booking deletion
    await pubsub.publish("BOOKING_DELETED", { bookingDeleted: id });

    return booking;
  }
}
