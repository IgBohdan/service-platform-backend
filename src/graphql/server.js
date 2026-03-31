import { ApolloServer } from "@apollo/server";
import { ApolloServerPluginDrainHttpServer } from "@apollo/server/plugin/drainHttpServer";
import { makeExecutableSchema } from "@graphql-tools/schema";
import cors from "cors";
import express from "express";
import { useServer } from "graphql-ws/lib/use/ws";
import http from "http";
import jwt from "jsonwebtoken";
import { WebSocketServer } from "ws";
import User from "../modules/users/user.model.js";
import { createContext } from "./context.js";
import { resolvers } from "./resolvers.js";
import { typeDefs } from "./schema.js";

// Create an Express app and HTTP server
const app = express();

// Add CORS middleware to the GraphQL server's Express app
const corsOptions = {
  origin: "*",
  optionsSuccessStatus: 200,
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "Accept"],
};
app.use(cors(corsOptions));

const httpServer = http.createServer(app);

// Create the executable schema
const schema = makeExecutableSchema({
  typeDefs,
  resolvers,
});

// Create the Apollo server
const apolloServer = new ApolloServer({
  schema,
  plugins: [
    ApolloServerPluginDrainHttpServer({ httpServer }),
    {
      async serverWillStart() {
        return {
          async drainServer() {
            await serverCleanup.dispose();
          },
        };
      },
    },
  ],
  context: createContext,
});

export { apolloServer, app, httpServer };

// Set up WebSocket server for subscriptions with authentication
const wsServer = new WebSocketServer({
  server: httpServer,
  path: "/graphql",
});
// Handle WebSocket connection authentication
const serverCleanup = useServer(
  {
    schema,
    context: async (connectionParams) => {
      let user = null;
      try {
        // Extract and verify token from connection parameters
        const authHeader =
          connectionParams.authorization || connectionParams.Authorization;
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

      return { user };
    },
  },
  wsServer
);
