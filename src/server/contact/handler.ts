import { CONTACT_LIMITS, RATE_LIMIT } from "./limits";
import { validateContact, type ContactLang } from "./validation";

/** A stored contact message. D1 is the source of truth; the email is a notification. */
export interface ContactMessage {
  readonly name: string;
  readonly email: string;
  readonly message: string;
  readonly lang: ContactLang;
  readonly ip: string | null;
  readonly receivedAt: Date;
}

export interface ContactStore {
  insert(message: ContactMessage): Promise<void>;
  countRecentByIp(ip: string, windowMinutes: number): Promise<number>;
  /** Applies the retention policy (old messages, old IP addresses). */
  purgeExpired(): Promise<void>;
}

export interface Logger {
  warn(event: string, details: Record<string, unknown>): void;
  error(event: string, details: Record<string, unknown>): void;
}

export interface ContactDeps {
  store: ContactStore;
  /** Absent when BREVO_API_KEY is not configured. */
  notify?: (message: ContactMessage) => Promise<void>;
  /** Absent when TURNSTILE_SECRET_KEY is not configured. */
  verifyHuman?: (token: string, ip: string | null) => Promise<boolean>;
  log: Logger;
  now: () => Date;
  waitUntil: (promise: Promise<unknown>) => void;
}

type ErrorCode = string;

function json(status: number, body: { success: boolean; error?: ErrorCode }): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

const ok = (): Response => json(200, { success: true });
const err = (status: number, error: ErrorCode): Response => json(status, { success: false, error });

export function errorMessage(e: unknown): string {
  return e instanceof Error ? e.message : String(e);
}

async function readJson(request: Request): Promise<{ body: unknown } | { status: number; error: ErrorCode }> {
  const contentType = request.headers.get("Content-Type") ?? "";
  if (!contentType.toLowerCase().startsWith("application/json")) return { status: 415, error: "unsupported_media_type" };
  const declared = Number(request.headers.get("Content-Length") ?? "0");
  if (declared > CONTACT_LIMITS.body * 4) return { status: 413, error: "body_too_large" };
  const raw = await request.text();
  if (raw.length > CONTACT_LIMITS.body) return { status: 413, error: "body_too_large" };
  try {
    return { body: JSON.parse(raw) as unknown };
  } catch {
    return { status: 400, error: "invalid_json" };
  }
}

function runInBackground(deps: ContactDeps, message: ContactMessage): void {
  const { notify, log, store } = deps;
  if (notify) {
    deps.waitUntil(
      notify(message).catch((e: unknown) => log.error("contact.notify_failed", { error: errorMessage(e) })),
    );
  } else {
    log.warn("contact.notify_disabled", { reason: "BREVO_API_KEY not set" });
  }
  deps.waitUntil(
    store.purgeExpired().catch((e: unknown) => log.error("contact.purge_failed", { error: errorMessage(e) })),
  );
}

export async function handleContact(request: Request, deps: ContactDeps): Promise<Response> {
  const parsed = await readJson(request);
  if ("error" in parsed) return err(parsed.status, parsed.error);

  const result = validateContact(parsed.body);
  if (!result.ok) return err(400, result.error);
  const input = result.value;

  // Bots get a success response and nothing is stored.
  if (input.isBot) return ok();

  const ip = request.headers.get("CF-Connecting-IP");

  if (!deps.verifyHuman) {
    deps.log.warn("contact.turnstile_disabled", { reason: "TURNSTILE_SECRET_KEY not set" });
  } else if (!(await deps.verifyHuman(input.turnstileToken, ip))) {
    return err(403, "challenge_failed");
  }

  if (ip && (await deps.store.countRecentByIp(ip, RATE_LIMIT.windowMinutes)) >= RATE_LIMIT.maxPerWindow) {
    return err(429, "rate_limited");
  }

  const message: ContactMessage = {
    name: input.name,
    email: input.email,
    message: input.message,
    lang: input.lang,
    ip,
    receivedAt: deps.now(),
  };

  try {
    await deps.store.insert(message);
  } catch (e: unknown) {
    deps.log.error("contact.store_failed", { error: errorMessage(e) });
    return err(500, "server_error");
  }

  // The message is stored: from here on, never report a failure to the visitor.
  try {
    runInBackground(deps, message);
  } catch (e: unknown) {
    deps.log.error("contact.background_failed", { error: errorMessage(e) });
  }
  return ok();
}
