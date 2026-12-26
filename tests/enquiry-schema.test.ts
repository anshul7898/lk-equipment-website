import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { enquirySchema, normaliseMobile } from "../src/lib/enquiry-schema.ts";

describe("normaliseMobile", () => {
  it("accepts Indian mobile numbers in common formats", () => {
    for (const raw of ["9876543210", "98765 43210", "+91 98765 43210", "+91-98765-43210", "919876543210", "09876543210", "(98765) 43210"]) {
      assert.equal(normaliseMobile(raw), "+919876543210", raw);
    }
  });

  it("rejects numbers that are not Indian mobiles", () => {
    for (const raw of ["", "12345", "5876543210", "0712 234567", "+91 12345 67890", "98765432101", "abcdefghij"]) {
      assert.equal(normaliseMobile(raw), null, raw);
    }
  });

  it("accepts international numbers written with a country code", () => {
    assert.equal(normaliseMobile("+1 415 555 0123"), "+14155550123");
    assert.equal(normaliseMobile("+971 50 123 4567"), "+971501234567");
  });
});

const base = {
  kind: "product",
  name: "Asha Patil",
  company: "",
  mobile: "98765 43210",
  email: "",
  city: "Nagpur",
  state: "Maharashtra",
  product: "frp-straight-slide",
  enquiryType: "",
  quantity: "2",
  details: "",
  requirements: "",
};

function errorsOf(input: Record<string, string>) {
  const result = enquirySchema.safeParse(input);
  assert.equal(result.success, false, "expected the input to be rejected");
  return result.error.issues.map((i) => i.path.join("."));
}

describe("enquirySchema", () => {
  it("accepts a complete product enquiry and normalises the mobile number", () => {
    const result = enquirySchema.safeParse({ ...base, name: "  Asha Patil  " });
    assert.ok(result.success);
    assert.equal(result.data.name, "Asha Patil");
    assert.equal(result.data.mobile, "+919876543210");
  });

  it("requires a product for a quotation request", () => {
    assert.deepEqual(errorsOf({ ...base, product: "" }), ["product"]);
  });

  it("requires the enquiry type and project details for a general enquiry", () => {
    const paths = errorsOf({ ...base, kind: "general", product: "", enquiryType: "", details: "short" });
    assert.ok(paths.includes("enquiryType"));
    assert.ok(paths.includes("details"));
  });

  it("accepts a general enquiry with a known type and enough detail", () => {
    const result = enquirySchema.safeParse({
      ...base,
      kind: "general",
      product: "",
      enquiryType: "water-park",
      details: "A splash pool with two slides for a resort near Wardha.",
    });
    assert.ok(result.success);
  });

  it("rejects an unknown enquiry type", () => {
    assert.deepEqual(errorsOf({ ...base, kind: "general", enquiryType: "free-sample", details: "Please send details of the range." }), ["enquiryType"]);
  });

  it("allows a blank email but rejects an invalid one", () => {
    assert.ok(enquirySchema.safeParse({ ...base, email: "" }).success);
    assert.ok(enquirySchema.safeParse({ ...base, email: "asha@example.com" }).success);
    assert.deepEqual(errorsOf({ ...base, email: "asha@" }), ["email"]);
  });

  it("checks name, mobile, city and state", () => {
    assert.deepEqual(errorsOf({ ...base, name: "A" }), ["name"]);
    assert.deepEqual(errorsOf({ ...base, mobile: "12345" }), ["mobile"]);
    assert.deepEqual(errorsOf({ ...base, mobile: "" }), ["mobile"]);
    assert.deepEqual(errorsOf({ ...base, city: "" }), ["city"]);
    assert.deepEqual(errorsOf({ ...base, state: "Atlantis" }), ["state"]);
  });

  it("limits the length of free-text fields", () => {
    assert.deepEqual(errorsOf({ ...base, details: "x".repeat(2001) }), ["details"]);
    assert.deepEqual(errorsOf({ ...base, company: "x".repeat(121) }), ["company"]);
  });
});

describe("field rules", () => {
  it("rejects letters in a mobile number", () => {
    assert.deepEqual(errorsOf({ ...base, mobile: "+917304185953FGFGHFGH" }), ["mobile"]);
    assert.deepEqual(errorsOf({ ...base, mobile: "98765abc43210" }), ["mobile"]);
  });

  it("accepts names and cities in any script and rejects digits or symbols", () => {
    for (const name of ["A. K. Patil", "Mary-Jane O'Neil", "आशा पाटील"]) {
      assert.ok(enquirySchema.safeParse({ ...base, name }).success, name);
    }
    for (const name of ["12345", "@@@@", "Asha99", "-."]) assert.deepEqual(errorsOf({ ...base, name }), ["name"], name);
    for (const city of ["Navi Mumbai", "Sector 62, Noida"]) assert.ok(enquirySchema.safeParse({ ...base, city }).success, city);
    for (const city of ["440033", "!!"]) assert.deepEqual(errorsOf({ ...base, city }), ["city"], city);
  });

  it("rejects incomplete email addresses", () => {
    for (const email of ["asha@example", "asha..p@example.com", "asha p@example.com"]) {
      assert.deepEqual(errorsOf({ ...base, email }), ["email"], email);
    }
  });

  it("counts a posted line break as one character", () => {
    assert.ok(enquirySchema.safeParse({ ...base, details: `${"x".repeat(1000)}\r\n${"x".repeat(999)}` }).success);
  });
});
