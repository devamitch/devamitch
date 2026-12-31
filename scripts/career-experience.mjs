/**
 * Month-precision experience calculation.
 *
 * The confirmed career start is January 2018. The exact day in January has
 * not been specified, so calculate using calendar months rather than inventing
 * a day. Example: January 2027 = 9 years; February 2027 = 9 years 1 month.
 */
export function getCareerExperience(startMonth, now = new Date()) {
  if (typeof startMonth !== "string" || !/^\d{4}-(0[1-9]|1[0-2])$/.test(startMonth)) {
    throw new TypeError('startMonth must use YYYY-MM format, e.g. "2018-01".');
  }
  if (!(now instanceof Date) || Number.isNaN(now.getTime())) {
    throw new TypeError("now must be a valid Date.");
  }

  const [startYear, startMonthNumber] = startMonth.split("-").map(Number);
  const startIndex = startYear * 12 + (startMonthNumber - 1);
  const currentIndex = now.getUTCFullYear() * 12 + now.getUTCMonth();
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
    years,
    months,
    totalMonths,
    label,
    sentence: `${label} of professional experience`,
  };
}
