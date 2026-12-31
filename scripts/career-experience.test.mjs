import test from "node:test";
import assert from "node:assert/strict";
import { getCareerExperience } from "./career-experience.mjs";

test("January 1, 2027 in Kolkata is 9 years from January 2018", () => {
  assert.equal(getCareerExperience("2018-01", new Date("2027-01-01T00:00:00+05:30")).label, "9 years");
});

test("before Kolkata midnight the previous month is still shown", () => {
  assert.equal(getCareerExperience("2018-01", new Date("2026-12-31T18:29:59Z")).label, "8 years 11 months");
});

test("after Kolkata midnight the new month is reflected", () => {
  assert.equal(getCareerExperience("2018-01", new Date("2026-12-31T18:30:00Z")).label, "9 years");
});

test("February 2027 includes the completed extra month", () => {
  assert.equal(getCareerExperience("2018-01", new Date("2027-02-01T00:00:00+05:30")).label, "9 years 1 month");
});

test("December 2027 is 9 years 11 months", () => {
  assert.equal(getCareerExperience("2018-01", new Date("2027-12-01T00:00:00+05:30")).label, "9 years 11 months");
});

test("January 2028 advances to 10 years", () => {
  assert.equal(getCareerExperience("2018-01", new Date("2028-01-01T00:00:00+05:30")).label, "10 years");
});

test("invalid start month is rejected", () => {
  assert.throws(() => getCareerExperience("2018-13", new Date("2027-01-01T00:00:00+05:30")), TypeError);
});

test("invalid time zone is rejected", () => {
  assert.throws(() => getCareerExperience("2018-01", new Date("2027-01-01T00:00:00Z"), "Not/AZone"), RangeError);
});
