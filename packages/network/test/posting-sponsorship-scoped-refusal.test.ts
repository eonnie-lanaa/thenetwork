import { expect, test } from "vitest";
import { parsePosting } from "../src/jobs.ts";

test("a sponsorship refusal scoped to another group does not override an offer", () => {
  expect(parsePosting("hiring a data analyst, $90k-$120k, remote, sponsorship available, no sponsorship for interns").sponsors).toBe(true);
  expect(parsePosting("hiring a data analyst, $90k-$120k, remote, no sponsorship for contractors, sponsorship available for this role").sponsors).toBe(true);
});

test("a general sponsorship refusal or offer is unchanged", () => {
  expect(parsePosting("hiring a data analyst, $90k-$120k, remote, no sponsorship available").sponsors).toBe(false);
  expect(parsePosting("hiring a data analyst, $90k-$120k, remote, sponsorship available").sponsors).toBe(true);
});
