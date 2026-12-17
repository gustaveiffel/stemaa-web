"use client";

import Script from "next/script";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import type { ContactContent } from "@/content/types";
import type { Lang } from "@/lib/routes";
import { CONTACT_LIMITS, HONEYPOT_FIELD } from "@/server/contact/limits";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const TURNSTILE_SCRIPT = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
const TURNSTILE_RESPONSE_FIELD = "cf-turnstile-response";
const ENDPOINT = "/api/contact";

type Status = "idle" | "sending" | "success" | "error" | "tooMany";

interface ContactFormProps {
  lang: Lang;
  strings: ContactContent["form"];
  privacyHref: string;
}

function fieldValue(data: FormData, name: string): string {
  const v = data.get(name);
  return typeof v === "string" ? v : "";
}

interface TurnstileApi {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id?: string) => void;
  remove: (id: string) => void;
}

function turnstileApi(): TurnstileApi | undefined {
  return (window as unknown as { turnstile?: TurnstileApi }).turnstile;
}

/** Explicit render, so the widget also appears after client-side navigation. */
function useTurnstile(lang: Lang) {
  const ref = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);

  const render = useCallback(() => {
    const api = turnstileApi();
    if (!TURNSTILE_SITE_KEY || !api || !ref.current || widgetId.current) return;
    widgetId.current = api.render(ref.current, { sitekey: TURNSTILE_SITE_KEY, language: lang, theme: "dark" });
  }, [lang]);

  useEffect(() => {
    render();
    return () => {
      if (widgetId.current) turnstileApi()?.remove(widgetId.current);
      widgetId.current = null;
    };
  }, [render]);

  const reset = useCallback(() => {
    if (widgetId.current) turnstileApi()?.reset(widgetId.current);
  }, []);

  return { ref, render, reset };
}

export function ContactForm({ lang, strings, privacyHref }: ContactFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const turnstile = useTurnstile(lang);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");

    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fieldValue(data, "name"),
          email: fieldValue(data, "email"),
          message: fieldValue(data, "message"),
          [HONEYPOT_FIELD]: fieldValue(data, HONEYPOT_FIELD),
          turnstileToken: fieldValue(data, TURNSTILE_RESPONSE_FIELD),
          lang,
        }),
      });
      if (res.status === 429) {
        setStatus("tooMany");
        return;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      turnstile.reset();
    }
  }

  const isSending = status === "sending";
  const statusText =
    status === "success" ? strings.success : status === "error" ? strings.error : status === "tooMany" ? strings.tooMany : "";
  const statusClass = status === "success" ? "status status--ok" : "status status--err";

  return (
    <form className="form" onSubmit={handleSubmit}>
      <fieldset disabled={isSending}>
        <legend className="kicker sub">{strings.legend}</legend>
        <div className="field">
          <label htmlFor="cf-name">{strings.name}</label>
          <input id="cf-name" name="name" type="text" autoComplete="name" required maxLength={CONTACT_LIMITS.name} />
        </div>
        <div className="field">
          <label htmlFor="cf-email">{strings.email}</label>
          <input id="cf-email" name="email" type="email" autoComplete="email" required maxLength={CONTACT_LIMITS.email} />
        </div>
        <div className="field">
          <label htmlFor="cf-message">{strings.message}</label>
          <textarea id="cf-message" name="message" rows={6} required maxLength={CONTACT_LIMITS.message} />
        </div>
        <div className="trap" aria-hidden="true">
          <label htmlFor="cf-website">Website</label>
          <input id="cf-website" name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" />
        </div>
        {TURNSTILE_SITE_KEY && (
          <div ref={turnstile.ref} />
        )}
        <p className="consent">
          {strings.consent} <a href={privacyHref}>{strings.privacyLink}</a>.
        </p>
        <div className="actions">
          <button type="submit">{isSending ? strings.sending : strings.submit}</button>
          <p className={statusClass} role="status" aria-live="polite">
            {statusText}
          </p>
        </div>
      </fieldset>
      {TURNSTILE_SITE_KEY && <Script src={TURNSTILE_SCRIPT} strategy="afterInteractive" onReady={turnstile.render} />}
    </form>
  );
}
