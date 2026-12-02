"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Copy,
  RefreshCw,
  Home,
  ChevronDown,
  AlertTriangle,
  BookOpen,
  Target,
  Calendar,
  ArrowRight,
  Info,
} from "lucide-react";
import {
  EXAM,
  SECTIONS,
  CUTOFFS,
  COMPOSITE_MAX,
  BORDERLINE_MARGIN,
  DISTRIBUTION_2026,
  FAQS,
  RELATED,
  SITE_REVIEWED,
  calculateAPUSH,
} from "./data";

const EMPTY = { mcq: "", saq1: "", saq2: "", saq3: "", dbq: "", leq: "" };

const SCORE_STYLE = {
  5: "text-emerald-600",
  4: "text-blue-600",
  3: "text-yellow-600",
  2: "text-orange-600",
  1: "text-red-600",
};

const inputClass =
  "w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-gray-800 bg-white";

const fmt1 = (n) => (Math.round(n * 10) / 10).toFixed(1);
const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

function barColor(p) {
  if (p >= 80) return "bg-emerald-500";
  if (p >= 60) return "bg-blue-500";
  if (p >= 40) return "bg-yellow-500";
  return "bg-red-500";
}

const FIELD_DEFS = [
  { key: "mcq", label: "Multiple choice score", max: 55, hint: "Correct answers out of 55. No penalty for wrong answers.", ph: "e.g. 40" },
  { key: "saq1", label: "Short answer 1", max: 3, hint: "Out of 3 (parts a, b, c).", ph: "e.g. 2" },
  { key: "saq2", label: "Short answer 2", max: 3, hint: "Out of 3.", ph: "e.g. 2" },
  { key: "saq3", label: "Short answer 3", max: 3, hint: "Out of 3.", ph: "e.g. 2" },
  { key: "dbq", label: "DBQ score", max: 7, hint: "Document-based question, out of 7.", ph: "e.g. 4" },
  { key: "leq", label: "Long essay (LEQ) score", max: 6, hint: "Out of 6.", ph: "e.g. 4" },
];

const EXAMPLE = calculateAPUSH({ mcq: 40, saq1: 2, saq2: 2, saq3: 2, dbq: 4, leq: 4 });

function focusTips(r) {
  const tips = [];
  if (r.sectionPercent.mcq < 60)
    tips.push("Multiple choice is 40% of the score. Practice the stimulus-based sets under time, review every miss, and always answer every question since wrong answers cost nothing.");
  if (r.sectionPercent.saq < 60)
    tips.push("Each short-answer question is worth 3 points and all three are required, so there is no skipping a weaker period. Answer every part (a, b, c) with a specific piece of evidence.");
  if (r.sectionPercent.dbq < 60)
    tips.push("The DBQ is the biggest single item (25%), and each DBQ point is worth the most composite points. Work on a clear thesis, contextualization, using the documents as evidence, and sourcing.");
  if (r.sectionPercent.leq < 60)
    tips.push("For the required long essay, practice picking the developments you know best from a broad prompt, writing a defensible thesis, and backing every claim with specific evidence.");
  if (tips.length === 0)
    tips.push("You are above 60% in every section. Keep taking timed practice exams, review mistakes carefully, and aim for the DBQ and LEQ analysis points that separate a 4 from a 5.");
  return tips;
}

