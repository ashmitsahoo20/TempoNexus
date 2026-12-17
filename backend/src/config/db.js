import mongoose from "mongoose";
import { env } from "./env.js";

let listenersAttached = false;

export const connectDB = async () => {
  if (!listenersAttached) {
    mongoose.connection.on("error", (err) => {
      console.error("MongoDB connection error:", err.message);
    });

    mongoose.connection.on("disconnected", () => {
      console.warn("MongoDB disconnected.");
    });

    listenersAttached = true;
  }

  try {
    const conn = await mongoose.connect(env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (e) {
    console.error("DB Connection Error:", e.message);
    process.exit(1);
  }
};
