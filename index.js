
import dotenv from "dotenv";
dotenv.config();

import cors from "cors";
import express from "express";
import cookieParser from "cookie-parser";

import { connectToMongo } from "./db.js";

import authRouter from "./src/routes/auth.routes.js";
import NoteRouter from "./src/routes/notes.routes.js";
import taskRouter from "./src/routes/task.routes.js";

import errorMiddleware from "./src/middleware/error.middleware.js";

const app = express();

app.set("trust proxy", 1);

const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: [
      "https://work-space-pro-frontend.vercel.app",
      "http://localhost:3000",
      "http://localhost:5173"
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);

app.use(cookieParser());
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).send("API IS WORKING....");
});

// Routes
app.use("/api/notes", NoteRouter);
app.use("/api/auth", authRouter);
app.use("/api/task", taskRouter);

// Error middleware must be last
app.use(errorMiddleware);

const startServer = async () => {
  try {
    await connectToMongo();

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Workspace Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
