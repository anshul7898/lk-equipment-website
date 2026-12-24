"use server";

import { headers } from "next/headers";
import { z } from "zod";

import { getProduct, productHref } from "@/data/catalogue";
import { deliverEnquiry, type EnquiryRecord } from "@/lib/enquiry-delivery";
import {
  enquiryFieldNames,
  enquirySchema,
  enquiryTypes,
  type EnquiryField,
  type EnquiryState,
  type EnquiryValues,
} from "@/lib/enquiry-schema";
import { rateLimit } from "@/lib/rate-limit";
import { absoluteUrl, formatPhone, site } from "@/lib/site";

const MIN_FILL_MS = 3000;

function makeReference() {
  const d = new Date();
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  return `LKE-${ymd}-${crypto.randomUUID().slice(0, 6).toUpperCase()}`;
}

export async function submitEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  const values: EnquiryValues = {};
  for (const field of enquiryFieldNames) values[field] = String(formData.get(field) ?? "").slice(0, 2100);
  const kind = formData.get("kind") === "general" ? "general" : "product";
  const callUs = `Please call ${site.phone.display} instead.`;

  // Spam check: a hidden field that people never fill in.
  if (String(formData.get("website") ?? "").trim() !== "") {
    return { status: "error", message: `Your enquiry could not be sent. ${callUs}`, values };
  }

  const parsed = enquirySchema.safeParse({ kind, ...values });
  if (!parsed.success) {
    const flat = z.flattenError(parsed.error);
    const errors: Partial<Record<EnquiryField, string>> = {};
    for (const [key, messages] of Object.entries(flat.fieldErrors)) {
      if (messages?.[0]) errors[key as EnquiryField] = messages[0];
    }
    return { status: "invalid", message: "Check the highlighted fields and send the form again.", errors, values };
  }

  // Spam check: a complete form sent within seconds of opening it comes from a script.
  const startedAt = Number(formData.get("startedAt") || 0);
  if (startedAt > 0 && Date.now() - startedAt < MIN_FILL_MS) {
    return { status: "error", message: "The form was sent too quickly. Check your details and send it again.", values };
  }

  // Count only valid submissions, so correcting mistakes never locks anyone out.
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  const limit = rateLimit(ip);
  if (!limit.allowed) {
    return {
      status: "error",
      message: `Too many enquiries were sent from this connection. Try again in ${limit.retryAfterMinutes} minutes, or call ${site.phone.display}.`,
      values,
    };
  }

  const data = parsed.data;
  const product = data.product ? getProduct(data.product) : undefined;
  const productName = product ? product.name : data.product === "other" ? "Other or custom requirement" : data.product || undefined;
  const page = String(formData.get("page") ?? "");
  const record: EnquiryRecord = {
    reference: makeReference(),
    receivedAt: new Date().toISOString(),
    kind: data.kind,
    enquiryType: enquiryTypes.find((t) => t.value === data.enquiryType)?.label,
    product: productName,
    productUrl: product ? absoluteUrl(productHref(product)) : undefined,
    name: data.name,
    company: data.company || undefined,
    mobile: data.mobile,
    email: data.email || undefined,
    city: data.city,
    state: data.state,
    quantity: data.quantity || undefined,
    details: data.details || undefined,
    requirements: data.requirements || undefined,
    page: page.startsWith("/") && page.length < 300 ? absoluteUrl(page) : undefined,
  };

  const result = await deliverEnquiry(record);
  if (!result.configured) {
    console.warn(`[enquiry] ${record.reference} not delivered: no SMTP or webhook is configured.`);
    return {
      status: "not-configured",
      message: `Online enquiries are not switched on yet, so this form could not send your details. ${callUs}`,
      values,
    };
  }
  if (!result.delivered) {
    console.error(`[enquiry] ${record.reference} delivery failed`, result.errors);
    return {
      status: "error",
      message: `Your enquiry could not be sent just now. Try again in a few minutes, or call ${site.phone.display}.`,
      values,
    };
  }
  if (result.errors.length) console.error(`[enquiry] ${record.reference} partial delivery`, result.errors);
  return {
    status: "sent",
    message: `We have received your ${data.kind === "product" ? "quotation request" : "enquiry"} and will contact you on ${formatPhone(data.mobile)}.`,
    reference: record.reference,
  };
}
