import { config } from "@/lib/config";

type LogLevel = "debug" | "info" | "warn" | "error";

interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: string;
  environment: string;
  commit: string;
  [key: string]: unknown;
}

function createEntry(
  level: LogLevel,
  message: string,
  meta?: Record<string, unknown>,
): LogEntry {
  return {
    level,
    message,
    timestamp: new Date().toISOString(),
    environment: config.environment,
    commit: config.commitSha,
    ...meta,
  };
}

/** Structured logger that outputs JSON in production and readable text in development. */
export const logger = {
  debug(message: string, meta?: Record<string, unknown>) {
    if (config.environment === "production") return;
    const entry = createEntry("debug", message, meta);
    console.debug(JSON.stringify(entry));
  },

  info(message: string, meta?: Record<string, unknown>) {
    const entry = createEntry("info", message, meta);
    if (config.environment === "development") {
      console.info(`[info] ${message}`, meta ?? "");
    } else {
      console.info(JSON.stringify(entry));
    }
  },

  warn(message: string, meta?: Record<string, unknown>) {
    const entry = createEntry("warn", message, meta);
    if (config.environment === "development") {
      console.warn(`[warn] ${message}`, meta ?? "");
    } else {
      console.warn(JSON.stringify(entry));
    }
  },

  error(message: string, meta?: Record<string, unknown>) {
    const entry = createEntry("error", message, meta);
    if (config.environment === "development") {
      console.error(`[error] ${message}`, meta ?? "");
    } else {
      console.error(JSON.stringify(entry));
    }
  },
};
