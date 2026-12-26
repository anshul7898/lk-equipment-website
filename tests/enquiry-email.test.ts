import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { enquiryEmailHtml, formatReceived } from "../src/lib/enquiry-email.ts";

const record = {
  reference: "LKE-261226-ABC123",
  receivedAt: "2026-12-26T01:24:08.295Z",
  kind: "general" as const,
  enquiryType: "Outdoor gym",
  name: '<script>alert("x")</script>',
  mobile: "+919876543210",
  city: "Nagpur",
  state: "Maharashtra",
  details: "Line one\n<img src=x>",
};

describe("enquiry email", () => {
  it("escapes what the visitor typed and keeps line breaks", () => {
    const html = enquiryEmailHtml(record);
    assert.ok(!html.includes("<script>") && !html.includes("<img"));
    assert.ok(html.includes("Line one<br>&lt;img src=x&gt;"));
  });

  it("offers a call button, and a reply button only when there is an email", () => {
    assert.ok(enquiryEmailHtml(record).includes('href="tel:+919876543210"'));
    assert.ok(!enquiryEmailHtml(record).includes("mailto:"));
    assert.ok(enquiryEmailHtml({ ...record, email: "buyer@example.com" }).includes("mailto:buyer@example.com?subject="));
  });

  it("shows the time in India", () => {
    assert.match(formatReceived(record.receivedAt), /26 Dec 2026.*6:54.*IST/);
  });
});
