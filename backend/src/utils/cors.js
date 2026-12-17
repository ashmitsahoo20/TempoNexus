import { env } from "../config/env.js";
import { ApiError } from "./apiError.js";

const normalizeOrigin = (origin) => origin.replace(/\/+$/, "");

const extensionIds = (env.EXTENSION_IDS || "")
  .split(",")
  .map((id) => id.trim().toLowerCase())
  .filter(Boolean);

const EXTENSION_ORIGINS = extensionIds.map(
  (id) => `chrome-extension://${id}`,
);

const clientOrigins = env.CLIENT_URL
  ? env.CLIENT_URL.split(",")
      .map((origin) => origin.trim())
      .filter(Boolean)
      .map(normalizeOrigin)
  : [];

const allowedOrigins = Array.from(
  new Set([...EXTENSION_ORIGINS, ...clientOrigins]),
);

export const corsOptions = {
  origin(origin, callback) {
    // Allow non-browser / server-to-server / health-check requests with no Origin header
    if (!origin) return callback(null, true);

    const normalized = normalizeOrigin(origin);
    const allowed = allowedOrigins.some((item) => {
      if (item instanceof RegExp) {
        return item.test(normalized);
      }
      return item === normalized;
    });

    if (allowed) {
      return callback(null, true);
    }

    return callback(new ApiError(403, `CORS blocked for origin: ${origin}`));
  },

  credentials: true,
};
