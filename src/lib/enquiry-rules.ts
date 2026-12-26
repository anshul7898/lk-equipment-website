/**
 * The rule and message for every enquiry field. The form checks with these as
 * the visitor types, and the Zod schema checks with them again on the server.
 * No libraries here, so the browser bundle stays small.
 */

import { indianStates } from "../data/indian-states.ts";

import { enquiryFieldNames, enquiryTypes, type EnquiryField, type EnquiryValues } from "./enquiry-options.ts";

export type EnquiryKind = "product" | "general";

export const maxLength: Partial<Record<EnquiryField, number>> = {
  name: 80,
  company: 120,
  mobile: 20,
  email: 120,
  city: 60,
  quantity: 60,
  details: 2000,
  requirements: 2000,
};

/** A form post sends line breaks as two characters; count them as one, like the browser does. */
export const cleanValue = (raw: string) => raw.replace(/\r\n/g, "\n").trim();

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

// Letters in any script, with their vowel signs and joiners.
const nameCharacters = /^[\p{L}\p{M}\u200c\u200d .'’-]+$/u;
const cityCharacters = /^[\p{L}\p{M}\p{N}\u200c\u200d .,'’()/-]+$/u;
const twoLetters = /\p{L}[\s\S]*\p{L}/u;
const emailAddress = /^(?!\.)(?!.*\.\.)[A-Za-z0-9_'+\-.]*[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9-]*\.)+[A-Za-z]{2,}$/;

/** The message to show for one field, or undefined when the value is fine. */
export function fieldError(field: EnquiryField, raw: string, kind: EnquiryKind): string | undefined {
  const value = cleanValue(raw);
  const max = maxLength[field];
  // The mobile number has its own, clearer message for being too long.
  if (max && field !== "mobile" && value.length > max) return `Keep this to ${max} characters or fewer.`;

  switch (field) {
    case "name":
      if (!value) return "Enter your name.";
      if (!nameCharacters.test(value)) return "Use letters only in your name.";
      return twoLetters.test(value) ? undefined : "Enter your full name.";
    case "company":
      return !value || /[\p{L}\p{N}]/u.test(value) ? undefined : "Enter the company name, or leave it blank.";
    case "mobile":
      if (!value) return "Enter a mobile number so we can call you back.";
      return /^[\d+\s\-().]+$/.test(value) && value.length <= 20 && normaliseMobile(value)
        ? undefined
        : "Enter a 10-digit mobile number, or a number with its country code.";
    case "email":
      return !value || emailAddress.test(value) ? undefined : "Enter a valid email address, or leave it blank.";
    case "city":
      if (!value) return "Enter your city.";
      return cityCharacters.test(value) && twoLetters.test(value) ? undefined : "Enter the name of your city or town.";
    case "state":
      return (indianStates as readonly string[]).includes(value) ? undefined : "Choose your state.";
    case "product":
      return kind === "product" && !value ? "Choose the product you need a quotation for." : undefined;
    case "enquiryType":
      return kind === "general" && !enquiryTypes.some((t) => t.value === value) ? "Choose what your enquiry is about." : undefined;
    case "details":
      return kind === "general" && (value.length < 10 || !twoLetters.test(value))
        ? "Tell us a little about your project (at least 10 characters)."
        : undefined;
    default:
      return undefined;
  }
}

export function validateEnquiry(values: EnquiryValues, kind: EnquiryKind): Partial<Record<EnquiryField, string>> {
  const errors: Partial<Record<EnquiryField, string>> = {};
  for (const field of enquiryFieldNames) {
    const message = fieldError(field, values[field] ?? "", kind);
    if (message) errors[field] = message;
  }
  return errors;
}
