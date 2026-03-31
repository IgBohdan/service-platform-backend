import {
  getBookingStats,
  getBookingTrends,
  getRevenueStats,
  getServiceStats,
  getTopServices,
  getUserStats,
} from "./analytics.service.js";

export const getDashboardStats = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    const [bookingStats, userStats, serviceStats, revenueStats] =
      await Promise.all([
        getBookingStats(null, startDate, endDate),
        getUserStats(),
        getServiceStats(),
        getRevenueStats(startDate, endDate),
      ]);

    res.json({
      bookingStats,
      userStats,
      serviceStats,
      revenueStats,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getBookingAnalytics = async (req, res) => {
  try {
    const { userId, startDate, endDate } = req.query;

    const stats = await getBookingStats(userId, startDate, endDate);
    res.json(stats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getUserAnalytics = async (req, res) => {
  try {
    const stats = await getUserStats();
    res.json(stats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getServiceAnalytics = async (req, res) => {
  try {
    const stats = await getServiceStats();
    res.json(stats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getRevenueAnalytics = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    const stats = await getRevenueStats(startDate, endDate);
    res.json(stats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getTrends = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    if (!startDate || !endDate) {
      return res
        .status(400)
        .json({ message: "startDate and endDate are required" });
    }

    const trends = await getBookingTrends(
      new Date(startDate),
      new Date(endDate)
    );
    res.json(trends);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getTopServicesAnalytics = async (req, res) => {
  try {
    const { startDate, endDate, limit } = req.query;

    const topServices = await getTopServices(
      startDate,
      endDate,
      parseInt(limit) || 10
    );
    res.json(topServices);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
