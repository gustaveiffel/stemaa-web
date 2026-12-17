const SITEVERIFY = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const TIMEOUT_MS = 5000;

interface SiteverifyResponse {
  success: boolean;
  "error-codes"?: string[];
}

/** Returns a verifier for Cloudflare Turnstile tokens. Fails closed on network errors. */
export function turnstileVerifier(
  secret: string,
  onError: (details: Record<string, unknown>) => void,
): (token: string, ip: string | null) => Promise<boolean> {
  return async (token, ip) => {
    if (!token) return false;
    const form = new FormData();
    form.append("secret", secret);
    form.append("response", token);
    if (ip) form.append("remoteip", ip);
    try {
      const res = await fetch(SITEVERIFY, { method: "POST", body: form, signal: AbortSignal.timeout(TIMEOUT_MS) });
      const data = (await res.json()) as SiteverifyResponse;
      if (!data.success) onError({ codes: data["error-codes"] ?? [] });
      return data.success === true;
    } catch (e: unknown) {
      onError({ error: e instanceof Error ? e.message : String(e) });
      return false;
    }
  };
}
