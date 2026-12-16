import type { ContactMessage } from "./handler";

const BREVO_ENDPOINT = "https://api.brevo.com/v3/smtp/email";
const RECIPIENT = { email: "contact@stemaa.com", name: "STEMAA" } as const;
const SENDER_NAME = "stemaa.com";
const TIMEOUT_MS = 8000;

export interface BrevoEmail {
  sender: { email: string; name: string };
  to: { email: string; name: string }[];
  replyTo: { email: string; name: string };
  subject: string;
  textContent: string;
}

export function buildNotification(m: ContactMessage, senderEmail: string): BrevoEmail {
  const date = m.receivedAt.toISOString().replace("T", " ").slice(0, 16) + " UTC";
  return {
    sender: { email: senderEmail, name: SENDER_NAME },
    to: [{ ...RECIPIENT }],
    replyTo: { email: m.email, name: m.name },
    subject: `[stemaa.com] Message de ${m.name}`,
    textContent: [
      `Nom : ${m.name}`,
      `Email : ${m.email}`,
      `Date : ${date}`,
      `Langue du site : ${m.lang.toUpperCase()}`,
      "",
      m.message,
      "",
      "—",
      "Message reçu par le formulaire de stemaa.com et enregistré dans D1 (stemaa-contacts).",
    ].join("\n"),
  };
}

/** Returns a notifier that sends the message to contact@stemaa.com through Brevo's transactional API. */
export function brevoNotifier(apiKey: string, senderEmail: string): (m: ContactMessage) => Promise<void> {
  return async (m) => {
    const res = await fetch(BREVO_ENDPOINT, {
      method: "POST",
      headers: { "api-key": apiKey, "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(buildNotification(m, senderEmail)),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) {
      const detail = (await res.text()).slice(0, 300);
      throw new Error(`Brevo HTTP ${res.status}: ${detail}`);
    }
  };
}
