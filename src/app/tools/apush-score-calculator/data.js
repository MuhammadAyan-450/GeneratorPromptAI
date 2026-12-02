// Shared facts + pure scoring logic for the APUSH Score Calculator.
//
// SOURCES (checked December 2026):
//  - Exam format, weights, 2027 date and 2027 changes:
//    https://apcentral.collegeboard.org/courses/ap-united-states-history/exam
//  - Official 2026 score distribution:
//    https://apstudents.collegeboard.org/about-ap-scores/score-distributions/ap-united-states-history
//
// UPDATE THIS FILE each year: EXAM, DISTRIBUTION and the "last reviewed" date.
// The composite cut-offs below are NOT published by College Board; they are
// rough estimates and the page says so.

export const SITE_REVIEWED = "December 1, 2026";

export const EXAM = {
  year: 2027,
  dateLabel: "Friday, May 7, 2027",
  session: "Session 1 (morning)",
  digital: "Fully digital in the Bluebook app",
  totalTime: "3 hours 15 minutes",
  sourceUrl: "https://apcentral.collegeboard.org/courses/ap-united-states-history/exam",
  distributionUrl: "https://apstudents.collegeboard.org/about-ap-scores/score-distributions/ap-united-states-history",
};

// Raw maximum, composite points (out of 130) and exam weight per section.
export const SECTIONS = {
  mcq: { label: "Multiple choice (MCQ)", rawMax: 55, weight: 40, composite: 52, questions: "55 questions", time: "55 minutes" },
  saq: { label: "Short answer (SAQ)", rawMax: 9, weight: 20, composite: 26, questions: "3 required questions, 3 points each", time: "40 minutes" },
  dbq: { label: "Document-based question (DBQ)", rawMax: 7, weight: 25, composite: 32.5, questions: "1 question, 7 documents", time: "60 minutes recommended (includes a 15-minute reading period)" },
  leq: { label: "Long essay (LEQ)", rawMax: 6, weight: 15, composite: 19.5, questions: "1 required broad prompt", time: "40 minutes recommended" },
};
export const COMPOSITE_MAX = 130;

// Unofficial estimated composite cut-offs (lowest composite for each score).
export const CUTOFFS = [
  { score: 5, min: 100, label: "Extremely well qualified" },
  { score: 4, min: 80, label: "Well qualified" },
  { score: 3, min: 60, label: "Qualified" },
  { score: 2, min: 48, label: "Possibly qualified" },
  { score: 1, min: 0, label: "No recommendation" },
];
export const BORDERLINE_MARGIN = 3; // composite points

// Official College Board 2026 distribution (whole percentages as published).
export const DISTRIBUTION_2026 = { 5: 14, 4: 37, 3: 23, 2: 18, 1: 8, threePlus: 74 };

export const FAQS = [
  {
    q: "What changed on the AP US History exam for 2027?",
    a: "College Board updated the free-response questions. All 3 short-answer questions are now required and each one includes a source, instead of choosing between the last two. The long essay is now one required broad prompt instead of a choice of three. Course content, the multiple-choice section, the section weights and the rubrics are unchanged.",
  },
  {
    q: "When is the AP US History exam in 2027, and is it digital?",
    a: "College Board lists the exam for Friday, May 7, 2027, in Session 1 (the morning session). It is fully digital: you answer the multiple-choice and free-response questions in the Bluebook app. Start times can differ by location, so confirm yours with your AP coordinator.",
  },
  {
    q: "How is the APUSH exam scored?",
    a: "Your raw scores are weighted into a composite: multiple choice is 40%, short answer 20%, the DBQ 25% and the long essay 15%. College Board then converts the composite to a score from 1 to 5. This calculator uses a 130-point composite: 52 points for multiple choice, 26 for short answer, 32.5 for the DBQ and 19.5 for the long essay.",
  },
  {
    q: "How accurate is this calculator?",
    a: "The weighted composite is exact arithmetic. The conversion to 1–5 is an estimate, because College Board does not publish the composite cut-offs and they can differ from year to year. If your result is within a few points of a boundary, treat it as borderline. This tool is unofficial, and your real score comes only from College Board.",
  },
  {
    q: "Is there a penalty for wrong answers on the multiple-choice section?",
    a: "No. Your multiple-choice score is the number of questions you answer correctly, so it is always worth answering every question.",
  },
  {
    q: "How do I score my own DBQ, LEQ and SAQs?",
    a: "Use the scoring rubrics in the official AP US History Course and Exam Description. Each short-answer question is out of 3 (parts a, b and c, one point each), the DBQ is out of 7 and the long essay is out of 6. Self-scoring is generous for most students, so ask your teacher to grade at least one essay and compare.",
  },
  {
    q: "Can I use this with an older practice exam?",
    a: "Yes, as long as your scores use the same maximums: MCQ out of 55, three SAQs out of 3 each, DBQ out of 7 and LEQ out of 6. If an older practice exam let you choose which SAQ or LEQ to answer, enter the scores for the questions you actually answered.",
  },
  {
    q: "What score do I need to earn college credit?",
    a: "It depends on the college. Many accept a 3, some require a 4 or 5, and some give credit only for certain courses. Check the AP credit policy of each college you are interested in.",
  },
  {
    q: "When are AP scores released?",
    a: "AP scores are released in the summer, usually in July. You can see them in your College Board account.",
  },
  {
    q: "Is my data stored or sent anywhere?",
    a: "No. The calculation runs in your browser and the scores you enter are not sent to our servers. See the Privacy Policy for how cookies and ads work on the site in general.",
  },
];

