"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Copy,
  RefreshCw,
  Calendar,
  Home,
  ChevronDown,
  FileText,
  Heart,
  Briefcase,
  Clock,
  ArrowRight,
} from "lucide-react";
import {
  MIN_YEAR,
  FAQS,
  RELATED,
  calculateAge,
  formatDate,
  formatNumber,
  toDateString,
} from "./data";

const inputClass =
  "w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent text-gray-800 bg-white";

const plural = (n, word) => `${formatNumber(n)} ${word}${n === 1 ? "" : "s"}`;

// Worked examples: fixed "as of" dates so the numbers never change.
const EXAMPLES = [
  { title: "A standard case", birth: "1990-01-15", asOf: "2025-07-10", note: "35 birthdays have passed (the last on January 15, 2025). Then 5 monthly anniversaries up to June 15, and 25 days after that." },
  { title: "A leap-day birthday", birth: "2000-02-29", asOf: "2025-07-10", note: "In 2025 there is no February 29, so the birthday counts as March 1. After that come 4 more monthly anniversaries (to June 29) and 11 days." },
  { title: "Crossing a new year", birth: "2010-12-28", asOf: "2025-01-05", note: "The December 28, 2024 birthday has already passed, so the age is 14 years plus the 8 days from December 28 to January 5." },
  { title: "A month-end birthday", birth: "2000-01-31", asOf: "2023-03-01", note: "February is shorter, so the monthly anniversary lands on February 28. March 1 is one day after that, giving 1 month and 1 day." },
];

