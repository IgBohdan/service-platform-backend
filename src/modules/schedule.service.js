import Schedule from "./schedule.model.js";

export const createSchedule = async ({
  userId,
  title,
  description,
  startAt,
  endAt,
  location,
  attendees,
  recurring,
  recurrenceRule,
}) => {
  return Schedule.create({
    userId,
    title,
    description,
    startAt,
    endAt,
    location,
    attendees,
    recurring,
    recurrenceRule,
  });
};

export const getSchedules = async (userId) => {
  return Schedule.find({ userId })
    .populate("attendees", "email")
    .sort({ startAt: 1 });
};

export const getScheduleById = async (scheduleId, userId) => {
  return Schedule.findOne({ _id: scheduleId, userId }).populate(
    "attendees",
    "email"
  );
};

export const updateSchedule = async (scheduleId, userId, updateData) => {
  return Schedule.findOneAndUpdate({ _id: scheduleId, userId }, updateData, {
    new: true,
  }).populate("attendees", "email");
};

export const deleteSchedule = async (scheduleId, userId) => {
  return Schedule.findOneAndDelete({ _id: scheduleId, userId });
};

export const getSchedulesByDateRange = async (userId, startDate, endDate) => {
  return Schedule.find({
    userId,
    startAt: { $gte: startDate, $lte: endDate },
  })
    .populate("attendees", "email")
    .sort({ startAt: 1 });
};

export const updateScheduleStatus = async (scheduleId, userId, status) => {
  return Schedule.findOneAndUpdate(
    { _id: scheduleId, userId },
    { status },
    { new: true }
  );
};
