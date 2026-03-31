import { pubsub } from "../../graphql/context.js";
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
  const schedule = await Schedule.create({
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

  // Publish subscription event for schedule creation
  await pubsub.publish("SCHEDULE_CREATED", { scheduleCreated: schedule });

  return schedule;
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
  const schedule = await Schedule.findOneAndUpdate(
    { _id: scheduleId, userId },
    updateData,
    {
      new: true,
    }
  ).populate("attendees", "email");

  if (schedule) {
    // Publish subscription event for schedule update
    await pubsub.publish("SCHEDULE_UPDATED", { scheduleUpdated: schedule });
  }

  return schedule;
};

export const deleteSchedule = async (scheduleId, userId) => {
  const schedule = await Schedule.findOneAndDelete({ _id: scheduleId, userId });

  if (schedule) {
    // Publish subscription event for schedule deletion
    await pubsub.publish("SCHEDULE_DELETED", { scheduleDeleted: scheduleId });
  }

  return schedule;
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
  const schedule = await Schedule.findOneAndUpdate(
    { _id: scheduleId, userId },
    { status },
    { new: true }
  );

  if (schedule) {
    // Publish subscription event for schedule update
    await pubsub.publish("SCHEDULE_UPDATED", { scheduleUpdated: schedule });
  }

  return schedule;
};
