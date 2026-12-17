import { CONTACT_LIMITS, HONEYPOT_FIELD } from "./limits";

export type ContactLang = "fr" | "en";

export interface ContactInput {
  readonly name: string;
  readonly email: string;
  readonly message: string;
  readonly lang: ContactLang;
  readonly turnstileToken: string;
  readonly isBot: boolean;
}

export type ValidationError =
  | "invalid_body"
  | "missing_name"
  | "missing_email"
  | "missing_message"
  | "invalid_email"
  | "name_too_long"
  | "email_too_long"
  | "message_too_long";

export type ValidationResult =
  | { readonly ok: true; readonly value: ContactInput }
  | { readonly ok: false; readonly error: ValidationError };

// Deliberately simple: one @, no spaces, a dot in the domain.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Control characters (incl. CR/LF) — collapsed to a space in single-line fields.
// eslint-disable-next-line no-control-regex
const CONTROL_RE = /[\u0000-\u001f\u007f]+/g;

function asString(v: unknown): string | null {
  return typeof v === "string" ? v : null;
}

function singleLine(s: string): string {
  return s.replace(CONTROL_RE, " ").replace(/\s{2,}/g, " ").trim();
}

function fail(error: ValidationError): ValidationResult {
  return { ok: false, error };
}

export function validateContact(body: unknown): ValidationResult {
  if (typeof body !== "object" || body === null) return fail("invalid_body");
  const b = body as Record<string, unknown>;

  const rawName = asString(b.name);
  const rawEmail = asString(b.email);
  const rawMessage = asString(b.message);
  if (rawName === null || rawEmail === null || rawMessage === null) return fail("invalid_body");

  const name = singleLine(rawName);
  const email = singleLine(rawEmail);
  const message = rawMessage.trim();

  if (!name) return fail("missing_name");
  if (!email) return fail("missing_email");
  if (!message) return fail("missing_message");
  if (name.length > CONTACT_LIMITS.name) return fail("name_too_long");
  if (email.length > CONTACT_LIMITS.email) return fail("email_too_long");
  if (message.length > CONTACT_LIMITS.message) return fail("message_too_long");
  if (!EMAIL_RE.test(email)) return fail("invalid_email");

  return {
    ok: true,
    value: {
      name,
      email,
      message,
      lang: b.lang === "en" ? "en" : "fr",
      turnstileToken: asString(b.turnstileToken) ?? "",
      isBot: (asString(b[HONEYPOT_FIELD]) ?? "").trim() !== "",
    },
  };
}
