/**
 * Month-precision experience calculation.
 *
 * Source of truth: January 2018, Asia/Kolkata.
 * Use an explicit time zone so the displayed duration does not differ for
 * visitors in other time zones or at UTC/Kolkata month boundaries.
 */
export function getCareerExperience(startMonth, now = new Date(), timeZone = "Asia/Kolkata") {
  if (typeof startMonth !== "string" || !/^\\d{4}-(0[1-9]|1[0-2])$/.test(startMonth)) {
    throw new TypeError('startMonth must use YYYY-MM format, e.g. "2018-01".');
  }
  if (!(now instanceof Date) || Number.isNaN(now.getTime())) {
    throw new TypeError("now must be a valid Date.");
  }
  if (typeof timeZone !== "string" || timeZone.trim() === "") {
    throw new TypeError("timeZone must be a valid IANA time-zone name.");
  }

  let parts;
  try {
    parts = new Intl.DateTimeFormat("en", {
      timeZone,
      year: "numeric",
      month: "2-digit",
    }).formatToParts(now);
  } catch {
    throw new RangeError(`Invalid timeZone: ${timeZone}`);
  }

  const currentYear = Number(parts.find((part) => part.type === "year")?.value);
  const currentMonth = Number(parts.find((part) => part.type === "month")?.value);
  const [startYear, startMonthNumber] = startMonth.split("-").map(Number);
  const startIndex = startYear * 12 + (startMonthNumber - 1);
  const currentIndex = currentYear * 12 + (currentMonth - 1);
  const totalMonths = Math.max(0, currentIndex - startIndex);

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const yearWord = years === 1 ? "year" : "years";
  const monthWord = months === 1 ? "month" : "months";

  const label = years === 0
    ? `${months} ${monthWord}`
    : months === 0
      ? `${years} ${yearWord}`
      : `${years} ${yearWord} ${months} ${monthWord}`;

  return {
    startMonth,
    timeZone,
    years,
    months,
    totalMonths,
    label,
    sentence: `${label} of professional experience`,
  };
}
