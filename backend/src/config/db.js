import mongoose from "mongoose";
import { env } from "./env.js";

let listenersAttached = false;

const getMongoFailureCategory = (error) => {
  const message = String(error?.message || "").toLowerCase();
  const code = error?.code;

  if (code === 18 || code === 11 || /bad auth|authentication failed|authenticat/.test(message)) {
    return "authentication failure (check the Atlas user, password, and authSource=admin)";
  }

  if (code === "ENOTFOUND" || /querySrv|enotfound|srv record|dns/.test(message)) {
    return "DNS/SRV resolution failure (check the Atlas cluster hostname)";
  }

  if (code === "ECONNREFUSED" || /network is unreachable|connection refused/.test(message)) {
    return "network access failure (check Atlas Network Access and Render egress)";
  }

  if (/timed out|server selection timeout|socket timeout/.test(message)) {
    return "connection timeout (check Atlas availability and network access)";
  }

  if (/invalid.*(uri|string)|must be a string/.test(message)) {
    return "invalid MongoDB URI";
  }

  return "unknown MongoDB connection failure";
};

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
      // Atlas SCRAM users are stored in the admin authentication database.
      // Keep application data in temponexus regardless of the URI's path.
      dbName: "temponexus",
      authSource: "admin",
      serverSelectionTimeoutMS: 10000,
    });
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (e) {
    console.error(`DB Connection Error [${getMongoFailureCategory(e)}].`);
    process.exit(1);
  }
};
