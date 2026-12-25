/**
 * Optional Google Analytics 4 or Google Tag Manager.
 *
 * Nothing loads until NEXT_PUBLIC_GA_MEASUREMENT_ID (G-XXXXXXX) or
 * NEXT_PUBLIC_GTM_ID (GTM-XXXXXXX) is set at build time. With GTM set, events go
 * to the GTM data layer and GA4 is configured inside the container; otherwise
 * they go to GA4 directly. IDs in any other format are ignored, because they are
 * written into an inline script.
 *
 * Events never carry personal details: no names, numbers, emails or messages.
 */

const ga = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? "";
const gtm = process.env.NEXT_PUBLIC_GTM_ID?.trim() ?? "";

export const analyticsIds = {
  ga: /^G-[A-Z0-9]{4,20}$/.test(ga) ? ga : null,
  gtm: /^GTM-[A-Z0-9]{4,12}$/.test(gtm) ? gtm : null,
};

export const analyticsEnabled = Boolean(analyticsIds.ga || analyticsIds.gtm);

/**
 * The enquiry events the site sends. Mark generate_lead, phone_call_click and
 * whatsapp_click as key events in GA4 to count them as conversions.
 */
export type AnalyticsEvent =
  | { name: "generate_lead"; params: { form_type: "quote" | "enquiry"; enquiry_type?: string; product?: string } }
  | { name: "phone_call_click" | "email_click" | "whatsapp_click"; params: { page: string } }
  | { name: WebVitalName; params: WebVitalParams };

/**
 * Core Web Vitals measured in visitors' browsers (src/components/web-vitals.tsx),
 * one event per metric, named after it. `value` is the change since the last
 * report of the same metric (CLS times 1000, as GA4 values are whole numbers),
 * so summing it per metric_id gives the final value; metric_value is the
 * current value itself. Use the 75th percentile per page, as Google does.
 */
export type WebVitalName = "LCP" | "INP" | "CLS" | "FCP" | "TTFB";
export type WebVitalParams = {
  value: number;
  metric_id: string;
  metric_value: number;
  metric_delta: number;
  metric_rating: string;
  page: string;
};

type Gtag = (...args: unknown[]) => void;

export function trackEvent({ name, params }: AnalyticsEvent) {
  if (typeof window === "undefined" || !analyticsEnabled) return;
  const w = window as typeof window & { dataLayer?: unknown[]; gtag?: Gtag };
  if (analyticsIds.gtm) {
    (w.dataLayer ||= []).push({ event: name, ...params });
  } else {
    w.gtag?.("event", name, params);
  }
}
