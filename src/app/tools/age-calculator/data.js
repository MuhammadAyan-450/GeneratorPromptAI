// Shared data + pure date logic for the Age Calculator.
//
// Everything works on calendar dates ({ y, m, d }) and whole-day numbers in UTC,
// never on local-time Date objects. That makes results identical in every
// timezone and immune to daylight-saving shifts.
//
// Conventions (also explained on the page):
//  * Age in months/days: add whole months to the birth date, clamping to the last
//    day of a shorter month (born Jan 31 -> Feb 28 counts as one month).
//  * Leap-day births (Feb 29): in common years the birthday falls on March 1.

export const MIN_YEAR = 1900;

export const FAQS = [
  {
    q: "How do I calculate my exact age in years, months and days?",
    a: "Enter your date of birth and the calculator counts full years first, then full months, then the leftover days. For example, someone born on January 15, 1990 is 35 years, 5 months and 25 days old on July 10, 2025: 35 birthdays have passed, 5 more monthly anniversaries (to June 15), and 25 days since June 15.",
  },
  {
    q: "How many days old am I?",
    a: "The “Days lived” result counts every calendar day between your birth date and the date you are measuring to. As a rough guide, each year adds 365 days, plus one extra day for each leap day that has passed, so a 30-year-old has lived about 10,957 or 10,958 days.",
  },
  {
    q: "How do I find out how many days are left until my birthday?",
    a: "The “Next birthday” card shows the number of days left and the weekday it falls on. If today is your birthday, the card says so instead of counting to next year.",
  },
  {
    q: "Can I find my age on a specific date, not just today?",
    a: "Yes. Use the “Age on this date” field to measure from your birth date to any other date, past or future. This is useful for school entry cut-offs, eligibility deadlines, forms that ask for your age on a given day, or family history.",
  },
  {
    q: "How does the calculator treat people born on February 29?",
    a: "In years that are not leap years, the calculator treats the birthday as March 1, so a person born on February 29, 2000 turns 25 on March 1, 2025. Some countries and organizations use February 28 instead, so for legal or official purposes check the rule that applies to you.",
  },
  {
    q: "Why does my number of days differ from what I expected?",
    a: "Months have different lengths, so “one month later” is not always the same number of days. If you were born on the 31st, the calculator treats the last day of a shorter month as your monthly anniversary (born January 31, the anniversary in February is February 28 or 29). Counting leftover days from there can differ by a day or two from other tools that use another convention.",
  },
  {
    q: "Are the hours and minutes exact?",
    a: "They are approximate. The calculator counts from midnight at the start of your birth date because it does not know your time of birth. When you measure to today, it also adds the hours and minutes that have passed so far today.",
  },
  {
    q: "How accurate is the zodiac sign?",
    a: "It uses the commonly published date ranges for the Sun sign. People born on the first or last day of a sign (the “cusp”) may find different sources assign a different sign, because the exact change moment varies slightly from year to year. It is included for fun and has no scientific basis.",
  },
  {
    q: "Is my date of birth stored or sent anywhere?",
    a: "No. The calculation runs in your browser and the dates you enter are not sent to our servers. See the Privacy Policy for how cookies and ads work on the site in general.",
  },
];

export const RELATED = [
  { slug: "time-zone-converter", name: "Time Zone Converter", desc: "Convert a date and time between time zones.", emoji: "🌍" },
  { slug: "unix-timestamp", name: "Unix Timestamp Converter", desc: "Convert dates to and from Unix timestamps.", emoji: "🕐" },
  { slug: "percentage-calculator", name: "Percentage Calculator", desc: "Work out percentages, increases and decreases.", emoji: "%" },
  { slug: "proportion-calculator", name: "Proportion Calculator", desc: "Solve ratio and proportion problems.", emoji: "⚖️" },
];

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const isLeap = (y) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
const dim = (y, m) => [31, isLeap(y) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1];

/** Whole-day number for a calendar date (timezone independent). */
export const dayNumber = ({ y, m, d }) => Math.round(Date.UTC(y, m - 1, d) / 86400000);
const fromDayNumber = (n) => {
  const dt = new Date(n * 86400000);
  return { y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate() };
};

export function parseDate(str) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str || "");
  if (!match) return null;
  const y = Number(match[1]);
  const m = Number(match[2]);
  const d = Number(match[3]);
  if (m < 1 || m > 12 || d < 1 || d > dim(y, m)) return null;
  return { y, m, d };
}

