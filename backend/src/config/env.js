import { z } from "zod";
import dotenv from "dotenv";

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),

  PORT: z.coerce.number().int().min(1).max(65535).default(3001),

  MONGO_URI: z.string().min(1, "MONGO_URI is required"),

  CLIENT_URL: z
    .string()
    .default("http://localhost:5173")
    .refine(
      (val) =>
        val
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
          .every((item) => z.string().url().safeParse(item).success),
      "CLIENT_URL must be a valid URL or comma-separated list of valid URLs",
    ),

  EXTENSION_IDS: z.string().default(""),

  ACCESS_TOKEN_SECRET: z.string().min(32, "ACCESS_TOKEN_SECRET must be at least 32 characters"),

  REFRESH_TOKEN_SECRET: z.string().min(32, "REFRESH_TOKEN_SECRET must be at least 32 characters"),

  ACCESS_TOKEN_EXPIRY: z.string().min(1).default("12h"),

  REFRESH_TOKEN_EXPIRY: z.string().min(1).default("30d"),

  RESEND_API_KEY: z
    .string()
    .trim()
    .optional()
    .refine(
      (value) => !value || value.startsWith("re_"),
      "RESEND_API_KEY must start with 're_'",
    ),

  EMAIL_FROM: z.string().trim().optional(),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  const invalidKeys = parsedEnv.error.issues
    .map((issue) => `${issue.path.join(".") || "env"}: ${issue.message}`)
    .join("; ");
  console.error(`Invalid environment configuration: ${invalidKeys}`);
  process.exit(1);
}

export const env = parsedEnv.data;

if (env.NODE_ENV === "production") {
  const productionConfig = [
    ["MONGO_URI", env.MONGO_URI],
    ["ACCESS_TOKEN_SECRET", env.ACCESS_TOKEN_SECRET],
    ["REFRESH_TOKEN_SECRET", env.REFRESH_TOKEN_SECRET],
    ["RESEND_API_KEY", env.RESEND_API_KEY],
    ["EMAIL_FROM", env.EMAIL_FROM],
  ];
  const placeholderPattern = /<[^>]+>|replace[-_ ]|your[-_ ]verified/i;
  const invalidProductionConfig = productionConfig
    .filter(([, value]) => !value || placeholderPattern.test(value))
    .map(([key]) => key);

  if (invalidProductionConfig.length > 0) {
    console.error(
      `Invalid production environment configuration: ${invalidProductionConfig.join(", ")} must be configured with real values`,
    );
    process.exit(1);
  }
}
