/** Shared by the form (maxLength) and the Pages Function (validation). */
export const CONTACT_LIMITS = {
  name: 120,
  email: 254,
  message: 5000,
  /** Raw request body, in characters. */
  body: 20_000,
} as const;

/** Hidden field that humans never fill. */
export const HONEYPOT_FIELD = "website";

export const RATE_LIMIT = {
  maxPerWindow: 5,
  windowMinutes: 60,
} as const;

export const RETENTION = {
  messagesYears: 3,
  ipDays: 30,
} as const;
