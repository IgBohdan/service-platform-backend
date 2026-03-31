import bcrypt from "bcrypt";
import User from "./user.model.js";

export const createUser = async ({ email, password, role }) => {
  const exists = await User.findOne({ email });
  if (exists) {
    throw new Error("User already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  return User.create({
    email,
    password: hashedPassword,
    role,
  });
};

export const getUsers = async () => {
  return User.find();
};

export const getUserById = async (id) => {
  return User.findById(id);
};

export const deactivateUser = async (id) => {
  return User.findByIdAndUpdate(id, { isActive: false }, { new: true });
};

export const updateUser = async (id, data) => {
  // Якщо оновлюється пароль, потрібно його хешувати
  if (data.password) {
    data.password = await bcrypt.hash(data.password, 10);
  }

  return User.findByIdAndUpdate(id, data, { new: true });
};

export const deleteUser = async (id) => {
  // In a real application, you might want to use soft delete or hard delete based on requirements
  // Here we'll use soft delete by setting isActive to false
  return User.findByIdAndUpdate(id, { isActive: false }, { new: true });
};