export default function AgeCalculator() {
  const [birth, setBirth] = useState("");
  const [asOf, setAsOf] = useState("");
  const [now, setNow] = useState(null); // set after mount so server and browser HTML match
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    const tick = () => {
      const d = new Date();
      setNow({
        todayStr: toDateString({ y: d.getFullYear(), m: d.getMonth() + 1, d: d.getDate() }),
        minutes: d.getHours() * 60 + d.getMinutes(),
      });
    };
    tick();
    const id = setInterval(tick, 60000);
    return () => clearInterval(id);
  }, []);

  const result = useMemo(() => {
    if (!now) return { status: "empty" };
    return calculateAge({ birth, asOf, todayStr: now.todayStr, minutesIntoToday: now.minutes });
  }, [birth, asOf, now]);

  const reset = () => {
    setBirth("");
    setAsOf("");
    setCopied(false);
  };

  const buildText = () => {
    if (result.status !== "ok") return "";
    const r = result;
    return [
      `Date of birth: ${formatDate(r.birth, true)}`,
      `Age on ${formatDate(r.asOf)}: ${plural(r.years, "year")}, ${plural(r.months, "month")}, ${plural(r.days, "day")}`,
      `Total days lived: ${formatNumber(r.totalDays)}`,
      `Total weeks: ${formatNumber(r.totalWeeks)} (+${r.weeksRemainderDays} days)`,
      `Total months: ${formatNumber(r.totalMonths)}`,
      r.isBirthdayToday
        ? "Birthday: it is a birthday."
        : `Next birthday: ${formatDate(r.nextBirthday.date, true)} (in ${plural(r.nextBirthday.inDays, "day")}, turning ${r.nextBirthday.turning})`,
      `Sun sign: ${r.zodiac.name}`,
    ].join("\n");
  };

  const copyResult = async () => {
    const text = buildText();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy your result:", text);
    }
  };

  const examples = EXAMPLES.map((e) => ({
    ...e,
    r: calculateAge({ birth: e.birth, asOf: e.asOf, todayStr: e.asOf }),
  }));

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Breadcrumb */}
      <div className="max-w-4xl mx-auto w-full px-4 pt-6">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-sm text-gray-500">
            <li>
              <Link href="/" className="inline-flex items-center gap-1.5 hover:text-sky-600 transition-colors">
                <Home size={14} aria-hidden="true" /> Home
              </Link>
            </li>
            <li aria-hidden="true"><span className="text-gray-300">/</span></li>
            <li>
              <Link href="/pages/all-tools" className="hover:text-sky-600 transition-colors">
                All Tools
              </Link>
            </li>
            <li aria-hidden="true"><span className="text-gray-300">/</span></li>
            <li><span className="text-gray-900 font-semibold">Age Calculator</span></li>
          </ol>
        </nav>
      </div>

      <div className="flex-grow max-w-4xl mx-auto w-full px-4 pb-20">
        {/* Hero */}
        <header className="text-center mb-10 mt-4">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-sky-100 mb-4">
            <Calendar className="text-sky-600" size={28} aria-hidden="true" />
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-3">Age Calculator</h1>
          <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Enter a date of birth to get an exact age in years, months and days, the number of days lived, a countdown to
            the next birthday, and the age on any other date. It is free, needs no signup, and your dates stay in your
            browser.
          </p>
          <p className="text-xs text-gray-400 mt-3">
            Built and maintained by Muhammad Ayan · Last reviewed December 1, 2026
          </p>
        </header>

        {/* Calculator */}
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 md:p-10 mb-8">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="dob" className="block text-sm font-semibold text-gray-700 mb-2">
                Date of birth
              </label>
              <input
                id="dob"
                type="date"
                value={birth}
                min={`${MIN_YEAR}-01-01`}
                max={now?.todayStr}
                onChange={(e) => setBirth(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="asof" className="block text-sm font-semibold text-gray-700 mb-2">
                Age on this date <span className="text-gray-400 font-normal">(optional, default today)</span>
              </label>
              <input
                id="asof"
                type="date"
                value={asOf}
                min={birth || `${MIN_YEAR}-01-01`}
                onChange={(e) => setAsOf(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div className="mt-4">
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-2 bg-white border-2 border-sky-200 text-sky-700 hover:bg-sky-50 font-semibold px-5 py-2.5 rounded-xl transition-all"
            >
              <RefreshCw size={15} aria-hidden="true" /> Reset
            </button>
          </div>

          <div aria-live="polite" className="mt-6">
            {result.status === "error" && (
              <p role="alert" className="text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm font-medium">
                {result.error}
              </p>
            )}

            {result.status === "empty" && (
              <p className="text-sm text-gray-500 text-center border border-dashed border-gray-300 rounded-2xl py-8 px-4">
                Choose a date of birth to see the result. It updates as you change the dates.
              </p>
            )}

            {result.status === "ok" && (
              <div>
                <div className="text-center py-8 bg-sky-50 rounded-2xl mb-6">
                  <h2 className="text-sm font-medium text-sky-600 uppercase tracking-widest mb-2">
                    {result.measuringToToday ? "Your exact age today" : `Exact age on ${formatDate(result.asOf)}`}
                  </h2>
                  <p className="text-6xl font-bold text-sky-600">
                    {result.years}
                    <span className="text-2xl font-medium text-sky-500 ml-2">{result.years === 1 ? "year" : "years"}</span>
                  </p>
                  <p className="text-xl text-gray-700 mt-2">
                    {plural(result.months, "month")} and {plural(result.days, "day")}
                  </p>
                  <p className="text-gray-600 mt-3">
                    Born on a <strong>{result.bornWeekday}</strong> · Sun sign{" "}
                    <strong>{result.zodiac.name} {result.zodiac.symbol}</strong>
                  </p>
                </div>

                {result.isBirthdayToday && (
                  <p className="text-center text-green-800 bg-green-50 border border-green-200 rounded-xl px-4 py-3 mb-6 font-semibold">
                    {result.measuringToToday
                      ? `🎉 Happy birthday! Today you turn ${result.nextBirthday.turning}.`
                      : "🎂 That date is a birthday."}
                  </p>
                )}

                <dl className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
                  {[
                    { label: "Days lived", value: formatNumber(result.totalDays) },
                    { label: "Weeks lived", value: `${formatNumber(result.totalWeeks)}${result.weeksRemainderDays ? ` + ${result.weeksRemainderDays}d` : ""}` },
                    { label: "Months lived", value: formatNumber(result.totalMonths) },
                    { label: "Hours (approx.)", value: formatNumber(result.totalHours) },
                    { label: "Minutes (approx.)", value: formatNumber(result.totalMinutes) },
                    {
                      label: "Next birthday",
                      value: result.isBirthdayToday ? "Today" : plural(result.nextBirthday.inDays, "day"),
                    },
                  ].map((item) => (
                    <div key={item.label} className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-center">
                      <dd className="text-lg font-bold text-gray-800">{item.value}</dd>
                      <dt className="text-xs text-gray-500 mt-0.5">{item.label}</dt>
                    </div>
                  ))}
                </dl>

                <div className="grid md:grid-cols-2 gap-3 mb-6 text-sm text-gray-700">
                  {!result.isBirthdayToday && (
                    <p className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
                      🎂 <strong>Next birthday:</strong> {formatDate(result.nextBirthday.date, true)}, turning{" "}
                      {result.nextBirthday.turning}.
                    </p>
                  )}
                  <p className="bg-violet-50 border border-violet-200 rounded-xl px-4 py-3">
                    ⭐ <strong>Next 1,000-day milestone:</strong> day {formatNumber(result.milestone.days)} on{" "}
                    {formatDate(result.milestone.date, true)}
                    {result.milestone.inDays > 0 ? ` (in ${plural(result.milestone.inDays, "day")})` : " (that is the date you chose)"}.
                  </p>
                </div>

                <p className="text-xs text-gray-500 mb-4">
                  Hours and minutes are approximate: they are counted from midnight at the start of the birth date
                  because the time of birth is not known.
                </p>

                <button
                  type="button"
                  onClick={copyResult}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-sm font-semibold transition-all"
                >
                  <Copy size={15} aria-hidden="true" /> {copied ? "Copied!" : "Copy result"}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* How it counts */}
        <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-10 mb-8" aria-labelledby="how-heading">
          <h2 id="how-heading" className="text-2xl font-bold text-gray-900 mb-3">How the age is counted</h2>
          <p className="text-gray-600 leading-relaxed mb-5">
            Subtracting the birth year from the current year only works if the birthday has already happened this year,
            and counting days gets awkward because months have 28, 29, 30 or 31 days. The calculator avoids both
            problems by counting in this order:
          </p>
          <ol className="space-y-4 mb-6">
            {[
              ["Whole years and months", "It finds the largest number of full months that fit between the birth date and the chosen date. Years are those months ÷ 12, and the remainder is the months figure."],
              ["Leftover days", "It then counts the calendar days from the last monthly anniversary to the chosen date."],
              ["Short months", "If you were born on the 29th, 30th or 31st, a shorter month’s anniversary falls on its last day. Born January 31, the February anniversary is February 28 (or 29 in a leap year)."],
              ["Leap-day births", "In years without a February 29, a February 29 birthday is counted on March 1."],
              ["Days, weeks and months lived", "These are exact counts of calendar days between the two dates, so they are not affected by time zones or daylight saving."],
            ].map(([t, d], i) => (
              <li key={t} className="flex items-start gap-4">
                <span className="w-8 h-8 bg-sky-100 text-sky-700 rounded-lg flex items-center justify-center text-sm font-bold shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm mb-1">{t}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{d}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="text-gray-600 text-sm leading-relaxed">
            Other age calculators may use a slightly different convention for month-ends, so their leftover days can
            differ by a day or two in those cases. The years figure is the same everywhere.
          </p>
        </section>

        {/* Examples */}
        <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-10 mb-8" aria-labelledby="examples-heading">
          <h2 id="examples-heading" className="text-2xl font-bold text-gray-900 mb-3">Worked examples</h2>
          <p className="text-gray-600 text-sm leading-relaxed mb-5">
            Each example uses a fixed date, so you can check the result yourself.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {examples.map((e) => (
              <div key={e.title} className="bg-gray-50 border border-gray-100 rounded-xl p-5">
                <h3 className="font-bold text-gray-900 text-sm mb-2">{e.title}</h3>
                <p className="text-xs text-gray-500 mb-2">
                  Born {formatDate(e.r.birth)}; measured on {formatDate(e.r.asOf)}
                </p>
                <p className="text-lg font-bold text-green-700 mb-2">
                  {plural(e.r.years, "year")}, {plural(e.r.months, "month")}, {plural(e.r.days, "day")}
                </p>
                <p className="text-xs text-gray-600 leading-relaxed mb-2">{e.note}</p>
                <p className="text-xs text-gray-500">
                  Days lived: {formatNumber(e.r.totalDays)} · Born on a {e.r.bornWeekday}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Leap years */}
        <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-10 mb-8" aria-labelledby="leap-heading">
          <h2 id="leap-heading" className="text-2xl font-bold text-gray-900 mb-3">Born on February 29?</h2>
          <div className="text-gray-600 leading-relaxed space-y-4 text-[15px]">
            <p>
              A real February 29 only exists in leap years, which is why a leap-day baby has a “true” birthday once
              every four years. Someone born on February 29, 2000 has had six of them so far: in 2004, 2008, 2012,
              2016, 2020 and 2024. That does not make them six years old. On March 1, 2025 they are 25.
            </p>
            <p>
              This calculator counts March 1 as the birthday in common years. Some countries and organizations count
              February 28 instead, and the rule can matter for things like driving licences, voting and pension dates.
              If an official deadline depends on your exact birthday, check the rule set by the authority involved.
            </p>
            <p>
              Leap years are every year divisible by 4, except century years that are not divisible by 400, so 2000 was
              a leap year but 1900 and 2100 are not.
            </p>
          </div>
        </section>

        {/* Uses */}
        <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-10 mb-8" aria-labelledby="uses-heading">
          <h2 id="uses-heading" className="text-2xl font-bold text-gray-900 mb-3">When an exact age is useful</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { icon: <FileText size={20} className="text-sky-600" aria-hidden="true" />, title: "Forms and applications", desc: "Some forms ask for your age on a particular date, such as the closing date of an application. Use the “Age on this date” field to get it." },
              { icon: <Heart size={20} className="text-red-500" aria-hidden="true" />, title: "Babies and young children", desc: "Parents and clinics often track age in months. The “Months lived” figure gives it directly." },
              { icon: <Briefcase size={20} className="text-amber-600" aria-hidden="true" />, title: "Eligibility cut-offs", desc: "School entry, sports age groups and job or benefit rules often depend on age on a set date. Check the exact rule with the organization, then use the calculator to see where you fall." },
              { icon: <Clock size={20} className="text-violet-600" aria-hidden="true" />, title: "Milestones and family history", desc: "Count down to your next birthday or 10,000th day, or work out how old a relative or historical figure was on a given date." },
            ].map((u) => (
              <div key={u.title} className="bg-gray-50 border border-gray-100 rounded-xl p-5">
                <div className="mb-2">{u.icon}</div>
                <h3 className="font-bold text-gray-900 text-sm mb-1.5">{u.title}</h3>
                <p className="text-gray-600 text-xs leading-relaxed">{u.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-gray-500 text-xs leading-relaxed mt-4">
            The calculator is a convenience, not an official record. For legal, medical or immigration purposes, rely on
            your official documents.
          </p>
        </section>

        {/* FAQ */}
        <section className="mb-10" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Frequently asked questions
          </h2>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <div key={faq.q} className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    aria-expanded={openFaq === i}
                    aria-controls={`faq-panel-${i}`}
                    className="w-full flex justify-between items-center text-left p-5 hover:bg-gray-50 transition-colors"
                  >
                    <span className="text-sm md:text-base font-bold text-gray-900 pr-4">{faq.q}</span>
                    <ChevronDown
                      size={22}
                      aria-hidden="true"
                      className={`text-gray-400 shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`}
                    />
                  </button>
                </h3>
                <div id={`faq-panel-${i}`} role="region" hidden={openFaq !== i}>
                  <p className="px-5 pb-5 text-gray-600 text-sm leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Related */}
        <section className="mb-8" aria-labelledby="related-heading">
          <h2 id="related-heading" className="text-xl font-bold text-gray-900 mb-5">Related tools</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {RELATED.map((tool) => (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                className="group bg-white border border-gray-200 rounded-2xl p-5 hover:shadow-lg hover:border-sky-300 transition-all"
              >
                <span className="text-2xl block mb-2" aria-hidden="true">{tool.emoji}</span>
                <h3 className="font-semibold text-gray-900 text-sm group-hover:text-sky-700 transition-colors mb-1">
                  {tool.name}
                </h3>
                <p className="text-gray-600 text-xs leading-relaxed">{tool.desc}</p>
                <span className="inline-flex items-center gap-1 mt-3 text-sky-600 text-xs font-semibold group-hover:gap-2 transition-all">
                  Open tool <ArrowRight size={12} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <p className="text-xs text-gray-500 text-center">
          Read our <Link href="/terms-of-service#estimates" className="underline">terms</Link> and{" "}
          <Link href="/privacy-policy" className="underline">privacy policy</Link>.
        </p>
      </div>
    </div>
  );
}