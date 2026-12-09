import { createHash, randomUUID } from "crypto";

/**
 * Structured JSON logging.
 *
 * Personal data NEVER reaches the log. Emails are reduced to a salted
 * SHA-256 hash so a lead can be correlated across events without the
 * address itself ever being written.
 */

export type LogLevel = "info" | "warn" | "error";

export type LogEvent =
  | "lead_submit_received"
  | "lead_validation_failed"
  | "lead_rate_limited"
  | "lead_honeypot_triggered"
  | "lead_stored"
  | "lead_store_failed"
  | "lead_notify_sent"
  | "lead_notify_failed"
  | "pdf_download_authorized"
  | "pdf_download_denied"
  | "pdf_file_missing";

export function newRequestId(): string {
  return randomUUID();
}

/** Salted SHA-256 of an email. Never reversible to the address in logs. */
export function hashEmail(email: string): string {
  const salt = process.env.LEAD_EMAIL_HASH_SALT ?? "";
  return createHash("sha256").update(`${salt}:${email.trim().toLowerCase()}`).digest("hex");
}

type Fields = Record<string, unknown> & { error?: unknown };

export function log(level: LogLevel, event: LogEvent, requestId: string, fields: Fields = {}): void {
  const { error, ...rest } = fields;

  const entry: Record<string, unknown> = {
    level,
    timestamp: new Date().toISOString(),
    requestId,
    event,
    ...rest,
  };

  if (error instanceof Error) {
    entry.error = { name: error.name, message: error.message, stack: error.stack };
  } else if (error !== undefined) {
    entry.error = { message: String(error) };
  }

  const line = JSON.stringify(entry);
  if (level === "error") console.error(line);
  else if (level === "warn") console.warn(line);
  else console.log(line);
}