export const toDateString = ({ y, m, d }) =>
  `${String(y).padStart(4, "0")}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

export const formatDate = (date, withWeekday = false) => {
  const base = `${MONTHS[date.m - 1]} ${date.d}, ${date.y}`;
  return withWeekday ? `${weekdayOf(date)}, ${base}` : base;
};

export const weekdayOf = (date) => WEEKDAYS[new Date(Date.UTC(date.y, date.m - 1, date.d)).getUTCDay()];

/** The date k whole months after birth (clamped; leap-day babies get March 1 in common years). */
function anniversary(b, k) {
  const total = b.m - 1 + k;
  const y = b.y + Math.floor(total / 12);
  const m = (total % 12) + 1;
  if (b.m === 2 && b.d === 29 && m === 2 && !isLeap(y)) return { y, m: 3, d: 1 };
  return { y, m, d: Math.min(b.d, dim(y, m)) };
}

export function getZodiac(m, d) {
  const sign =
    (m === 3 && d >= 21) || (m === 4 && d <= 19) ? ["Aries", "♈"]
    : (m === 4 && d >= 20) || (m === 5 && d <= 20) ? ["Taurus", "♉"]
    : (m === 5 && d >= 21) || (m === 6 && d <= 20) ? ["Gemini", "♊"]
    : (m === 6 && d >= 21) || (m === 7 && d <= 22) ? ["Cancer", "♋"]
    : (m === 7 && d >= 23) || (m === 8 && d <= 22) ? ["Leo", "♌"]
    : (m === 8 && d >= 23) || (m === 9 && d <= 22) ? ["Virgo", "♍"]
    : (m === 9 && d >= 23) || (m === 10 && d <= 22) ? ["Libra", "♎"]
    : (m === 10 && d >= 23) || (m === 11 && d <= 21) ? ["Scorpio", "♏"]
    : (m === 11 && d >= 22) || (m === 12 && d <= 21) ? ["Sagittarius", "♐"]
    : (m === 12 && d >= 22) || (m === 1 && d <= 19) ? ["Capricorn", "♑"]
    : (m === 1 && d >= 20) || (m === 2 && d <= 18) ? ["Aquarius", "♒"]
    : ["Pisces", "♓"];
  return { name: sign[0], symbol: sign[1] };
}

/**
 * birth / asOf: "YYYY-MM-DD" strings. todayStr: today's local date as "YYYY-MM-DD"
 * (passed in so tests are deterministic). minutesIntoToday: minutes elapsed today
 * (only used when asOf is today).
 */
export function calculateAge({ birth, asOf, todayStr, minutesIntoToday = 0 }) {
  if (!birth) return { status: "empty" };
  const b = parseDate(birth);
  if (!b) return { status: "error", error: "Enter a valid date of birth." };
  if (b.y < MIN_YEAR) return { status: "error", error: `Please enter a birth year of ${MIN_YEAR} or later.` };

  const today = parseDate(todayStr);
  const t = asOf ? parseDate(asOf) : today;
  if (!t) return { status: "error", error: "Enter a valid date for “Age on this date”." };
  if (!asOf && dayNumber(b) > dayNumber(t)) return { status: "error", error: "Birth date cannot be in the future." };
  if (dayNumber(b) > dayNumber(t)) return { status: "error", error: "The “Age on this date” cannot be before the date of birth." };

  // Whole months completed
  let months = (t.y - b.y) * 12 + (t.m - b.m);
  while (months > 0 && dayNumber(anniversary(b, months)) > dayNumber(t)) months--;
  const lastAnniversary = anniversary(b, months);
  const days = dayNumber(t) - dayNumber(lastAnniversary);

  const totalDays = dayNumber(t) - dayNumber(b);
  const isToday = !!today && dayNumber(t) === dayNumber(today);
  const extraMinutes = isToday ? minutesIntoToday : 0;
  const totalMinutes = totalDays * 1440 + extraMinutes;

  // Next birthday on or after t
  let nextYear = t.y;
  let next = anniversary(b, (nextYear - b.y) * 12);
  if (dayNumber(next) < dayNumber(t)) {
    nextYear += 1;
    next = anniversary(b, (nextYear - b.y) * 12);
  }
  const daysToNext = dayNumber(next) - dayNumber(t);

  // Next 1,000-day milestone
  const milestoneDays = Math.max(1000, Math.ceil(totalDays / 1000) * 1000);
  const milestoneDate = fromDayNumber(dayNumber(b) + milestoneDays);

  return {
    status: "ok",
    birth: b,
    asOf: t,
    years: Math.floor(months / 12),
    months: months % 12,
    days,
    totalMonths: months,
    totalDays,
    totalWeeks: Math.floor(totalDays / 7),
    weeksRemainderDays: totalDays % 7,
    totalHours: Math.floor(totalMinutes / 60),
    totalMinutes,
    approxTime: true,
    bornWeekday: weekdayOf(b),
    zodiac: getZodiac(b.m, b.d),
    isBirthdayToday: daysToNext === 0 && totalDays > 0,
    nextBirthday: { date: next, inDays: daysToNext, turning: nextYear - b.y, weekday: weekdayOf(next) },
    milestone: { days: milestoneDays, date: milestoneDate, inDays: milestoneDays - totalDays },
    measuringToToday: isToday,
  };
}

export const formatNumber = (n) => Math.round(n).toLocaleString("en-US");