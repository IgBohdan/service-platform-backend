import Service from "./service.model.js";

export const createService = async (data) => {
  return Service.create(data);
};

export const getServices = async (onlyActive = true) => {
  const filter = onlyActive ? { isActive: true } : {};
  return Service.find(filter).populate("assignedStaff", "email role");
};

export const getServiceById = async (id) => {
  return Service.findById(id).populate("assignedStaff");
};

export const updateService = async (id, data) => {
  return Service.findByIdAndUpdate(id, data, { new: true });
};

export const deactivateService = async (id) => {
  return Service.findByIdAndUpdate(id, { isActive: false }, { new: true });
};

export const deleteService = async (id) => {
  // In a real application, you might want to use soft delete or hard delete based on requirements
  // Here we'll use hard delete to completely remove the service
  return Service.findByIdAndDelete(id);
};
