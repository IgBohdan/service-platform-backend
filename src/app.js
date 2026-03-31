import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { errorMiddleware } from "./middlewares/error.middleware.js";
import routes from "./routes.js";

const app = express();
const corsOptions = {
  origin: "*",
  optionsSuccessStatus: 200,
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "Accept"],
};
app.use(cors(corsOptions));
app.use(helmet());
app.use(express.json());
app.use(morgan("dev"));

app.use("/api", routes);
app.use(errorMiddleware);

export default app;