export default function APUSHScoreCalculator() {
  const [inputs, setInputs] = useState(EMPTY);
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const r = useMemo(() => calculateAPUSH(inputs), [inputs]);

  const setField = (key, value) => setInputs((prev) => ({ ...prev, [key]: value }));
  const reset = () => {
    setInputs(EMPTY);
    setCopied(false);
  };

  const buildText = () => {
    if (r.status !== "ok") return "";
    return [
      `APUSH Score Estimate (${EXAM.year} exam format, unofficial)`,
      "",
      `Composite: ${fmt1(r.composite)}/${COMPOSITE_MAX} (${Math.round(r.percentOfTotal)}%)`,
      `Estimated AP score: ${r.score} (${r.label})`,
      r.borderline ? `Borderline between ${r.borderline.between[0]} and ${r.borderline.between[1]}.` : "",
      "",
      `MCQ: ${r.raw.mcq}/55 → ${fmt1(r.weighted.mcq)} / ${SECTIONS.mcq.composite}`,
      `SAQ: ${r.raw.saq}/9 → ${fmt1(r.weighted.saq)} / ${SECTIONS.saq.composite}`,
      `DBQ: ${r.raw.dbq}/7 → ${fmt1(r.weighted.dbq)} / ${SECTIONS.dbq.composite}`,
      `LEQ: ${r.raw.leq}/6 → ${fmt1(r.weighted.leq)} / ${SECTIONS.leq.composite}`,
      "",
      "College Board does not publish composite cut-offs, so the 1–5 score is an estimate.",
    ].filter((l, i, a) => !(l === "" && a[i - 1] === "")).join("\n");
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

  const breakdownRows =
    r.status === "ok"
      ? [
          { key: "mcq", label: "Multiple choice", raw: r.raw.mcq, max: 55 },
          { key: "saq", label: "Short answer (3 questions)", raw: r.raw.saq, max: 9 },
          { key: "dbq", label: "DBQ", raw: r.raw.dbq, max: 7 },
          { key: "leq", label: "Long essay", raw: r.raw.leq, max: 6 },
        ]
      : [];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Breadcrumb */}
      <div className="max-w-4xl mx-auto w-full px-4 pt-6">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-sm text-gray-500">
            <li>
              <Link href="/" className="inline-flex items-center gap-1.5 hover:text-indigo-600 transition-colors">
                <Home size={14} aria-hidden="true" /> Home
              </Link>
            </li>
            <li aria-hidden="true"><span className="text-gray-300">/</span></li>
            <li>
              <Link href="/pages/all-tools" className="hover:text-indigo-600 transition-colors">All Tools</Link>
            </li>
            <li aria-hidden="true"><span className="text-gray-300">/</span></li>
            <li><span className="text-gray-900 font-semibold">APUSH Score Calculator</span></li>
          </ol>
        </nav>
      </div>

      <div className="flex-grow max-w-4xl mx-auto w-full px-4 pb-20">
        {/* Hero */}
        <header className="text-center mb-8 mt-4">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-100 mb-4">
            <BookOpen className="text-indigo-600" size={28} aria-hidden="true" />
          </div>
          <div className="block">
            <span className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
              <Calendar size={12} aria-hidden="true" /> Next exam: {EXAM.dateLabel} · {EXAM.digital}
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-3">
            APUSH Score Calculator ({EXAM.year} Exam Format)
          </h1>
          <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Enter your scores from a practice exam to estimate your AP US History score from 1 to 5. The calculator uses
            the official section weights and the updated 2027 free-response format, and it is free, with no signup.
          </p>
          <p className="text-xs text-gray-400 mt-3">
            Built and maintained by Muhammad Ayan · Facts checked against College Board pages on {SITE_REVIEWED}
          </p>
        </header>

        {/* 2027 changes */}
        <aside className="bg-indigo-50 border border-indigo-200 rounded-2xl p-5 mb-8 text-sm text-indigo-900 leading-relaxed" aria-label="2027 exam changes">
          <h2 className="font-bold mb-1 flex items-center gap-2">
            <Info size={16} aria-hidden="true" /> What is new for the {EXAM.year} exam
          </h2>
          <p>
            College Board updated the free-response questions starting with the May 2027 exam. All 3 short-answer
            questions are required and each includes a source, and the long essay is one required broad prompt instead of
            a choice of three. The multiple-choice section, the section weights (40% / 20% / 25% / 15%) and the scoring
            rubrics are unchanged, so this calculator works with the same maximums. Source:{" "}
            <a href={EXAM.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline font-medium">
              College Board, AP U.S. History exam page
            </a>
            .
          </p>
        </aside>

        {/* Calculator */}
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 md:p-10 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-1">Enter your practice exam scores</h2>
          <p className="text-sm text-gray-500 mb-5">Fill in all six boxes. The estimate updates as you type.</p>

          <div className="grid sm:grid-cols-2 gap-4">
            {FIELD_DEFS.map((f) => (
              <div key={f.key}>
                <label htmlFor={`f-${f.key}`} className="block text-sm font-semibold text-gray-700 mb-1.5">
                  {f.label} <span className="text-gray-400 font-normal">(0–{f.max})</span>
                </label>
                <input
                  id={`f-${f.key}`}
                  type="number"
                  inputMode="numeric"
                  min="0"
                  max={f.max}
                  step="1"
                  placeholder={f.ph}
                  value={inputs[f.key]}
                  onChange={(e) => setField(f.key, e.target.value)}
                  aria-describedby={`h-${f.key}`}
                  className={inputClass}
                />
                <p id={`h-${f.key}`} className="text-xs text-gray-500 mt-1">{f.hint}</p>
              </div>
            ))}
          </div>

          <div className="mt-5">
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-2 bg-white border-2 border-indigo-200 text-indigo-700 hover:bg-indigo-50 font-semibold px-5 py-2.5 rounded-xl transition-all"
            >
              <RefreshCw size={15} aria-hidden="true" /> Reset
            </button>
          </div>

          <div aria-live="polite" className="mt-6">
            {r.status === "error" && (
              <div role="alert" className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                <AlertTriangle size={16} className="text-red-600 mt-0.5 shrink-0" aria-hidden="true" />
                <p className="text-sm text-red-800">{r.error}</p>
              </div>
            )}

            {r.status === "empty" && (
              <p className="text-sm text-gray-500 text-center border border-dashed border-gray-300 rounded-2xl py-8 px-4">
                Enter your scores to see your estimated AP score.
              </p>
            )}

            {r.status === "incomplete" && (
              <p className="text-sm text-gray-700 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
                Still needed: {r.missing.join(", ")}. A blank box is not counted as zero, so please fill it in.
              </p>
            )}

            {r.status === "ok" && (
              <div>
                <div className="text-center py-8 bg-indigo-50 rounded-2xl mb-5">
                  <h3 className="text-sm text-gray-500 uppercase tracking-widest mb-2">Estimated AP score</h3>
                  <p className={`flex items-center justify-center gap-3 text-6xl font-bold ${SCORE_STYLE[r.score]}`}>
                    <Target size={36} aria-hidden="true" /> {r.score}
                  </p>
                  <p className="text-gray-700 mt-1">{r.label}</p>
                  <p className="text-xs text-gray-500 mt-2">
                    Composite {fmt1(r.composite)} / {COMPOSITE_MAX} ({Math.round(r.percentOfTotal)}% of total points)
                  </p>
                </div>

                {r.borderline && (
                  <p className="text-sm text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 mb-5">
                    <strong>Borderline:</strong> you are within about {BORDERLINE_MARGIN} points of the line between a{" "}
                    {r.borderline.between[0]} and a {r.borderline.between[1]}. College Board does not publish the cut-offs,
                    so the real result could go either way.
                  </p>
                )}

                <div className="space-y-4 mb-6">
                  {breakdownRows.map((row) => {
                    const pct = Math.round((row.raw / row.max) * 100);
                    return (
                      <div key={row.key}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="font-semibold text-gray-800">{row.label}</span>
                          <span className="text-gray-600">
                            {row.raw}/{row.max} → {fmt1(r.weighted[row.key])} of {SECTIONS[row.key].composite} pts
                          </span>
                        </div>
                        <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden" role="presentation">
                          <div className={`h-full rounded-full ${barColor(pct)}`} style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {r.higher && (
                  <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 mb-5 text-sm text-indigo-900">
                    <p className="font-semibold mb-1">
                      About {fmt1(r.pointsToNext)} composite points to reach an estimated {r.higher.score}.
                    </p>
                    {r.options.length > 0 ? (
                      <p>
                        Roughly equivalent to:{" "}
                        {r.options
                          .map((o) => `${plural(o.count, o.unit)} (${fmt1(o.perPoint)} composite pts each)`)
                          .join(", or ")}
                        .
                      </p>
                    ) : (
                      <p>That would take gains in more than one section.</p>
                    )}
                  </div>
                )}

                <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 mb-5">
                  <h3 className="font-semibold text-gray-900 mb-2 text-sm">What to focus on next</h3>
                  <ul className="space-y-2 text-sm text-gray-700 list-disc pl-5">
                    {focusTips(r).map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>

                <p className="text-xs text-gray-500 mb-4">
                  This is an unofficial estimate. College Board does not publish composite cut-offs, and they can change
                  from year to year.
                </p>

                <button
                  type="button"
                  onClick={copyResult}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold transition-all"
                >
                  <Copy size={15} aria-hidden="true" /> {copied ? "Copied!" : "Copy results"}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Exam format */}
        <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-10 mb-8" aria-labelledby="format-heading">
          <h2 id="format-heading" className="text-2xl font-bold text-gray-900 mb-3">
            AP US History exam format for {EXAM.year}
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed mb-4">
            The exam is on {EXAM.dateLabel} ({EXAM.session}) and is fully digital: you answer in the Bluebook app. Total
            testing time is {EXAM.totalTime}. Start times can differ by location, so check with your AP coordinator.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <caption className="sr-only">AP US History exam sections, timing and weights</caption>
              <thead>
                <tr className="text-xs uppercase text-gray-500 border-b border-gray-200">
                  <th className="py-2 pr-3 font-semibold">Section</th>
                  <th className="py-2 pr-3 font-semibold">Questions</th>
                  <th className="py-2 pr-3 font-semibold">Time</th>
                  <th className="py-2 pr-3 font-semibold">Weight</th>
                  <th className="py-2 font-semibold">Composite pts</th>
                </tr>
              </thead>
              <tbody>
                {Object.values(SECTIONS).map((s) => (
                  <tr key={s.label} className="border-b border-gray-100 text-gray-700 align-top">
                    <td className="py-2.5 pr-3 font-semibold text-gray-900">{s.label}</td>
                    <td className="py-2.5 pr-3">{s.questions}</td>
                    <td className="py-2.5 pr-3">{s.time}</td>
                    <td className="py-2.5 pr-3">{s.weight}%</td>
                    <td className="py-2.5">{s.composite}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-gray-500 text-xs mt-3">
            Source:{" "}
            <a href={EXAM.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline">
              College Board AP Central
            </a>
            . The composite points column is this calculator’s 130-point scale (each weight × 130).
          </p>
        </section>

        {/* How scoring works */}
        <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-10 mb-8" aria-labelledby="how-heading">
          <h2 id="how-heading" className="text-2xl font-bold text-gray-900 mb-3">How the score is calculated</h2>
          <p className="text-gray-600 text-sm leading-relaxed mb-4">
            Each section is scaled by its weight, then the four results are added into a composite out of {COMPOSITE_MAX}.
            That composite is then compared with estimated cut-offs to give a 1–5 score.
          </p>
          <code className="block bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm font-mono text-indigo-700 whitespace-pre-wrap mb-5">
            {`Composite = (MCQ ÷ 55 × 52) + (SAQ total ÷ 9 × 26) + (DBQ ÷ 7 × 32.5) + (LEQ ÷ 6 × 19.5)`}
          </code>
          {EXAMPLE.status === "ok" && (
            <div className="bg-gray-50 border border-gray-100 rounded-xl p-5 mb-5">
              <h3 className="font-bold text-gray-900 text-sm mb-2">Worked example</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                A student gets 40/55 on multiple choice, 2 + 2 + 2 = 6/9 on short answer, 4/7 on the DBQ and 4/6 on the
                long essay. That is {fmt1(EXAMPLE.weighted.mcq)} + {fmt1(EXAMPLE.weighted.saq)} +{" "}
                {fmt1(EXAMPLE.weighted.dbq)} + {fmt1(EXAMPLE.weighted.leq)} = <strong>{fmt1(EXAMPLE.composite)}</strong>{" "}
                out of 130, an estimated <strong>{EXAMPLE.score}</strong>.
              </p>
            </div>
          )}

          <h3 className="font-bold text-gray-900 text-sm mb-2">Where the points are</h3>
          <p className="text-gray-600 text-sm leading-relaxed mb-3">
            Because the sections are weighted, one raw point is worth different amounts. A DBQ point is worth the most.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <caption className="sr-only">Composite points per raw point</caption>
              <thead>
                <tr className="text-xs uppercase text-gray-500 border-b border-gray-200">
                  <th className="py-2 pr-3 font-semibold">One raw point in…</th>
                  <th className="py-2 font-semibold">Adds this many composite points</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Multiple choice (1 question)", SECTIONS.mcq.composite / SECTIONS.mcq.rawMax],
                  ["Short answer (1 point)", SECTIONS.saq.composite / SECTIONS.saq.rawMax],
                  ["Long essay (1 point)", SECTIONS.leq.composite / SECTIONS.leq.rawMax],
                  ["DBQ (1 point)", SECTIONS.dbq.composite / SECTIONS.dbq.rawMax],
                ].map(([label, v]) => (
                  <tr key={label} className="border-b border-gray-100 text-gray-700">
                    <td className="py-2.5 pr-3 font-semibold text-gray-900">{label}</td>
                    <td className="py-2.5">{v.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Distribution */}
        <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-10 mb-8" aria-labelledby="dist-heading">
          <h2 id="dist-heading" className="text-2xl font-bold text-gray-900 mb-3">
            Official 2026 APUSH score distribution
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed mb-4">
            College Board published these results for the 2026 exam. The composite ranges are this site’s unofficial
            estimates, shown only to give each score a rough position on the 130-point scale.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <caption className="sr-only">2026 AP US History score distribution</caption>
              <thead>
                <tr className="text-xs uppercase text-gray-500 border-b border-gray-200">
                  <th className="py-2 pr-3 font-semibold">Score</th>
                  <th className="py-2 pr-3 font-semibold">Meaning</th>
                  <th className="py-2 pr-3 font-semibold">Estimated composite (unofficial)</th>
                  <th className="py-2 font-semibold">Students in 2026</th>
                </tr>
              </thead>
              <tbody>
                {CUTOFFS.map((c, i) => {
                  const upper = i === 0 ? COMPOSITE_MAX : CUTOFFS[i - 1].min - 0.1;
                  return (
                    <tr key={c.score} className="border-b border-gray-100 text-gray-700">
                      <td className={`py-2.5 pr-3 font-bold ${SCORE_STYLE[c.score]}`}>{c.score}</td>
                      <td className="py-2.5 pr-3">{c.label}</td>
                      <td className="py-2.5 pr-3">{c.min} to {upper % 1 === 0 ? upper : upper.toFixed(1)}</td>
                      <td className="py-2.5">{DISTRIBUTION_2026[c.score]}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-gray-600 text-sm leading-relaxed mt-4">
            In 2026, {DISTRIBUTION_2026.threePlus}% of students scored 3 or higher, and{" "}
            {DISTRIBUTION_2026[5] + DISTRIBUTION_2026[4]}% scored a 4 or 5. Percentages are whole numbers as College
            Board publishes them. Source:{" "}
            <a href={EXAM.distributionUrl} target="_blank" rel="noopener noreferrer" className="underline">
              College Board, AP US History score distributions
            </a>
            .
          </p>
        </section>

        {/* Scoring your own */}
        <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-10 mb-8" aria-labelledby="self-heading">
          <h2 id="self-heading" className="text-2xl font-bold text-gray-900 mb-3">
            How to get your section scores from a practice test
          </h2>
          <div className="text-gray-600 text-sm leading-relaxed space-y-3">
            <p>
              <strong className="text-gray-900">Multiple choice:</strong> count the questions you got right. There is no
              deduction for wrong answers.
            </p>
            <p>
              <strong className="text-gray-900">Short answer:</strong> score each of the three questions out of 3 (one
              point each for parts a, b and c), then enter the three scores separately.
            </p>
            <p>
              <strong className="text-gray-900">DBQ (out of 7) and LEQ (out of 6):</strong> use the rubrics in the
              official AP US History Course and Exam Description. They award points for a thesis, contextualization,
              evidence and analysis and reasoning. Self-scoring tends to be generous, so ask a teacher to grade at least
              one essay and compare.
            </p>
            <p>
              <strong className="text-gray-900">Older practice exams:</strong> if the test let you choose a short-answer
              question or a long-essay prompt, enter the scores for the ones you answered. Practice that matches the 2027
              format will be the closest guide.
            </p>
          </div>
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
          <div className="grid sm:grid-cols-3 gap-4">
            {RELATED.map((tool) => (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                className="group bg-white border border-gray-200 rounded-2xl p-5 hover:shadow-lg hover:border-indigo-300 transition-all"
              >
                <span className="text-2xl block mb-2" aria-hidden="true">{tool.emoji}</span>
                <h3 className="font-semibold text-gray-900 text-sm group-hover:text-indigo-700 transition-colors mb-1">
                  {tool.name}
                </h3>
                <p className="text-gray-600 text-xs leading-relaxed">{tool.desc}</p>
                <span className="inline-flex items-center gap-1 mt-3 text-indigo-600 text-xs font-semibold group-hover:gap-2 transition-all">
                  Open tool <ArrowRight size={12} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <p className="text-xs text-gray-500 text-center leading-relaxed">
          AP® and Advanced Placement® are registered trademarks of College Board, which is not affiliated with and does
          not endorse this site. This calculator gives unofficial estimates only. Read our{" "}
          <Link href="/terms-of-service#estimates" className="underline">terms</Link> and{" "}
          <Link href="/privacy-policy" className="underline">privacy policy</Link>.
        </p>
      </div>
    </div>
  );
}