/**
 * Consultation requests from the visa pages: stored in D1, then mailed.
 *
 * The site itself is static and promises that nothing about a visitor leaves the tab. This is
 * the one exception, and it is opt-in: a person in the chat (chat.ts) types a contact and asks to
 * be put in touch with a consultant. So the Worker keeps what was typed plus the page it came
 * from, and nothing that identifies them beyond that: rate limits count IPs at the edge or as a
 * salted hash (guard.ts) and never write one down.
 *
 * mail-gate: allow leads are mailed only to our own inboxes (Email Routing-verified LEAD_TO), and a lead exists only from a chat that passed Turnstile in chat.ts
 *
 * The row is written before the mail is sent. A mail that fails loses nothing: the request is in
 * the database with `email_error` set, and `make leads` lists it.
 */

import { handleChat } from "./chat";
import { handleNotify } from "./notify";
import { sendDue } from "./notify-send";
import { addContact, dropContact } from "./mailroom";
import { withErrorReporting } from "superduper-site-kit/errors";

/** Set with `wrangler secret put`; kept out of wrangler.jsonc because the repo is public. */
interface Secrets {
  /** Turnstile widget secret and the salt of the per-network hourly key (guard.ts). */
  TURNSTILE_SECRET?: string;
  HIT_SALT?: string;
  LEAD_TO?: string;
  LEAD_CC_US?: string;
  ANTHROPIC_API_KEY?: string;
  /** Mailroom organization key, used for the visayes brand only (src/mailroom.ts). */
  MAILROOM_KEY?: string;
}

type Bindings = Env & Secrets;

export interface Lead {
  name: string;
  contact: string;
  destination: string;
  /** What the page asked it to be about ("study", "dv-selected", ...), or "" from an older page. */
  topic: string;
  message: string;
  lang: string;
  page: string;
  /** The form, or a chat that turned into a request when the person typed a contact. */
  source?: "form" | "chat";
  /** The rotated hook a chat started from; only mailed, the chat row keeps it too. */
  variant?: string;
}

/** The country whose requests are copied to LEAD_CC_US. */
const CC_COUNTRY = "united-states";

/** Requests older than this are deleted by the daily cron. The privacy page states the same. */
const KEEP_DAYS = 365;

function json(status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}


/** Who gets the mail for this lead. Everyone gets LEAD_TO; US requests also go to LEAD_CC_US. */
export function recipients(lead: Lead, env: Secrets): { to: string; cc?: string } | null {
  if (!env.LEAD_TO) return null;
  const cc = lead.destination === CC_COUNTRY && env.LEAD_CC_US ? env.LEAD_CC_US : undefined;
  return cc ? { to: env.LEAD_TO, cc } : { to: env.LEAD_TO };
}

