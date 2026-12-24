import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";

import { rateLimit, resetRateLimit } from "../src/lib/rate-limit.ts";

const MINUTE = 60 * 1000;

describe("rateLimit", () => {
  beforeEach(() => resetRateLimit());

  it("allows five submissions in ten minutes and blocks the sixth", () => {
    const start = 1_000_000;
    for (let i = 0; i < 5; i++) assert.equal(rateLimit("203.0.113.7", start + i * MINUTE).allowed, true);
    const blocked = rateLimit("203.0.113.7", start + 5 * MINUTE);
    assert.equal(blocked.allowed, false);
    assert.equal(blocked.retryAfterMinutes, 5);
  });

  it("allows submissions again once the window has passed", () => {
    const start = 1_000_000;
    for (let i = 0; i < 5; i++) rateLimit("203.0.113.8", start);
    assert.equal(rateLimit("203.0.113.8", start + 10 * MINUTE).allowed, true);
  });

  it("counts each address separately", () => {
    const start = 1_000_000;
    for (let i = 0; i < 5; i++) rateLimit("203.0.113.9", start);
    assert.equal(rateLimit("198.51.100.1", start).allowed, true);
  });
});
