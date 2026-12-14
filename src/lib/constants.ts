export const APP_NAME = "WorkBot" as const;

export const ROUTES = {
  HOME: "/",
  SETTINGS: "/settings",
  API_HEALTH: "/api/health",
} as const;

export const LIMITS = {
  MAX_INPUT_LENGTH: 4000,
  REQUEST_TIMEOUT_MS: 30_000,
} as const;
