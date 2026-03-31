import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../users/user.model.js";

const SALT_ROUNDS = 10;

export const registerUser = async ({ email, password }) => {
  console.log("Registering user with email:", email); // Логування реєстрації
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    console.log("User already exists with email:", email); // Логування, якщо користувач вже існує
    throw new Error("User already exists");
  }

  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
  console.log("Password hashed successfully"); // Логування успішного хешування

  const user = await User.create({
    email,
    password: hashedPassword,
  });
  console.log("User created successfully:", user._id); // Логування створення користувача

  return generateToken(user);
};

export const loginUser = async ({ email, password }) => {
  console.log("Finding user with email:", email); // Логування пошуку користувача
  try {
    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      console.log("User not found with email:", email); // Логування, якщо користувача не знайдено
      throw new Error("Invalid credentials");
    }

    // Перевірка, чи користувач активний
    if (!user.isActive) {
      console.log("User is not active:", email);
      throw new Error("User account is deactivated");
    }

    console.log("User found, checking password"); // Логування перевірки пароля
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      console.log("Password does not match"); // Логування, якщо пароль не підходить
      throw new Error("Invalid credentials");
    }

    console.log("Password matches, generating token"); // Логування генерації токену
    return generateToken(user);
  } catch (error) {
    console.error("Error during login:", error); // Логування будь-яких помилок
    throw error;
  }
};

const generateToken = (user) => {
  console.log("Generating token for user:", { id: user._id, role: user.role }); // Логування генерації токену
  const payload = {
    id: user._id,
    email: user.email,
    role: user.role,
  };

  console.log("JWT Secret available:", !!process.env.JWT_SECRET); // Перевірка наявності секрету

  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  console.log("Generated token:", token ? "Success" : "Failed"); // Логування результату генерації
  return token;
};
