import {
  createSchedule,
  deleteSchedule,
  getScheduleById,
  getSchedules,
  getSchedulesByDateRange,
  updateScheduleStatus,
} from "./schedule.service.js";
import {
  createScheduleSchema,
  updateScheduleSchema,
} from "./schedule.validation.js";

export const create = async (req, res, next) => {
  try {
    const { error, value } = createScheduleSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ success: false, message: error.message });
    }

    const userId = req.user.id || req.user._id;
    const schedule = await createSchedule({ ...value, userId });
    res.status(201).json({ success: true, data: schedule });
  } catch (err) {
    next(err);
  }
};

export const list = async (req, res, next) => {
  try {
    const userId = req.user.id || req.user._id;
    const schedules = await getSchedules(userId);
    res.json({ success: true, data: schedules });
  } catch (err) {
    next(err);
  }
};

export const getById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id || req.user._id;
    const schedule = await getScheduleById(id, userId);

    if (!schedule) {
      return res
        .status(404)
        .json({ success: false, message: "Schedule not found" });
    }

    res.json({ success: true, data: schedule });
  } catch (err) {
    next(err);
  }
};

export const update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { error, value } = updateScheduleSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ success: false, message: error.message });
    }

    const userId = req.user.id || req.user._id;
    const schedule = await updateSchedule(id, userId, value);

    if (!schedule) {
      return res
        .status(404)
        .json({ success: false, message: "Schedule not found" });
    }

    res.json({ success: true, data: schedule });
  } catch (err) {
    next(err);
  }
};

export const deleteScheduleById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id || req.user._id;
    const deleted = await deleteSchedule(id, userId);

    if (!deleted) {
      return res
        .status(404)
        .json({ success: false, message: "Schedule not found" });
    }

    res.json({ success: true, message: "Schedule deleted" });
  } catch (err) {
    next(err);
  }
};

export const deactivate = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id || req.user._id;
    const schedule = await updateScheduleStatus(id, userId, "cancelled");

    if (!schedule) {
      return res
        .status(404)
        .json({ success: false, message: "Schedule not found" });
    }

    res.json({ success: true, data: schedule });
  } catch (err) {
    next(err);
  }
};

export const getByDateRange = async (req, res, next) => {
  try {
    const userId = req.user.id || req.user._id;
    const { startDate, endDate } = req.query;

    if (!startDate || !endDate) {
      return res.status(400).json({
        success: false,
        message: "startDate and endDate are required",
      });
    }

    const schedules = await getSchedulesByDateRange(
      userId,
      new Date(startDate),
      new Date(endDate)
    );
    res.json({ success: true, data: schedules });
  } catch (err) {
    next(err);
  }
};

export const updateStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id || req.user._id;
    const { status } = req.body;

    if (!status) {
      return res
        .status(400)
        .json({ success: false, message: "Status is required" });
    }

    const schedule = await updateScheduleStatus(id, userId, status);

    if (!schedule) {
      return res
        .status(404)
        .json({ success: false, message: "Schedule not found" });
    }

    res.json({ success: true, data: schedule });
  } catch (err) {
    next(err);
  }
};
