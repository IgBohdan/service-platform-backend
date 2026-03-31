import { BookingModel as Booking } from "../bookings/booking.model.js";
import Service from "../services/service.model.js";
import User from "../users/user.model.js";

// Get booking statistics
export const getBookingStats = async (userId, startDate, endDate) => {
  const matchCondition = {
    ...(userId && { userId }),
    ...(startDate &&
      endDate && {
        createdAt: {
          $gte: new Date(startDate),
          $lte: new Date(endDate),
        },
      }),
  };

  const stats = await Booking.aggregate([
    { $match: matchCondition },
    {
      $group: {
        _id: null,
        totalBookings: { $sum: 1 },
        totalConfirmed: {
          $sum: { $cond: [{ $eq: ["$status", "confirmed"] }, 1, 0] },
        },
        totalPending: {
          $sum: { $cond: [{ $eq: ["$status", "pending"] }, 1, 0] },
        },
        totalCancelled: {
          $sum: { $cond: [{ $eq: ["$status", "cancelled"] }, 1, 0] },
        },
      },
    },
  ]);

  return (
    stats[0] || {
      totalBookings: 0,
      totalConfirmed: 0,
      totalPending: 0,
      totalCancelled: 0,
    }
  );
};

// Get user statistics
export const getUserStats = async () => {
  const stats = await User.aggregate([
    {
      $group: {
        _id: null,
        totalUsers: { $sum: 1 },
        activeUsers: { $sum: { $cond: ["$isActive", 1, 0] } },
        adminUsers: { $sum: { $cond: [{ $eq: ["$role", "admin"] }, 1, 0] } },
        managerUsers: {
          $sum: { $cond: [{ $eq: ["$role", "manager"] }, 1, 0] },
        },
        employeeUsers: {
          $sum: { $cond: [{ $eq: ["$role", "employee"] }, 1, 0] },
        },
      },
    },
  ]);

  return (
    stats[0] || {
      totalUsers: 0,
      activeUsers: 0,
      adminUsers: 0,
      managerUsers: 0,
      employeeUsers: 0,
    }
  );
};

// Get service statistics
export const getServiceStats = async () => {
  const stats = await Service.aggregate([
    {
      $group: {
        _id: null,
        totalServices: { $sum: 1 },
        activeServices: { $sum: { $cond: ["$isActive", 1, 0] } },
      },
    },
  ]);

  return (
    stats[0] || {
      totalServices: 0,
      activeServices: 0,
    }
  );
};

// Get revenue statistics
export const getRevenueStats = async (startDate, endDate) => {
  // This is a simplified version - in a real app, you'd have pricing data
  const bookings = await Booking.find({
    status: "confirmed",
    ...(startDate &&
      endDate && {
        createdAt: {
          $gte: new Date(startDate),
          $lte: new Date(endDate),
        },
      }),
  });

  // Assuming each booking has a price field or we calculate based on some criteria
  const totalRevenue = bookings.reduce(
    (sum, booking) => sum + (booking.price || 0),
    0
  );

  return {
    totalRevenue,
    bookingsCount: bookings.length,
    averageRevenue: bookings.length > 0 ? totalRevenue / bookings.length : 0,
  };
};

// Get booking trends by date
export const getBookingTrends = async (startDate, endDate) => {
  const trends = await Booking.aggregate([
    {
      $match: {
        createdAt: {
          $gte: new Date(startDate),
          $lte: new Date(endDate),
        },
      },
    },
    {
      $group: {
        _id: {
          date: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
        },
        count: { $sum: 1 },
        confirmed: {
          $sum: { $cond: [{ $eq: ["$status", "confirmed"] }, 1, 0] },
        },
        pending: { $sum: { $cond: [{ $eq: ["$status", "pending"] }, 1, 0] } },
        cancelled: {
          $sum: { $cond: [{ $eq: ["$status", "cancelled"] }, 1, 0] },
        },
      },
    },
    {
      $sort: { "_id.date": 1 },
    },
  ]);

  return trends;
};

// Get top services by booking count
export const getTopServices = async (startDate, endDate, limit = 10) => {
  // Assuming bookings have serviceId field
  const topServices = await Booking.aggregate([
    {
      $match: {
        status: "confirmed",
        ...(startDate &&
          endDate && {
            createdAt: {
              $gte: new Date(startDate),
              $lte: new Date(endDate),
            },
          }),
      },
    },
    {
      $group: {
        _id: "$serviceId", // Assuming booking has serviceId
        bookingCount: { $sum: 1 },
      },
    },
    {
      $sort: { bookingCount: -1 },
    },
    {
      $limit: limit,
    },
    {
      $lookup: {
        from: "services", // Assuming the collection name is 'services'
        localField: "_id",
        foreignField: "_id",
        as: "service",
      },
    },
    {
      $unwind: "$service",
    },
    {
      $project: {
        _id: 0,
        serviceId: "$_id",
        serviceName: "$service.name",
        bookingCount: 1,
      },
    },
  ]);

  return topServices;
};
