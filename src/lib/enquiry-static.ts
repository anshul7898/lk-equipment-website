import { enquiryFieldNames, type EnquiryState, type EnquiryValues } from "@/lib/enquiry-options";
import { site } from "@/lib/site";

/**
 * Stand-in for app/actions/enquiry.ts in the static GitHub Pages build, which
 * has no server to send email. The form keeps what the visitor typed and shows
 * the phone number instead.
 */
export async function submitEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  const values: EnquiryValues = {};
  for (const field of enquiryFieldNames) values[field] = String(formData.get(field) ?? "").slice(0, 2100);
  return {
    status: "not-configured",
    message: `Online enquiries are not available on this preview site. Please call ${site.phone.display}.`,
    values,
  };
}
