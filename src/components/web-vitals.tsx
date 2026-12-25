"use client";

import { useReportWebVitals } from "next/web-vitals";

import { trackEvent, type WebVitalName } from "@/lib/analytics";

type Metric = Parameters<Parameters<typeof useReportWebVitals>[0]>[0];

const reported = new Set<string>(["LCP", "INP", "CLS", "FCP", "TTFB"]);

/**
 * Sends LCP, INP, CLS, FCP and TTFB from real visits to analytics, so the
 * Core Web Vitals can be watched per page (lab tests such as Lighthouse only
 * estimate them). Defined outside the component so the callback never changes,
 * which keeps each metric from being reported twice. Only the metric and the
 * page path are sent, never anything about the visitor.
 */
function report(metric: Metric) {
  if (!reported.has(metric.name)) return;
  const scale = metric.name === "CLS" ? 1000 : 1;
  trackEvent({
    name: metric.name as WebVitalName,
    params: {
      value: Math.round(metric.delta * scale),
      metric_id: metric.id,
      metric_value: metric.value,
      metric_delta: metric.delta,
      metric_rating: metric.rating,
      page: window.location.pathname,
    },
  });
}

export function WebVitals() {
  useReportWebVitals(report);
  return null;
}