/** Plain text: it is read in a mail client and forwarded to a partner, not rendered. */
export function mailBody(
  id: number,
  lead: Lead,
  origin: string,
  ipCountry: string | null,
  at: string,
  note?: string,
): string {
  return [
    ...(note ? [note, ""] : []),
    `Заявка на консультацию #${id}${lead.source === "chat" ? " (из чата)" : ""}`,
    "",
    `Куда: ${lead.destination}`,
    `Тема: ${lead.topic || "(нет)"}`,
    `Имя: ${lead.name}`,
    `Контакт: ${lead.contact}`,
    "",
    lead.source === "chat" ? "Переписка:" : "Вопрос:",
    lead.message || "(не написал)",
    "",
    `Язык страницы: ${lead.lang}`,
    `Страница: ${lead.page ? origin + lead.page : "(нет)"}`,
    ...(lead.variant ? [`Вариант заголовка: ${lead.variant}`] : []),
    `Страна по IP: ${ipCountry ?? "(нет)"}`,
    `Время: ${at}`,
  ].join("\n");
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function describe(e: unknown): string {
  const err = e as { code?: string; message?: string };
  return `${err.code ?? "error"}: ${err.message ?? String(e)}`.slice(0, 500);
}

async function notify(env: Bindings, id: number, lead: Lead, ipCountry: string | null, at: string): Promise<void> {
  const rcpt = recipients(lead, env);
  const send = (to: { to: string; cc?: string }, note?: string) =>
    env.EMAIL.send({
      from: { email: env.LEAD_FROM, name: "visayes" },
      ...to,
      // Replying from the mail client then reaches the applicant, when they left an e-mail.
      ...(EMAIL_RE.test(lead.contact) ? { replyTo: lead.contact } : {}),
      subject: `Заявка #${id}: ${lead.destination}${lead.topic ? `/${lead.topic}` : ""}, ${lead.name}`,
      text: mailBody(id, lead, env.ALLOWED_ORIGIN, ipCountry, at, note),
    });

  let error: string | null = null;
  if (!rcpt) {
    error = "LEAD_TO is not set";
  } else {
    try {
      await send(rcpt);
    } catch (e) {
      error = describe(e);
      // One recipient Cloudflare refuses (an unverified copy address) fails the whole mail, so
      // without this the US requests would not reach LEAD_TO either. Send it alone and say why.
      if (rcpt.cc) {
        try {
          await send({ to: rcpt.to }, `Копия на ${rcpt.cc} не ушла (${error}). Перешли вручную.`);
          error = null;
        } catch (e2) {
          error = describe(e2);
        }
      }
    }
  }
  if (error) console.error(`lead ${id}: mail failed: ${error}`);
  await env.DB.prepare(
    error
      ? "UPDATE leads SET email_error = ?1 WHERE id = ?2"
      : "UPDATE leads SET emailed_at = strftime('%Y-%m-%dT%H:%M:%SZ', 'now'), email_error = NULL WHERE id = ?2",
  )
    .bind(error, id)
    .run();
}

/** Writes the row, then mails it in the background: the visitor has nothing to wait for once it exists. */
async function storeLead(env: Bindings, ctx: ExecutionContext, lead: Lead, ipCountry: string | null): Promise<number> {
  const row = await env.DB.prepare(
    `INSERT INTO leads (name, contact, destination, topic, message, lang, page, ip_country, source)
     VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9) RETURNING id, created_at`,
  )
    .bind(lead.name, lead.contact, lead.destination, lead.topic, lead.message, lead.lang, lead.page, ipCountry, lead.source ?? "form")
    .first<{ id: number; created_at: string }>();
  if (!row) return 0;
  ctx.waitUntil(notify(env, row.id, lead, ipCountry, row.created_at));
  // A lead that left an e-mail joins the Leads segment in Mailroom (a phone or messenger stays in D1).
  if (EMAIL_RE.test(lead.contact))
    ctx.waitUntil(
      addContact(env, lead.contact.toLowerCase(), "leads", { lang: lead.lang, page: lead.page, destination: lead.destination }),
    );
  return row.id;
}

/** How long an unsent request keeps being retried. A lead older than a week is cold anyway. */
const RETRY_DAYS = 7;

type Row = Lead & { id: number; ip_country: string | null; created_at: string };

const handler = {
  fetch(request, env, ctx) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/chat") {
      return handleChat(request, env, (lead, ipCountry) => storeLead(env, ctx, lead, ipCountry));
    }
    if (pathname === "/api/notify") return handleNotify(request, env, ctx);
    // /api/lead (the consultation form) was removed 2026-12-15: the chat replaced the form, and
    // the door stayed open with no page using it and no captcha. Leads come from the chat only.
    // The notify route ends in a star (see wrangler.jsonc), so other paths under it land here.
    return json(404, { ok: false, error: "path" });
  },
  /**
   * Hourly. Retries mail that did not go out — so requests that arrive while mail is broken or
   * not yet set up are delivered once it works — and deletes requests past the retention period.
   */
  async scheduled(_event, env) {
    const { results } = await env.DB.prepare(
      `SELECT id, name, contact, destination, topic, message, lang, page, ip_country, created_at, source FROM leads
       WHERE emailed_at IS NULL AND created_at > strftime('%Y-%m-%dT%H:%M:%SZ', 'now', ?1)
       ORDER BY id LIMIT 20`,
    )
      .bind(`-${RETRY_DAYS} days`)
      .all<Row>();
    for (const row of results) await notify(env, row.id, row, row.ip_country, row.created_at);

    const cutoff = `-${KEEP_DAYS} days`;
    await env.DB.prepare("DELETE FROM chats WHERE created_at < strftime('%Y-%m-%dT%H:%M:%SZ', 'now', ?1)").bind(cutoff).run();
    const { results: oldLeads } = await env.DB.prepare(
      "DELETE FROM leads WHERE created_at < strftime('%Y-%m-%dT%H:%M:%SZ', 'now', ?1) RETURNING contact",
    )
      .bind(cutoff)
      .all<{ contact: string }>();
    await env.DB.prepare("DELETE FROM hits WHERE at < strftime('%Y-%m-%dT%H:%M:%SZ', 'now', '-1 day')").run();
    // A notify address has done its job a month after the message went out, and waits a year at most.
    const { results: oldSubs } = await env.DB.prepare(
      `DELETE FROM subscribers WHERE notified_at < strftime('%Y-%m-%dT%H:%M:%SZ', 'now', '-30 days')
       OR created_at < strftime('%Y-%m-%dT%H:%M:%SZ', 'now', ?1) RETURNING email`,
    )
      .bind(cutoff)
      .all<{ email: string }>();
    // The same people leave Mailroom (src/mailroom.ts) when they leave D1.
    for (const email of new Set([...oldLeads.map((r) => r.contact.toLowerCase()), ...oldSubs.map((r) => r.email)]))
      if (EMAIL_RE.test(email)) await dropContact(env, email);

    // The one message per notify topic, once a row in notify_sends has started it.
    await sendDue(env);
  },
} satisfies ExportedHandler<Bindings>;

// superduper-analytics: a throw, a 5xx or a failed cron lands at analytics.superduperai.co/dashboard/errors.
export default withErrorReporting(handler, { source: "visaphoto" });
