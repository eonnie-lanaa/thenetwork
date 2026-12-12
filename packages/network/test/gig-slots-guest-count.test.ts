import { expect, test } from "vitest";
import { parseGigPosting } from "../src/gigs.ts";

test("a guest count is not the gig slot count", () => {
  expect(parseGigPosting("need a bartender in Brooklyn for 20 people, $50/hr").slots).toBeUndefined();
  expect(parseGigPosting("need a bartender in Brooklyn for a party of twenty people, $50/hr").slots).toBeUndefined();
  expect(parseGigPosting("need a caterer in Brooklyn serving 50 people, $40/hr").slots).toBeUndefined();
});

test("a stated people headcount still reads as slots", () => {
  expect(parseGigPosting("need 20 people to move furniture in Brooklyn, $30/hr").slots).toBe(20);
  expect(parseGigPosting("looking for 3 people to help move in Brooklyn, $30/hr").slots).toBe(3);
  expect(parseGigPosting("need 2 movers in Brooklyn for 20 people, $30/hr").slots).toBe(2);
});
