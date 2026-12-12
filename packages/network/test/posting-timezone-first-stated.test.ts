import { expect, test } from "vitest";
import { parsePosting } from "../src/jobs.ts";

test("the first stated timezone is the posting timezone", () => {
  expect(parsePosting("hiring a data analyst, remote, Pacific time preferred, Eastern team, $70k-$90k").timezone).toBe("America/Los_Angeles");
  expect(parsePosting("hiring a data analyst, remote, central time role, eastern candidates welcome, $70k-$90k").timezone).toBe("America/Chicago");
  expect(parsePosting("hiring a data analyst, remote, PT hours, ET team, $70k-$90k").timezone).toBe("America/Los_Angeles");
  expect(parsePosting("hiring a data analyst, remote, pt hours, ET team, $70k-$90k").timezone).toBe("America/Los_Angeles");
  expect(parsePosting("hiring a data analyst, remote, Ct hours, eastern team, $70k-$90k").timezone).toBe("America/Chicago");
});

test("a single stated timezone is unchanged", () => {
  expect(parsePosting("hiring a data analyst, remote, Eastern time, $70k-$90k").timezone).toBe("America/New_York");
  expect(parsePosting("hiring a data analyst, remote, Pacific time, $70k-$90k").timezone).toBe("America/Los_Angeles");
  expect(parsePosting("hiring a data analyst, remote, UTC, $70k-$90k").timezone).toBe("UTC");
});
