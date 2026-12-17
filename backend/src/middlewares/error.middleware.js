import { env } from "../config/env.js";
import { ApiError } from "../utils/apiError.js";

export const errorHandler = (error, req, res, next) => {
  let statusCode = error.statusCode || 500;
  let message = error.message || "Internal server error";

  // Handle MongoDB E11000 duplicate key error
  if (error.code === 11000) {
    statusCode = 409;
    const field = Object.keys(error.keyValue || {})[0];
    if (field === "username") {
      message = "Username already exists.";
    } else if (field === "email") {
      message = "Email already exists.";
    } else {
      message = `${field || "Field"} already exists.`;
    }
  } else if (error.name === "CastError") {
    statusCode = 400;
    message = `Invalid ${error.path || "identifier"}.`;
  } else if (error.name === "ValidationError") {
    statusCode = 400;
    message = "Validation failed.";
  } else if (
    error.name === "JsonWebTokenError" ||
    error.name === "TokenExpiredError"
  ) {
    statusCode = 401;
    message = "Unauthorized Access";
  }

  if (statusCode >= 500) {
    console.error("Server error:", error);
    if (env.NODE_ENV === "production" && !(error instanceof ApiError)) {
      message = "Internal server error";
    }
  }

  return res.status(statusCode).json({
    success: false,
    message,
  });
};
