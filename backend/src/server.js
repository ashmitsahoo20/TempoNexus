
import mongoose from "mongoose";
import { env } from "./config/env.js";
import app from "./app.js";
import { connectDB } from "./config/db.js";

await connectDB();

const PORT = env.PORT || 3001;
const server = app.listen(PORT, () => {
  console.log(`TempoNexus backend listening on port ${PORT} (${env.NODE_ENV})`);
});

const shutdown = async (signal) => {
  console.log(`${signal} received. Shutting down gracefully...`);
  server.close(async () => {
    try {
      await mongoose.connection.close();
      process.exit(0);
    } catch (err) {
      console.error("Error closing MongoDB connection:", err.message);
      process.exit(1);
    }
  });
};

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
process.on("unhandledRejection", (reason) => {
  console.error("Unhandled Promise Rejection:", reason);
});
