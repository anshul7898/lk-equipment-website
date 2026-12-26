/**
 * Enquiry form options, field names and result states. Kept apart from the
 * Zod schema in enquiry-schema.ts so the browser bundle of the forms does not
 * include the validation library. The field rules are in enquiry-rules.ts.
 */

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
