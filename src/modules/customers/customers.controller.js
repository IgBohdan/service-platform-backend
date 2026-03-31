import {
  createCustomer,
  deactivateCustomer,
  getCustomerById,
  getCustomers,
  updateCustomer,
} from "./customers.service.js";
import {
  createCustomerSchema,
  updateCustomerSchema,
} from "./customers.validation.js";

export const create = async (req, res, next) => {
  try {
    const { error, value } = createCustomerSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ success: false, message: error.message });
    }

    const customer = await createCustomer(value);
    res.status(201).json({ success: true, data: customer });
  } catch (err) {
    next(err);
  }
};

export const list = async (req, res, next) => {
  try {
    const customers = await getCustomers();
    res.json({ success: true, data: customers });
  } catch (err) {
    next(err);
  }
};

export const getById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const customer = await getCustomerById(id);
    if (!customer) {
      return res
        .status(404)
        .json({ success: false, message: "Customer not found" });
    }
    res.json({ success: true, data: customer });
  } catch (err) {
    next(err);
  }
};

export const update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { error, value } = updateCustomerSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ success: false, message: error.message });
    }

    const customer = await updateCustomer(id, value);
    if (!customer) {
      return res
        .status(404)
        .json({ success: false, message: "Customer not found" });
    }
    res.json({ success: true, data: customer });
  } catch (err) {
    next(err);
  }
};

export const deactivate = async (req, res, next) => {
  try {
    const { id } = req.params;
    const customer = await deactivateCustomer(id);
    if (!customer) {
      return res
        .status(404)
        .json({ success: false, message: "Customer not found" });
    }
    res.json({ success: true, data: customer });
  } catch (err) {
    next(err);
  }
};

export const remove = async (req, res, next) => {
  try {
    const { id } = req.params;
    const customer = await deleteCustomer(id);
    if (!customer) {
      return res
        .status(404)
        .json({ success: false, message: "Customer not found" });
    }
    res.json({ success: true, data: customer });
  } catch (err) {
    next(err);
  }
};
