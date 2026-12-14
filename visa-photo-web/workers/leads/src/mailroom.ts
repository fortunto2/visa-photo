/**
 * Mailroom (mailroom.life2film.com, our fork of RVP97/mailroom on SES): the lists and the outgoing
 * mail to people outside the account. Cloudflare's send_email binding still carries the lead mail to
 * our own inboxes (index.ts); it cannot mail strangers without the paid Email Sending plan.
 *
 * Brand "visayes" in Mailroom, sending domain news.visayes.app. Two segments:
 *   DV-2027  the notify list (notify.ts), properties lang + page
 *   Leads    chat leads that left an e-mail (index.ts), properties lang + page + destination
 * D1 stays the ledger the Worker works from (tokens, notified_at, retention); Mailroom holds the
 * same people so they can be seen and mailed from there. Every delete here is mirrored there.
 *
 * mail-gate: allow the doors that fill these lists check Turnstile (guard.ts); the mail goes only to the notify list, by a row inserted by hand
 *
 * AI-NOTE: Mailroom has no key held to one brand, so MAILROOM_KEY is an organization key; every call
 * names the brand in the Mailroom-Brand header, which is what keeps it inside visayes.
 */

export const MAILROOM_API = "https://mailroom.life2film.com/api";
export const BRAND = "2054aa012b184a56a5c305c873ea4412";
export const SEGMENTS = {
  "dv-2027": "a27f0196-bf37-463e-b6bf-294c32708c89",
  leads: "62b5a3c2-0883-4061-b103-4fed3a74300c",
} as const;
export type Segment = keyof typeof SEGMENTS;

/** Who the mail to people is from; replies go to the address the privacy page gives. */
export const FROM = "visayes <hello@news.visayes.app>";
export const REPLY_TO = "info@superduperai.co";

export interface MailroomEnv {
  MAILROOM_KEY?: string;
}

type Fetch = typeof fetch;

async function call(env: MailroomEnv, method: string, path: string, body?: unknown, fetchFn: Fetch = fetch) {
  if (!env.MAILROOM_KEY) throw new Error("MAILROOM_KEY is not set");
  return fetchFn(`${MAILROOM_API}${path}`, {
    method,
    headers: {
      authorization: `Bearer ${env.MAILROOM_KEY}`,
      "mailroom-brand": BRAND,
      ...(body === undefined ? {} : { "content-type": "application/json" }),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

/** Adds (or updates) a person in a segment. Logs and returns false on failure: D1 already has them. */
export async function addContact(
  env: MailroomEnv,
  email: string,
  segment: Segment,
  properties: Record<string, string>,
  fetchFn?: Fetch,
): Promise<boolean> {
  try {
    const r = await call(env, "POST", "/contacts", { email, segments: [SEGMENTS[segment]], properties }, fetchFn);
    if (r.ok) return true;
    console.error(`mailroom: contact into ${segment} answered ${r.status}: ${(await r.text()).slice(0, 200)}`);
  } catch (e) {
    console.error(`mailroom: contact into ${segment} failed: ${String(e)}`);
  }
  return false;
}

/** Deletes a person from the visayes brand (every segment). A missing contact is not an error. */
export async function dropContact(env: MailroomEnv, email: string, fetchFn?: Fetch): Promise<void> {
  try {
    const r = await call(env, "DELETE", `/contacts/${encodeURIComponent(email)}`, undefined, fetchFn);
    if (!r.ok && r.status !== 404) console.error(`mailroom: delete contact answered ${r.status}`);
  } catch (e) {
    console.error(`mailroom: delete contact failed: ${String(e)}`);
  }
}

export interface OutMail {
  to: string;
  subject: string;
  text: string;
  headers?: Record<string, string>;
}

/**
 * One mail to one person. `ok`, or the refusal: `perAddress` when it is about this address
 * (malformed, suppressed: a 422), otherwise about the account or the service (stop and retry later).
 */
export async function sendMail(
  env: MailroomEnv,
  mail: OutMail,
  tags: { name: string; value: string }[],
  fetchFn?: Fetch,
): Promise<{ ok: true } | { ok: false; perAddress: boolean; error: string }> {
  try {
    const r = await call(
      env,
      "POST",
      "/emails",
      { from: FROM, reply_to: REPLY_TO, ...mail, tags: [{ name: "source", value: "visayes" }, ...tags] },
      fetchFn,
    );
    if (r.ok) return { ok: true };
    return { ok: false, perAddress: r.status === 422, error: `${r.status}: ${(await r.text()).slice(0, 280)}` };
  } catch (e) {
    return { ok: false, perAddress: false, error: String(e).slice(0, 300) };
  }
}
