import test from "node:test";
import assert from "node:assert/strict";
import { getCareerExperience } from "./career-experience.mjs";

test("January 2027 is exactly 9 years from January 2018", () => {
  assert.equal(getCareerExperience("2018-01", new Date("2027-01-01T00:00:00Z")).label, "9 years");
});

test("February 2027 includes the completed extra month", () => {
  assert.equal(getCareerExperience("2018-01", new Date("2027-02-01T00:00:00Z")).label, "9 years 1 month");
});

test("December 2027 remains 9 years 11 months", () => {
  assert.equal(getCareerExperience("2018-01", new Date("2027-12-01T00:00:00Z")).label, "9 years 11 months");
});

test("January 2028 advances to 10 years", () => {
  assert.equal(getCareerExperience("2018-01", new Date("2028-01-01T00:00:00Z")).label, "10 years");
});

test("invalid start month is rejected", () => {
  assert.throws(() => getCareerExperience("2018-13", new Date("2027-01-01T00:00:00Z")), TypeError);
});
