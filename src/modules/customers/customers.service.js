import Customer from "./customer.model.js";

export const createCustomer = async (data) => {
  const existingCustomer = await Customer.findOne({ email: data.email });
  if (existingCustomer) {
    throw new Error("Customer with this email already exists");
  }

  return Customer.create(data);
};

export const getCustomers = async (onlyActive = true) => {
  const filter = onlyActive ? { isActive: true } : {};
  return Customer.find(filter).sort({ createdAt: -1 });
};

export const getCustomerById = async (id) => {
  return Customer.findById(id);
};

export const updateCustomer = async (id, data) => {
  // Check if email is being updated and if it's already taken by another customer
  if (data.email) {
    const existingCustomer = await Customer.findOne({
      email: data.email,
      _id: { $ne: id },
    });
    if (existingCustomer) {
      throw new Error("Customer with this email already exists");
    }
  }

  return Customer.findByIdAndUpdate(id, data, { new: true });
};

export const deactivateCustomer = async (id) => {
  return Customer.findByIdAndUpdate(id, { isActive: false }, { new: true });
};

export const deleteCustomer = async (id) => {
  // In a real application, you might want to use soft delete or hard delete based on requirements
  // Here we'll use soft delete by setting isActive to false
  return Customer.findByIdAndUpdate(id, { isActive: false }, { new: true });
};
