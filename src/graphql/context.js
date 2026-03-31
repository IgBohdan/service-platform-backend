import { PubSub } from "graphql-subscriptions";
import jwt from "jsonwebtoken";
import User from "../modules/users/user.model.js";

export const pubsub = new PubSub();

export const createContext = async ({ req, connection }) => {
  // For WebSocket connections (subscriptions), authentication context is passed through connection parameters
  if (connection) {
    return {
      user: connection.context.user || null,
      pubsub,
    };
  }

  // For regular HTTP requests, extract and verify the token
  let user = null;
  try {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      const token = authHeader.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      const dbUser = await User.findById(decoded.id);
      if (dbUser && dbUser.isActive) {
        user = {
          id: dbUser._id,
          email: dbUser.email,
          role: dbUser.role,
        };
      }
    }
  } catch (err) {
    // If token is invalid, user remains null
  }

  return {
    user,
    pubsub,
  };
};
