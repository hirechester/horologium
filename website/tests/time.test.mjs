import test from "node:test";
import assert from "node:assert/strict";
import { cityTime, previewInstant } from "../src/time.mjs";

test("all cities represent one instant, including the next date in Tokyo", () => {
  const instant = "2026-11-21T15:30:00Z";
  assert.deepEqual(cityTime(instant, "Europe/London"), {
    time: "15:30",
    date: "Sat, Nov 21",
    zone: "GMT",
  });
  assert.equal(cityTime(instant, "Asia/Tokyo").time, "00:30");
  assert.equal(cityTime(instant, "Asia/Tokyo").date, "Sun, Nov 22");
  assert.equal(cityTime(instant, "America/Los_Angeles").time, "07:30");
});

test("preview moves one instant through midnight in 30-minute steps without changing its base", () => {
  const base = new Date("2026-11-21T23:45:00Z");
  assert.equal(
    previewInstant(base, 1).toISOString(),
    "2026-11-22T00:15:00.000Z",
  );
  assert.equal(
    previewInstant(base, -24).toISOString(),
    "2026-11-21T11:45:00.000Z",
  );
  assert.equal(
    previewInstant(base, 24).toISOString(),
    "2026-11-22T11:45:00.000Z",
  );
  assert.equal(previewInstant(base, 0).getTime(), base.getTime());
  assert.equal(base.toISOString(), "2026-11-21T23:45:00.000Z");
});

test("US spring-forward skips the nonexistent hour", () => {
  const before = new Date("2026-03-08T09:30:00Z");
  assert.equal(cityTime(before, "America/Los_Angeles").time, "01:30");
  assert.equal(
    cityTime(previewInstant(before, 1), "America/Los_Angeles").time,
    "03:00",
  );
});

test("US fall-back repeats the hour with the correct zone", () => {
  const before = new Date("2026-11-01T08:30:00Z");
  assert.equal(cityTime(before, "America/Los_Angeles").zone, "PDT");
  const after = cityTime(previewInstant(before, 2), "America/Los_Angeles");
  assert.equal(after.time, "01:30");
  assert.equal(after.zone, "PST");
});

test("London and California independently apply their DST transition dates", () => {
  const instant = "2026-03-15T12:00:00Z";
  assert.equal(cityTime(instant, "Europe/London").time, "12:00");
  assert.equal(cityTime(instant, "America/Los_Angeles").time, "05:00");
});
