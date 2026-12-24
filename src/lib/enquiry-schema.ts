import { z } from "zod";

import { indianStates } from "../data/indian-states.ts";

export const enquiryTypes = [
  { value: "water-park", label: "Water park project" },
  { value: "playground", label: "Custom playground" },
  { value: "outdoor-gym", label: "Outdoor gym" },
  { value: "bulk-order", label: "Bulk order" },
  { value: "manufacturing-partnership", label: "Manufacturing partnership" },
  { value: "distribution", label: "Distribution or dealership" },
  { value: "other", label: "Something else" },
] as const;

export type EnquiryTypeValue = (typeof enquiryTypes)[number]["value"];

export const enquiryFieldNames = [
  "name",
  "company",
  "mobile",
  "email",
  "city",
  "state",
  "product",
  "enquiryType",
  "quantity",
  "details",
  "requirements",
] as const;

export type EnquiryField = (typeof enquiryFieldNames)[number];

export type EnquiryValues = Partial<Record<EnquiryField, string>>;

export type EnquiryState =
  | { status: "idle" }
  | { status: "invalid"; message: string; errors: Partial<Record<EnquiryField, string>>; values: EnquiryValues }
  | { status: "error"; message: string; values: EnquiryValues }
  | { status: "not-configured"; message: string; values: EnquiryValues }
  | { status: "sent"; message: string; reference: string };

export const initialEnquiryState: EnquiryState = { status: "idle" };

/**
 * Accepts Indian mobile numbers with or without +91 / 0, and international
 * numbers written with a leading "+" and country code.
 */
export function normaliseMobile(raw: string): string | null {
  const compact = raw.replace(/[\s\-().]/g, "");
  if (/^\+(?!91)\d{7,14}$/.test(compact)) return compact;
  let digits = compact.replace(/^\+/, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? `+91${digits}` : null;
}

const optionalText = (max: number) => z.string().trim().max(max, { error: `Keep this under ${max} characters.` });

export const enquirySchema = z
  .object({
    kind: z.enum(["product", "general"]),
    name: z.string().trim().min(2, { error: "Enter your name." }).max(80, { error: "Keep your name under 80 characters." }),
    company: optionalText(120),
    mobile: z
      .string()
      .trim()
      .min(1, { error: "Enter a mobile number so we can call you back." })
      .transform((v, ctx) => {
        const n = normaliseMobile(v);
        if (!n) {
          ctx.addIssue({ code: "custom", message: "Enter a 10-digit mobile number, or a number with its country code." });
          return z.NEVER;
        }
        return n;
      }),
    email: z
      .string()
      .trim()
      .max(120, { error: "Keep the email under 120 characters." })
      .refine((v) => v === "" || z.email().safeParse(v).success, { error: "Enter a valid email address, or leave it blank." }),
    city: z.string().trim().min(2, { error: "Enter your city." }).max(60, { error: "Keep the city under 60 characters." }),
    state: z.enum(indianStates, { error: "Choose your state." }),
    product: optionalText(120),
    enquiryType: optionalText(40),
    quantity: optionalText(60),
    details: optionalText(2000),
    requirements: optionalText(2000),
  })
  .superRefine((data, ctx) => {
    if (data.kind === "product" && !data.product) {
      ctx.addIssue({ code: "custom", path: ["product"], message: "Choose the product you need a quotation for." });
    }
    if (data.kind === "general") {
      if (!enquiryTypes.some((t) => t.value === data.enquiryType)) {
        ctx.addIssue({ code: "custom", path: ["enquiryType"], message: "Choose what your enquiry is about." });
      }
      if (data.details.length < 10) {
        ctx.addIssue({ code: "custom", path: ["details"], message: "Tell us a little about your project (at least 10 characters)." });
      }
    }
  });

export type EnquiryInput = z.infer<typeof enquirySchema>;
