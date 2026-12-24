/**
 * Server-only delivery of enquiries by SMTP email and/or a webhook.
 * Configuration comes from environment variables; see .env.example.
 * Never import this file from a Client Component.
 */
import { createTransport } from "nodemailer";

export type EnquiryRecord = {
  reference: string;
  receivedAt: string;
  kind: "product" | "general";
  enquiryType?: string;
  product?: string;
  productUrl?: string;
  name: string;
  company?: string;
  mobile: string;
  email?: string;
  city: string;
  state: string;
  quantity?: string;
  details?: string;
  requirements?: string;
  page?: string;
};

type DeliveryResult = { configured: boolean; delivered: boolean; channels: string[]; errors: string[] };

function smtpConfig() {
  const host = process.env.SMTP_HOST?.trim();
  const to = process.env.ENQUIRY_TO?.trim();
  const user = process.env.SMTP_USER?.trim();
  const from = process.env.ENQUIRY_FROM?.trim() || user;
  if (!host || !to || !from) return null;
  const port = Number(process.env.SMTP_PORT || 587);
  return {
    host,
    port,
    secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465,
    auth: user ? { user, pass: process.env.SMTP_PASS ?? "" } : undefined,
    to,
    from,
  };
}

function webhookConfig() {
  const url = process.env.ENQUIRY_WEBHOOK_URL?.trim();
  if (!url) return null;
  return { url, secret: process.env.ENQUIRY_WEBHOOK_SECRET?.trim() };
}

export function deliveryConfigured() {
  return Boolean(smtpConfig() || webhookConfig());
}

const LABELS: [keyof EnquiryRecord, string][] = [
  ["reference", "Reference"],
  ["receivedAt", "Received"],
  ["enquiryType", "Enquiry type"],
  ["product", "Product"],
  ["productUrl", "Product page"],
  ["quantity", "Quantity"],
  ["name", "Name"],
  ["company", "Company"],
  ["mobile", "Mobile"],
  ["email", "Email"],
  ["city", "City"],
  ["state", "State"],
  ["details", "Project details"],
  ["requirements", "Additional requirements"],
  ["page", "Sent from"],
];

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function rows(record: EnquiryRecord) {
  return LABELS.flatMap(([key, label]) => {
    const value = record[key];
    return value ? [[label, String(value)] as const] : [];
  });
}

async function sendEmail(record: EnquiryRecord) {
  const cfg = smtpConfig();
  if (!cfg) return false;
  const transporter = createTransport({ host: cfg.host, port: cfg.port, secure: cfg.secure, auth: cfg.auth });
  const subject = record.product
    ? `Quotation request: ${record.product} (${record.city})`
    : `Website enquiry: ${record.enquiryType ?? "General"} (${record.city})`;
  const lines = rows(record);
  await transporter.sendMail({
    from: cfg.from,
    to: cfg.to,
    replyTo: record.email || undefined,
    subject: `${subject} [${record.reference}]`,
    text: lines.map(([k, v]) => `${k}: ${v}`).join("\n"),
    html: `<table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${lines
      .map(([k, v]) => `<tr><th align="left" style="border-bottom:1px solid #ddd">${escapeHtml(k)}</th><td style="border-bottom:1px solid #ddd;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`)
      .join("")}</table>`,
  });
  return true;
}

async function sendWebhook(record: EnquiryRecord) {
  const cfg = webhookConfig();
  if (!cfg) return false;
  const res = await fetch(cfg.url, {
    method: "POST",
    headers: { "content-type": "application/json", ...(cfg.secret ? { "x-enquiry-secret": cfg.secret } : {}) },
    body: JSON.stringify(record),
    signal: AbortSignal.timeout(10_000),
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`webhook responded ${res.status}`);
  return true;
}

/** Sends the enquiry on every configured channel. Delivered if at least one channel succeeds. */
export async function deliverEnquiry(record: EnquiryRecord): Promise<DeliveryResult> {
  const result: DeliveryResult = { configured: deliveryConfigured(), delivered: false, channels: [], errors: [] };
  if (!result.configured) return result;
  const attempts: [string, () => Promise<boolean>][] = [
    ["email", () => sendEmail(record)],
    ["webhook", () => sendWebhook(record)],
  ];
  for (const [name, run] of attempts) {
    try {
      if (await run()) result.channels.push(name);
    } catch (err) {
      result.errors.push(`${name}: ${err instanceof Error ? err.message : String(err)}`);
    }
  }
  result.delivered = result.channels.length > 0;
  return result;
}
