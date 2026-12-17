/// <reference types="@cloudflare/workers-types" />
import { brevoNotifier } from "../../src/server/contact/brevo";
import { d1Store } from "../../src/server/contact/d1-store";
import { handleContact, type Logger } from "../../src/server/contact/handler";
import { turnstileVerifier } from "../../src/server/contact/turnstile";

interface Env {
  DB: D1Database;
  /** Secret (wrangler pages secret put BREVO_API_KEY). Optional: without it, messages are only stored. */
  BREVO_API_KEY?: string;
  /** Secret (wrangler pages secret put TURNSTILE_SECRET_KEY). Optional: without it, no challenge is checked. */
  TURNSTILE_SECRET_KEY?: string;
  /** Verified Brevo sender. */
  CONTACT_FROM?: string;
}

const DEFAULT_SENDER = "site@stemaa.com";

const log: Logger = {
  warn: (event, details) => console.warn(JSON.stringify({ level: "warn", event, ...details })),
  error: (event, details) => console.error(JSON.stringify({ level: "error", event, ...details })),
};

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const { request, env } = context;
  return handleContact(request, {
    store: d1Store(env.DB),
    notify: env.BREVO_API_KEY ? brevoNotifier(env.BREVO_API_KEY, env.CONTACT_FROM ?? DEFAULT_SENDER) : undefined,
    verifyHuman: env.TURNSTILE_SECRET_KEY
      ? turnstileVerifier(env.TURNSTILE_SECRET_KEY, (d) => log.warn("contact.turnstile_rejected", d))
      : undefined,
    log,
    now: () => new Date(),
    waitUntil: (p) => context.waitUntil(p),
  });
};
