import mongoose from "mongoose";

export const home = (req, res) => {
  res.status(200).json({
    success: true,
    message: "TempoNexus API Running",
  });
};

export const health = (req, res) => {
  const isDbConnected = mongoose.connection.readyState === 1;
  const statusCode = isDbConnected ? 200 : 503;

  res.status(statusCode).json({
    success: isDbConnected,
    status: isDbConnected ? "OK" : "DEGRADED",
    database: isDbConnected ? "connected" : "disconnected",
  });
};
