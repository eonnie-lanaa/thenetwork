import { expect, test } from "vitest";
import { parseGigPosting } from "../src/gigs.ts";

test("the first mentioned area is the gig area", () => {
  expect(parseGigPosting("need a mover in Queens, Brooklyn preferred, $50/hr").area).toBe("queens");
  expect(parseGigPosting("need a mover in the Bronx, Manhattan preferred, $50/hr").area).toBe("bronx");
  expect(parseGigPosting("need a mover, not in Brooklyn, in Queens, $50/hr").area).toBe("queens");
});

test("a single mentioned gig area is unchanged", () => {
  expect(parseGigPosting("need a mover in Brooklyn, $50/hr")).toMatchObject({ area: "brooklyn", city: "nyc" });
  expect(parseGigPosting("need a mover in Queens, $50/hr")).toMatchObject({ area: "queens", city: "nyc" });
});
