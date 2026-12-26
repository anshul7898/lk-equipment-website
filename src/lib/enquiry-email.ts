/**
 * HTML for the enquiry notification email. Mail programs ignore most modern
 * CSS and web fonts, so this is nested tables with inline styles and system
 * fonts. Every value typed by a visitor is escaped.
 */
import type { EnquiryRecord } from "./enquiry-delivery.ts";

const NAVY = "#0a2b4e";
const SLATE = "#4a6175";
const MIST = "#d6e3ea";
const SPRAY = "#eaf6fb";
const YELLOW = "#ffc21a";
const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

export function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

/** "26 Dec 2026, 6:54 am IST": the time where the enquiries are read. */
export function formatReceived(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return `${new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }).format(date)} IST`;
}

/** "+919876543210" as "+91 98765 43210"; other numbers as they are. */
const spaced = (mobile: string) => mobile.replace(/^\+91(\d{5})(\d{5})$/, "+91 $1 $2");

function section(title: string, rows: [string, string | undefined][]) {
  const filled = rows.filter((r): r is [string, string] => Boolean(r[1]));
  if (!filled.length) return "";
  return `<tr><td style="padding:24px 28px 0">
<div style="font-size:16px;font-weight:700;color:${NAVY};padding-bottom:8px;border-bottom:2px solid ${NAVY}">${title}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">${filled
    .map(
      ([label, value]) =>
        `<tr><td valign="top" width="130" style="padding:11px 12px 11px 0;border-bottom:1px solid ${MIST};font-size:14px;color:${SLATE}">${label}</td><td valign="top" style="padding:11px 0;border-bottom:1px solid ${MIST};font-size:15px;font-weight:600;color:${NAVY};word-break:break-word">${value}</td></tr>`,
    )
    .join("")}</table></td></tr>`;
}

function button(href: string, label: string, background: string, color: string, border: string) {
  return `<a href="${href}" style="display:inline-block;margin:0 8px 8px 0;padding:12px 22px;border:2px solid ${border};border-radius:999px;background:${background};color:${color};font-size:15px;font-weight:700;text-decoration:none">${label}</a>`;
}

export function enquiryEmailHtml(record: EnquiryRecord) {
  const e = (v?: string) => (v ? escapeHtml(v) : undefined);
  const multiline = (v?: string) => e(v)?.replace(/\r?\n/g, "<br>");
  const link = (href: string, text: string) => `<a href="${escapeHtml(href)}" style="color:#006a93">${escapeHtml(text)}</a>`;
  const kind = record.product ? "Quotation request" : "Website enquiry";
  const topic = record.product ?? record.enquiryType ?? "General";
  const tel = record.mobile.replace(/[^+\d]/g, "");
  const reply = record.email
    ? button(
        `mailto:${escapeHtml(encodeURIComponent(record.email).replace("%40", "@"))}?subject=${encodeURIComponent(`Your enquiry ${record.reference}`)}`,
        "Reply by email",
        "#ffffff",
        NAVY,
        NAVY,
      )
    : "";
  const stripe = ["#00aeef", YELLOW, "#ef4b3f", "#2eaa5b"].map((c) => `<td height="6" width="25%" style="background:${c};font-size:0;line-height:0">&nbsp;</td>`).join("");

  return `<!doctype html><html lang="en"><body style="margin:0;padding:0;background:${SPRAY}">
<div style="display:none;max-height:0;overflow:hidden">${escapeHtml(`${record.name}, ${record.city}: ${topic}`)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${SPRAY};font-family:${FONT}"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid ${MIST};border-radius:14px;overflow:hidden;text-align:left">
<tr><td style="background:${NAVY};padding:26px 28px">
<div style="font-size:14px;font-weight:600;color:#cfe6f2">L. K. Equipment &middot; ${kind}</div>
<div style="padding-top:8px;font-size:24px;line-height:1.25;font-weight:800;color:#ffffff">${escapeHtml(topic)}</div>
<div style="padding-top:6px;font-size:15px;color:#cfe6f2">${escapeHtml(`${record.city}, ${record.state}`)}</div>
</td></tr>
<tr><td style="padding:0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>${stripe}</tr></table></td></tr>
<tr><td style="padding:24px 28px 0">
<div style="font-size:20px;font-weight:700;color:${NAVY}">${escapeHtml(record.name)}</div>
${record.company ? `<div style="padding-top:2px;font-size:14px;color:${SLATE}">${escapeHtml(record.company)}</div>` : ""}
<div style="padding-top:16px">${button(`tel:${tel}`, `Call ${escapeHtml(spaced(record.mobile))}`, YELLOW, NAVY, YELLOW)}${reply}</div>
</td></tr>
${section("Enquiry", [
  ["Type", e(record.enquiryType)],
  ["Product", record.productUrl && record.product ? link(record.productUrl, record.product) : e(record.product)],
  ["Quantity", e(record.quantity)],
  ["Project details", multiline(record.details)],
  ["Requirements", multiline(record.requirements)],
])}
${section("Contact", [
  ["Mobile", e(spaced(record.mobile))],
  ["Email", e(record.email)],
  ["City", e(record.city)],
  ["State", e(record.state)],
])}
<tr><td style="padding:24px 28px 26px">
<div style="background:${SPRAY};border-radius:10px;padding:14px 16px;font-size:13px;line-height:1.7;color:${SLATE}">
Reference <strong style="color:${NAVY}">${escapeHtml(record.reference)}</strong><br>
Received ${escapeHtml(formatReceived(record.receivedAt))}${record.page ? `<br>Sent from ${link(record.page, record.page)}` : ""}
</div></td></tr>
</table></td></tr></table></body></html>`;
}
