import { describe, expect, it, vi } from "vitest";
import { handleContact, type ContactDeps, type ContactMessage, type ContactStore } from "./handler";
import { validateContact } from "./validation";
import { buildNotification } from "./brevo";

const NOW = new Date("2026-12-17T10:00:00Z");
const IP = "203.0.113.7";

const VALID = {
  name: "Ada Lovelace",
  email: "ada@example.org",
  message: "Une question sur un banc de mesure.",
  website: "",
  turnstileToken: "tok",
  lang: "fr",
};

function memoryStore(recentCount = 0): ContactStore & { saved: ContactMessage[] } {
  const saved: ContactMessage[] = [];
  return {
    saved,
    insert: vi.fn(async (m: ContactMessage) => {
      saved.push(m);
    }),
    countRecentByIp: vi.fn(async () => recentCount),
    purgeExpired: vi.fn(async () => undefined),
  };
}

function deps(overrides: Partial<ContactDeps> = {}): ContactDeps & { pending: Promise<unknown>[] } {
  const pending: Promise<unknown>[] = [];
  return {
    store: memoryStore(),
    notify: vi.fn(async () => undefined),
    verifyHuman: vi.fn(async () => true),
    log: { warn: vi.fn(), error: vi.fn() },
    now: () => NOW,
    waitUntil: (p) => pending.push(p),
    pending,
    ...overrides,
  };
}

function post(body: unknown, raw?: string): Request {
  return new Request("https://stemaa.com/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json", "CF-Connecting-IP": IP },
    body: raw ?? JSON.stringify(body),
  });
}

describe("validateContact", () => {
  it("accepts a valid message and trims fields", () => {
    const r = validateContact({ ...VALID, name: "  Ada  ", message: "  hello  " });
    expect(r).toEqual({ ok: true, value: expect.objectContaining({ name: "Ada", message: "hello", lang: "fr" }) });
  });

  it("rejects missing fields", () => {
    expect(validateContact({ ...VALID, name: "" }).ok).toBe(false);
    expect(validateContact({ ...VALID, message: "   " }).ok).toBe(false);
    expect(validateContact(null).ok).toBe(false);
    expect(validateContact({ ...VALID, email: 42 }).ok).toBe(false);
  });

  it("rejects malformed emails", () => {
    expect(validateContact({ ...VALID, email: "not-an-email" }).ok).toBe(false);
    expect(validateContact({ ...VALID, email: "a@b" }).ok).toBe(false);
  });

  it("rejects over-long fields", () => {
    expect(validateContact({ ...VALID, name: "x".repeat(121) }).ok).toBe(false);
    expect(validateContact({ ...VALID, message: "x".repeat(5001) }).ok).toBe(false);
  });

  it("strips line breaks from the name so it cannot inject email headers", () => {
    const r = validateContact({ ...VALID, name: "Eve\r\nBcc: x@y.z" });
    expect(r.ok && r.value.name).toBe("Eve Bcc: x@y.z");
  });

  it("defaults the language to French", () => {
    const r = validateContact({ ...VALID, lang: "de" });
    expect(r.ok && r.value.lang).toBe("fr");
  });

  it("flags a filled honeypot", () => {
    const r = validateContact({ ...VALID, website: "http://spam" });
    expect(r.ok && r.value.isBot).toBe(true);
  });
});

