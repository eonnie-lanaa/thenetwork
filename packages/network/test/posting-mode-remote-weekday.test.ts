import { expect, test } from "vitest";
import { parseGigPosting } from "../src/gigs.ts";
import { parsePosting } from "../src/jobs.ts";

test("a remote weekday does not override the stated hybrid or onsite mode", () => {
  expect(parsePosting("We're hiring a data analyst, hybrid in Brooklyn, remote on Fridays, $90k-$120k").mode).toBe("hybrid");
  expect(parsePosting("We're hiring a data analyst, onsite in Brooklyn, remote Fridays, $90k-$120k").mode).toBe("onsite");
  expect(parsePosting("We're hiring a data analyst, hybrid in Brooklyn, WFH on Mondays, $90k-$120k").mode).toBe("hybrid");
  expect(parseGigPosting("need a tutor in Brooklyn, onsite, remote Fridays, $60/hr").mode).toBe("onsite");
});

test("a plain remote statement still reads as remote", () => {
  expect(parsePosting("We're hiring a data analyst, remote, $90k-$120k").mode).toBe("remote");
  expect(parsePosting("We're hiring a data analyst, remote on Fridays, $90k-$120k").mode).toBe("remote");
  expect(parsePosting("We're hiring a data analyst, hybrid or remote, $90k-$120k").mode).toBe("remote");
  expect(parsePosting("We're hiring a data analyst, hybrid in Brooklyn, $90k-$120k").mode).toBe("hybrid");
});
