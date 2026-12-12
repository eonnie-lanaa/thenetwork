import { expect, test } from "vitest";
import { parsePosting } from "../src/jobs.ts";

const base = "We're hiring a data analyst, $90k-$120k, remote, ";

test("a skill stated as not required is not saved as a must-have", () => {
  expect(parsePosting(base + "must have SQL, no Python required").must).toEqual([{ skill: "sql", level: 2 }]);
  expect(parsePosting(base + "must have SQL, Python not required").must).toEqual([{ skill: "sql", level: 2 }]);
  expect(parsePosting(base + "must have SQL, no Python").must).toEqual([{ skill: "sql", level: 2 }]);
  expect(parsePosting(base + "must have SQL and Python, no experience needed").must).toEqual([
    { skill: "sql", level: 2 },
    { skill: "python", level: 2 },
  ]);
});

test("stated must and nice skills are unchanged", () => {
  expect(parsePosting(base + "must have SQL, Python").must).toEqual([
    { skill: "sql", level: 2 },
    { skill: "python", level: 2 },
  ]);
  expect(parsePosting(base + "must have SQL. Nice to have: Python").nice).toEqual(["python"]);
});
