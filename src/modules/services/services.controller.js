import {
  createService,
  deactivateService,
  getServiceById,
  getServices,
  updateService,
} from "./services.service.js";
import {
  createServiceSchema,
  updateServiceSchema,
} from "./services.validation.js";

export const create = async (req, res, next) => {
  try {
    const { error, value } = createServiceSchema.validate(req.body);
    if (error) {
      console.log(5678)
      return res.status(400).json({ success: false, message: error.message });
    }

    const service = await createService(value);
    res.status(201).json({ success: true, data: service });
  } catch (err) {
    next(err);
  }
};

export const list = async (req, res, next) => {
  try {
    const onlyActive = req.query.active !== "false";
    const services = await getServices(onlyActive);
    res.json({ success: true, data: services });
  } catch (err) {
    next(err);
  }
};

export const getById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const service = await getServiceById(id);
    if (!service) {
      return res
        .status(404)
        .json({ success: false, message: "Service not found" });
    }
    res.json({ success: true, data: service });
  } catch (err) {
    next(err);
  }
};

export const update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { error, value } = updateServiceSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ success: false, message: error.message });
    }

    const service = await updateService(id, value);
    if (!service) {
      return res
        .status(404)
        .json({ success: false, message: "Service not found" });
    }
    res.json({ success: true, data: service });
  } catch (err) {
    next(err);
  }
};

export const deactivate = async (req, res, next) => {
  try {
    const { id } = req.params;
    const service = await deactivateService(id);
    if (!service) {
      return res
        .status(404)
        .json({ success: false, message: "Service not found" });
    }
    res.json({ success: true, data: service });
  } catch (err) {
    next(err);
  }
};

export const remove = async (req, res, next) => {
  try {
    const { id } = req.params;

    const service = await deleteService(id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    res.json({
      success: true,
      message: "Service removed successfully",
    });
  } catch (err) {
    next(err);
  }
};