describe("handleContact", () => {
  it("stores the message, then notifies and purges in the background", async () => {
    const d = deps();
    const res = await handleContact(post(VALID), d);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ success: true });
    const store = d.store as ReturnType<typeof memoryStore>;
    expect(store.saved).toEqual([
      { name: "Ada Lovelace", email: "ada@example.org", message: VALID.message, lang: "fr", ip: IP, receivedAt: NOW },
    ]);
    await Promise.all(d.pending);
    expect(d.notify).toHaveBeenCalledWith(store.saved[0]);
    expect(store.purgeExpired).toHaveBeenCalled();
  });

  it("keeps the message and logs when the email notification fails", async () => {
    const d = deps({ notify: vi.fn(async () => Promise.reject(new Error("brevo 401"))) });
    const res = await handleContact(post(VALID), d);
    expect(res.status).toBe(200);
    await Promise.allSettled(d.pending);
    expect((d.store as ReturnType<typeof memoryStore>).saved).toHaveLength(1);
    expect(d.log.error).toHaveBeenCalledWith("contact.notify_failed", expect.objectContaining({ error: "brevo 401" }));
  });

  it("works without Brevo or Turnstile configured", async () => {
    const d = deps({ notify: undefined, verifyHuman: undefined });
    const res = await handleContact(post(VALID), d);
    expect(res.status).toBe(200);
    expect(d.log.warn).toHaveBeenCalledWith("contact.notify_disabled", expect.anything());
    expect(d.log.warn).toHaveBeenCalledWith("contact.turnstile_disabled", expect.anything());
  });

  it("silently drops bots that fill the honeypot", async () => {
    const d = deps();
    const res = await handleContact(post({ ...VALID, website: "x" }), d);
    expect(res.status).toBe(200);
    expect(d.store.insert).not.toHaveBeenCalled();
    expect(d.notify).not.toHaveBeenCalled();
  });

  it("rejects a failed Turnstile check", async () => {
    const d = deps({ verifyHuman: vi.fn(async () => false) });
    const res = await handleContact(post(VALID), d);
    expect(res.status).toBe(403);
    expect(d.store.insert).not.toHaveBeenCalled();
  });

  it("rate-limits by IP", async () => {
    const d = deps({ store: memoryStore(5) });
    const res = await handleContact(post(VALID), d);
    expect(res.status).toBe(429);
    expect(d.store.insert).not.toHaveBeenCalled();
  });

  it("rejects invalid JSON and oversized bodies", async () => {
    expect((await handleContact(post(null, "{nope"), deps())).status).toBe(400);
    expect((await handleContact(post(null, "x".repeat(20_001)), deps())).status).toBe(413);
  });

  it("rejects non-JSON content types (cross-site form posts)", async () => {
    const req = new Request("https://stemaa.com/api/contact", {
      method: "POST",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify(VALID),
    });
    expect((await handleContact(req, deps())).status).toBe(415);
  });

  it("still answers 200 when scheduling background work throws after storing", async () => {
    const d = deps({
      waitUntil: () => {
        throw new Error("Illegal invocation");
      },
    });
    const res = await handleContact(post(VALID), d);
    expect(res.status).toBe(200);
    expect((d.store as ReturnType<typeof memoryStore>).saved).toHaveLength(1);
    expect(d.log.error).toHaveBeenCalledWith("contact.background_failed", expect.anything());
  });

  it("rejects invalid fields with 400", async () => {
    const res = await handleContact(post({ ...VALID, email: "bad" }), deps());
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ success: false, error: "invalid_email" });
  });

  it("returns 500 without details when storage fails", async () => {
    const store = memoryStore();
    store.insert = vi.fn(async () => Promise.reject(new Error("D1 down")));
    const d = deps({ store });
    const res = await handleContact(post(VALID), d);
    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({ success: false, error: "server_error" });
    expect(d.notify).not.toHaveBeenCalled();
    expect(d.log.error).toHaveBeenCalledWith("contact.store_failed", expect.objectContaining({ error: "D1 down" }));
  });
});

describe("buildNotification", () => {
  it("addresses contact@stemaa.com with the visitor as Reply-To", () => {
    const n = buildNotification(
      { name: "Ada", email: "ada@example.org", message: "Bonjour", lang: "fr", ip: IP, receivedAt: NOW },
      "site@stemaa.com",
    );
    expect(n.to).toEqual([{ email: "contact@stemaa.com", name: "STEMAA" }]);
    expect(n.replyTo).toEqual({ email: "ada@example.org", name: "Ada" });
    expect(n.sender.email).toBe("site@stemaa.com");
    expect(n.subject).toBe("[stemaa.com] Message de Ada");
    expect(n.textContent).toContain("Bonjour");
    expect(n.textContent).toContain("ada@example.org");
    expect(n.textContent).toContain("2026-12-17");
  });
});