export const RELATED = [
  { slug: "percentage-calculator", name: "Percentage Calculator", desc: "Turn raw scores into percentages.", emoji: "%" },
  { slug: "proportion-calculator", name: "Proportion Calculator", desc: "Solve ratio and proportion problems.", emoji: "⚖️" },
  { slug: "word-counter", name: "Word Counter", desc: "Check the length of your practice essays.", emoji: "📝" },
];

const FIELDS = [
  { key: "mcq", max: 55, name: "multiple-choice score" },
  { key: "saq1", max: 3, name: "SAQ 1 score" },
  { key: "saq2", max: 3, name: "SAQ 2 score" },
  { key: "saq3", max: 3, name: "SAQ 3 score" },
  { key: "dbq", max: 7, name: "DBQ score" },
  { key: "leq", max: 6, name: "LEQ score" },
];

export function bandFor(composite) {
  return CUTOFFS.find((c) => composite >= c.min);
}

/**
 * inputs: strings or numbers for mcq, saq1, saq2, saq3, dbq, leq.
 * Returns { status: "empty" | "incomplete" | "error" | "ok", ... }
 */
export function calculateAPUSH(inputs) {
  const filled = FIELDS.filter((f) => inputs[f.key] !== "" && inputs[f.key] !== undefined && inputs[f.key] !== null);
  if (filled.length === 0) return { status: "empty" };

  const vals = {};
  for (const f of filled) {
    const n = Number(inputs[f.key]);
    if (!Number.isFinite(n) || !Number.isInteger(n)) {
      return { status: "error", error: `The ${f.name} must be a whole number.` };
    }
    if (n < 0 || n > f.max) {
      return { status: "error", error: `The ${f.name} must be between 0 and ${f.max}.` };
    }
    vals[f.key] = n;
  }
  const missing = FIELDS.filter((f) => !(f.key in vals));
  if (missing.length > 0) return { status: "incomplete", missing: missing.map((m) => m.name) };

  const saq = vals.saq1 + vals.saq2 + vals.saq3;
  const raw = { mcq: vals.mcq, saq, dbq: vals.dbq, leq: vals.leq };
  const weighted = {
    mcq: (raw.mcq / SECTIONS.mcq.rawMax) * SECTIONS.mcq.composite,
    saq: (raw.saq / SECTIONS.saq.rawMax) * SECTIONS.saq.composite,
    dbq: (raw.dbq / SECTIONS.dbq.rawMax) * SECTIONS.dbq.composite,
    leq: (raw.leq / SECTIONS.leq.rawMax) * SECTIONS.leq.composite,
  };
  const composite = weighted.mcq + weighted.saq + weighted.dbq + weighted.leq;

  const band = bandFor(composite);
  const higher = CUTOFFS.filter((c) => c.score > band.score).slice(-1)[0]; // next band up
  const pointsToNext = higher ? higher.min - composite : null;

  // Borderline: close to the line above or just above the line below
  let borderline = null;
  if (higher && higher.min - composite <= BORDERLINE_MARGIN) {
    borderline = { between: [band.score, higher.score], side: "below" };
  } else if (band.min > 0 && composite - band.min < BORDERLINE_MARGIN) {
    borderline = { between: [band.score - 1, band.score], side: "above" };
  }

  // Ways to gain the points needed for the next band, using the points still available
  const options = [];
  if (higher) {
    const per = {
      mcq: SECTIONS.mcq.composite / SECTIONS.mcq.rawMax,
      saq: SECTIONS.saq.composite / SECTIONS.saq.rawMax,
      dbq: SECTIONS.dbq.composite / SECTIONS.dbq.rawMax,
      leq: SECTIONS.leq.composite / SECTIONS.leq.rawMax,
    };
    const unit = { mcq: "multiple-choice question", saq: "short-answer point", dbq: "DBQ point", leq: "LEQ point" };
    for (const k of ["mcq", "saq", "dbq", "leq"]) {
      const need = Math.ceil(pointsToNext / per[k] - 1e-9);
      const room = SECTIONS[k].rawMax - raw[k];
      if (need >= 1 && need <= room) options.push({ section: k, count: need, unit: unit[k], perPoint: per[k] });
    }
  }

  const sectionPercent = {
    mcq: (raw.mcq / SECTIONS.mcq.rawMax) * 100,
    saq: (raw.saq / SECTIONS.saq.rawMax) * 100,
    dbq: (raw.dbq / SECTIONS.dbq.rawMax) * 100,
    leq: (raw.leq / SECTIONS.leq.rawMax) * 100,
  };

  return {
    status: "ok",
    raw,
    weighted,
    sectionPercent,
    composite,
    percentOfTotal: (composite / COMPOSITE_MAX) * 100,
    score: band.score,
    label: band.label,
    higher: higher ? { score: higher.score, min: higher.min } : null,
    pointsToNext,
    borderline,
    options,
  };
}