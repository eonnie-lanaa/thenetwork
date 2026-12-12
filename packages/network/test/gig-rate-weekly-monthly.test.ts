import { expect, test } from "vitest";
import { parseGigPosting } from "../src/gigs.ts";

test("a weekly or monthly gig rate is not saved as a fixed rate", () => {
  const weekly = parseGigPosting("need a cleaner in Brooklyn, $200 per week");
  expect(weekly.rateUnit).toBeUndefined();
  expect(weekly.rateMinCents).toBeUndefined();
  expect(weekly.rateConflict).toBe(true);
  const monthly = parseGigPosting("need a cleaner in Brooklyn, $800/month");
  expect(monthly.rateUnit).toBeUndefined();
  expect(monthly.rateConflict).toBe(true);
});

test("hourly, daily and fixed gig rates are unchanged", () => {
  expect(parseGigPosting("need a cleaner in Brooklyn, $25/hr")).toMatchObject({ rateUnit: "hourly", rateMinCents: 2500 });
  expect(parseGigPosting("need a cleaner in Brooklyn, $200 per day")).toMatchObject({ rateUnit: "daily", rateMinCents: 20000 });
  expect(parseGigPosting("need a cleaner in Brooklyn, $200 fixed")).toMatchObject({ rateUnit: "fixed", rateMinCents: 20000 });
});
