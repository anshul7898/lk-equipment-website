import { z } from "zod";

import { enquiryFieldNames } from "./enquiry-options.ts";
import { cleanValue, fieldError, normaliseMobile } from "./enquiry-rules.ts";

export { enquiryFieldNames, enquiryTypes, initialEnquiryState } from "./enquiry-options.ts";
export type { EnquiryField, EnquiryState, EnquiryTypeValue, EnquiryValues } from "./enquiry-options.ts";
export { normaliseMobile } from "./enquiry-rules.ts";

const text = z.string().transform(cleanValue);

export const enquirySchema = z
  .object({
    kind: z.enum(["product", "general"]),
    name: text,
    company: text,
    mobile: text,
    email: text,
    city: text,
    state: text,
    product: text,
    enquiryType: text,
    quantity: text,
    details: text,
    requirements: text,
  })
  .superRefine((data, ctx) => {
    for (const field of enquiryFieldNames) {
      const message = fieldError(field, data[field], data.kind);
      if (message) ctx.addIssue({ code: "custom", path: [field], message });
    }
  })
  .transform((data) => ({ ...data, mobile: normaliseMobile(data.mobile) ?? data.mobile }));

export type EnquiryInput = z.infer<typeof enquirySchema>;
