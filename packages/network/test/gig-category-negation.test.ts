import { expect, test } from "vitest";
import { parseGigPosting } from "../src/gigs.ts";

test("a negated gig category hint does not set the category", () => {
  expect(parseGigPosting("need a tutor in Brooklyn, no bartending, $50/hr").category).toBe("tutoring");
  expect(parseGigPosting("need a bartender in Brooklyn, no moving help, $50/hr").category).toBe("event_staff");
  expect(parseGigPosting("need a mover in Brooklyn, no need for bartending, $50/hr").category).toBe("labor_moving");
});

test("a stated gig category is unchanged", () => {
  expect(parseGigPosting("need a bartender in Brooklyn, $50/hr").category).toBe("event_staff");
  expect(parseGigPosting("need a tutor in Brooklyn, $50/hr").category).toBe("tutoring");
});
