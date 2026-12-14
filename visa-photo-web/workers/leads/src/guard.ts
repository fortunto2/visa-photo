/**
 * The captcha and the per-network cap in front of every door that stores what a stranger types:
 * /api/notify (an address for a later message) and the first message of a chat (a row, a model
 * call, and a lead mailed to us once a contact appears). The check is superduper-site-kit/turnstile,
 * one widget for all our sites; the browser half is superduper-site-kit/turnstile-client.
 *
 * The rule (solo-factory dev-principles, Errors) came from the life2film waitlist, which a bot used
 * to mail ~110 strangers on 13-14 Dec 2026. visayes had only an Origin check, which a script forges.
 */
import { networkHourKey, tokenOf, verifyTurnstile } from "superduper-site-kit/turnstile";

/** Hostnames a token may be solved on: the widget is shared with life2film.com and superduperai.co. */
export const TURNSTILE_HOSTS = ["visayes.app", "www.visayes.app"] as const;

/** Per network per hour: addresses left for a notice, chats started. A person needs one of each. */
export const PER_NETWORK_HOUR = { notify: 3, chat: 5 } as const;

export type Door = keyof typeof PER_NETWORK_HOUR;

export interface GuardEnv {
  DB: D1Database;
  TURNSTILE_SECRET?: string;
  HIT_SALT?: string;
}

/**
 * Null when the request may go on; otherwise why not ("captcha" 400, "rate" 429). The hit is
 * counted only after the captcha passed, so a bot without tokens cannot lock a household out.
 */
export async function guard(
  env: GuardEnv,
  request: Request,
  body: Record<string, unknown>,
  door: Door,
  now = new Date(),
): Promise<{ status: 400 | 429; error: "captcha" | "rate" } | null> {
  const ip = request.headers.get("cf-connecting-ip") ?? "";
  const check = await verifyTurnstile({
    secret: env.TURNSTILE_SECRET, token: tokenOf(body), ip, action: door, hosts: TURNSTILE_HOSTS,
  });
  if (!check.ok) {
    console.warn(`${door}: turnstile refused (${check.why})`);
    return { status: 400, error: "captcha" };
  }
  // No IP is stored: the key is a salted hash of it with the day, and the hour after a colon.
  const key = await networkHourKey(door, env.HIT_SALT ?? "visayes", ip, now);
  const row = await env.DB.prepare("SELECT COUNT(*) AS n FROM hits WHERE key = ?1").bind(key).first<{ n: number }>();
  if ((row?.n ?? 0) >= PER_NETWORK_HOUR[door]) return { status: 429, error: "rate" };
  await env.DB.prepare("INSERT INTO hits (key) VALUES (?1)").bind(key).run();
  return null;
}
