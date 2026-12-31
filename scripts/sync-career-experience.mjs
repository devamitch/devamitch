import { readFileSync, writeFileSync } from "node:fs";
import { getCareerExperience } from "./career-experience.mjs";

const profile = JSON.parse(readFileSync(new URL("../career-profile.json", import.meta.url), "utf8"));
const experience = getCareerExperience(profile.careerStartMonth);
const updates = [
  {
    path: new URL("../README.md", import.meta.url),
    marker: /<!-- CAREER_EXPERIENCE:START -->[\s\S]*?<!-- CAREER_EXPERIENCE:END -->/,
    value: experience.label,
  },
  {
    path: new URL("../assets/github-hero.svg", import.meta.url),
    marker: /<!-- CAREER_EXPERIENCE:START -->[\s\S]*?<!-- CAREER_EXPERIENCE:END -->/,
    value: experience.label.toUpperCase(),
  },
];

for (const item of updates) {
  const current = readFileSync(item.path, "utf8");
  const matches = current.match(item.marker);
  if (!matches || matches.length !== 1) {
    throw new Error(`Expected exactly one experience marker in ${item.path.pathname}`);
  }
  writeFileSync(item.path, current.replace(item.marker,
    `<!-- CAREER_EXPERIENCE:START -->${item.value}<!-- CAREER_EXPERIENCE:END -->`));
}

console.log(`Career experience updated: ${experience.sentence} (start: ${profile.careerStartLabel})`);
