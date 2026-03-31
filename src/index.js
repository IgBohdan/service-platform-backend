import { expressMiddleware } from "@apollo/server/express4";
import dotenv from "dotenv";
import express from "express";

import { connectDB } from "./config/database.js";
import { createContext } from "./graphql/context.js";
import { apolloServer, app, httpServer } from "./graphql/server.js";
import { authMiddleware } from "./middlewares/auth.middleware.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";
import { protectedRouter, publicRouter } from "./routes.js";

dotenv.config();

app.use(express.json());

// REST
app.use("/api", publicRouter);
app.use("/api", authMiddleware, protectedRouter);

// GraphQL
await apolloServer.start();

app.use(
  "/graphql",
  express.json(),
  expressMiddleware(apolloServer, {
    context: createContext,
  })
);

// Errors
app.use(errorMiddleware);

const PORT = process.env.PORT || 4000;

connectDB().then(() => {
  httpServer.listen(PORT, () => {
    console.log(`REST: http://localhost:${PORT}/api`);
    console.log(`GraphQL: http://localhost:${PORT}/graphql`);
    console.log(`WS: ws://localhost:${PORT}/graphql`);
  });
});
