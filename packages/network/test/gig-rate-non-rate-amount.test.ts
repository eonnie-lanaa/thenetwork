import { expect, test } from "vitest";
import { parseGigPosting } from "../src/gigs.ts";

test("a bonus or expense amount is not the gig rate", () => {
  expect(parseGigPosting("need a mover in Brooklyn, $100 bonus, $50/hr")).toMatchObject({ rateUnit: "hourly", rateMinCents: 5000 });
  expect(parseGigPosting("need a mover in Brooklyn, materials $100, pay $50/hr")).toMatchObject({ rateUnit: "hourly", rateMinCents: 5000 });
  expect(parseGigPosting("need a mover in Brooklyn, parking $30, pay $50/hr")).toMatchObject({ rateUnit: "hourly", rateMinCents: 5000 });
});

test("a stated gig rate is unchanged", () => {
  expect(parseGigPosting("need a mover in Brooklyn, $50/hr, $100 bonus")).toMatchObject({ rateUnit: "hourly", rateMinCents: 5000 });
  expect(parseGigPosting("need a mover in Brooklyn, $200 fixed")).toMatchObject({ rateUnit: "fixed", rateMinCents: 20000 });
});
