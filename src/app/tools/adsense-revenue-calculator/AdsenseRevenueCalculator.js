"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Copy,
  RefreshCw,
  Home,
  ChevronDown,
  Download,
  DollarSign,
  Eye,
  Target,
  CheckCircle2,
  TrendingUp,
  ArrowRight,
  Info,
} from "lucide-react";
import {
  NICHES,
  FAQS,
  RELATED,
  calculateAdsense,
  compareNiches,
  formatMoney,
  formatMoney4,
  formatInt,
} from "./data";

const inputClass =
  "w-full pl-10 pr-4 py-3.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent text-gray-800 bg-gray-50 placeholder:text-gray-400";

// Reference tables are plain arithmetic, computed from the same functions.
const GOAL_TABLE_INCOMES = [100, 500, 1000];
const GOAL_TABLE_RPMS = [2, 5, 10];

export default function AdsenseRevenueCalculator() {
  const [pageViews, setPageViews] = useState("");
  const [nicheId, setNicheId] = useState("");
  const [rpm, setRpm] = useState("");
  const [goal, setGoal] = useState("");
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const niche = NICHES.find((n) => n.id === nicheId);
  const rpmIsCustom = niche ? String(niche.rpm) !== rpm : rpm !== "";

  const calc = useMemo(() => calculateAdsense({ pageViews, rpm, goal }), [pageViews, rpm, goal]);
  const comparison = useMemo(
    () => (calc.status === "ok" ? compareNiches(pageViews) : []),
    [calc.status, pageViews],
  );

  const pickNiche = (n) => {
    setNicheId(n.id);
    setRpm(String(n.rpm));
  };

  const reset = () => {
    setPageViews("");
    setNicheId("");
    setRpm("");
    setGoal("");
    setCopied(false);
  };

  const buildText = () => {
    if (calc.status !== "ok") return "";
    const lines = [
      "AdSense Revenue Estimate (GeneratorPromptAI)",
      `Monthly page views: ${formatInt(Number(pageViews))}`,
      `Page RPM used: ${formatMoney(Number(rpm))}${niche && !rpmIsCustom ? ` (illustrative value for ${niche.name})` : " (custom)"}`,
      "",
      `Estimated monthly earnings: ${formatMoney(calc.monthly)}`,
      `Estimated daily earnings: ${formatMoney(calc.daily)}`,
      `Estimated yearly earnings: ${formatMoney(calc.yearly)}`,
      `Value per page view: ${formatMoney4(calc.perPageView)}`,
    ];
    if (calc.viewsNeeded) {
      lines.push("", `Page views needed for ${formatMoney(calc.goal)}/month: ${formatInt(calc.viewsNeeded)}`);
    }
    lines.push("", "Estimate only. Real AdSense earnings vary.");
    return lines.join("\n");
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

  const downloadResult = () => {
    const text = buildText();
    if (!text) return;
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "adsense-revenue-estimate.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Worked examples use the tool's own illustrative RPMs
  const examples = [
    { title: "Technology blog", id: "tech", pv: 100000 },
    { title: "Finance site", id: "finance", pv: 50000 },
    { title: "Entertainment site", id: "entertainment", pv: 500000 },
  ].map((e) => {
    const n = NICHES.find((x) => x.id === e.id);
    const r = calculateAdsense({ pageViews: e.pv, rpm: n.rpm });
    return { ...e, rpm: n.rpm, r };
  });

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* BREADCRUMB */}
      <div className="max-w-7xl mx-auto w-full px-4 pt-6">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="inline-flex items-center gap-1.5 hover:text-sky-600 transition-colors">
            <Home size={14} aria-hidden="true" /> Home
          </Link>
          <span className="text-gray-300" aria-hidden="true">/</span>
          <Link href="/pages/all-tools" className="hover:text-sky-600 transition-colors">
            All Tools
          </Link>
          <span className="text-gray-300" aria-hidden="true">/</span>
          <span className="text-gray-900 font-semibold">AdSense Revenue Calculator</span>
        </nav>
      </div>

      <div className="max-w-4xl mx-auto px-4">
        {/* HEADER */}
        <header className="text-center mb-10 mt-6">
          <h1 className="text-3xl md:text-[2.6rem] font-extrabold text-gray-900 mb-4 leading-tight tracking-tight">
            AdSense Revenue Calculator
          </h1>
          <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Estimate what a website could earn from Google AdSense. Enter your monthly page views and a Page RPM (or pick
            a niche for a starting value) to see daily, monthly and yearly earnings, compare niches, and work out how
            much traffic your income goal needs. Free, no signup, and the numbers stay in your browser.
          </p>
          <p className="text-xs text-gray-400 mt-3">
            Built and maintained by Muhammad Ayan · Last reviewed December 1, 2026
          </p>
        </header>

        {/* TOOL */}
        <div className="bg-white border border-gray-200 rounded-3xl shadow-sm p-6 md:p-10 mb-8">
          <div className="space-y-5">
            <div>
              <label htmlFor="pageviews" className="block text-sm font-semibold text-gray-700 mb-1.5">
                Monthly page views
              </label>
              <div className="relative">
                <Eye size={16} aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  id="pageviews"
                  type="number"
                  inputMode="numeric"
                  min="0"
                  placeholder="e.g. 100000"
                  value={pageViews}
                  onChange={(e) => setPageViews(e.target.value)}
                  className={inputClass}
                />
              </div>
              <p className="text-xs text-gray-500 mt-1.5">
                Use page views (not sessions or users) from Google Analytics or your AdSense reports. Planning a new
                site? Enter your traffic goal.
              </p>
            </div>

            <div>
              <span id="niche-label" className="block text-sm font-semibold text-gray-700 mb-1.5">
                Pick a niche for a starting RPM <span className="text-gray-400 font-normal">optional</span>
              </span>
              <div role="group" aria-labelledby="niche-label" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {NICHES.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    aria-pressed={nicheId === n.id}
                    onClick={() => pickNiche(n)}
                    className={`p-3 rounded-xl border-2 text-left transition-all text-sm ${
                      nicheId === n.id
                        ? "border-sky-500 bg-sky-50 text-sky-700"
                        : "border-gray-200 bg-white text-gray-600 hover:border-sky-300 hover:bg-sky-50/50"
                    }`}
                  >
                    <span className="text-base block mb-0.5" aria-hidden="true">{n.icon}</span>
                    <span className="font-medium text-xs leading-tight block">{n.name}</span>
                    <span className="text-[10px] text-gray-500 block mt-0.5">~${n.rpm} RPM</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="rpm" className="block text-sm font-semibold text-gray-700 mb-1.5">
                Page RPM ($ per 1,000 page views)
              </label>
              <div className="relative">
                <DollarSign size={16} aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  id="rpm"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="0.01"
                  placeholder="e.g. 5.00"
                  value={rpm}
                  onChange={(e) => setRpm(e.target.value)}
                  className={inputClass}
                />
              </div>
              <p className="flex items-start gap-2 text-xs text-gray-600 bg-sky-50 border border-sky-100 rounded-xl px-4 py-3 mt-2">
                <Info size={14} className="mt-0.5 shrink-0 text-sky-600" aria-hidden="true" />
                <span>
                  {niche && !rpmIsCustom
                    ? `Using an illustrative starting value for ${niche.name}. It is not a measured average. If you already use AdSense, replace it with your own Page RPM from Reports for a much better estimate.`
                    : "Enter your own Page RPM from your AdSense reports, or pick a niche above for an illustrative starting value."}
                </span>
              </p>
            </div>

            <div>
              <label htmlFor="goal" className="block text-sm font-semibold text-gray-700 mb-1.5">
                Monthly income goal ($) <span className="text-gray-400 font-normal">optional</span>
              </label>
              <div className="relative">
                <Target size={16} aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  id="goal"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  placeholder="e.g. 500"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className={inputClass}
                />
              </div>
              <p className="text-xs text-gray-500 mt-1.5">See how many page views you would need to reach it at this RPM.</p>
            </div>

            {calc.status === "error" && (
              <div role="alert" className="bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                <p className="text-red-700 text-sm font-medium">{calc.error}</p>
              </div>
            )}

            <button
              type="button"
              onClick={reset}
              className="bg-white border-2 border-sky-200 text-sky-700 hover:bg-sky-50 font-semibold py-3 px-6 rounded-xl transition-all inline-flex items-center gap-2"
            >
              <RefreshCw size={16} aria-hidden="true" /> Reset
            </button>
          </div>

          {/* RESULTS */}
          <div className="mt-8" aria-live="polite">
            {calc.status === "empty" && (
              <p className="text-sm text-gray-500 text-center border border-dashed border-gray-300 rounded-2xl py-8 px-4">
                Enter your monthly page views and an RPM to see your estimate. Results update as you type.
              </p>
            )}

            {calc.status === "ok" && (
              <div className="border border-gray-100 rounded-2xl overflow-hidden">
                <div className="bg-sky-50 border-b border-sky-100 px-5 py-3 flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-sky-600" aria-hidden="true" />
                  <h2 className="text-sm font-bold text-sky-700">Your estimated AdSense earnings</h2>
                </div>
                <div className="p-5">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
                    {[
                      { label: "Per month", value: formatMoney(calc.monthly), big: true },
                      { label: "Per day (÷ 30)", value: formatMoney(calc.daily) },
                      { label: "Per year (× 12)", value: formatMoney(calc.yearly) },
                      { label: "Per page view", value: formatMoney4(calc.perPageView) },
                    ].map((t) => (
                      <div
                        key={t.label}
                        className={`rounded-xl p-4 text-center border ${
                          t.big ? "bg-green-50 border-green-200" : "bg-gray-50 border-gray-100"
                        }`}
                      >
                        <p className="text-[11px] uppercase font-bold tracking-wider text-gray-500 mb-1">{t.label}</p>
                        <p className={`font-extrabold ${t.big ? "text-2xl text-green-700" : "text-lg text-gray-900"}`}>
                          {t.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {calc.viewsNeeded && (
                    <p className="text-sm text-gray-700 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 mb-5">
                      To earn <strong>{formatMoney(calc.goal)}</strong> a month at a {formatMoney(Number(rpm))} RPM you
                      would need about <strong>{formatInt(calc.viewsNeeded)}</strong> page views a month (roughly{" "}
                      {formatInt(calc.viewsNeeded / 30)} a day).
                    </p>
                  )}
                  {calc.goalUnreachable && (
                    <p className="text-sm text-gray-700 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 mb-5">
                      With an RPM of $0 no amount of traffic reaches your goal. Enter an RPM above 0.
                    </p>
                  )}

                  <h3 className="text-sm font-bold text-gray-900 mb-2">
                    Same {formatInt(Number(pageViews))} page views at each niche’s starting RPM
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                      <caption className="sr-only">Monthly earnings by niche at the same traffic</caption>
                      <thead>
                        <tr className="text-xs uppercase text-gray-500 border-b border-gray-200">
                          <th className="py-2 pr-3 font-semibold">Niche</th>
                          <th className="py-2 pr-3 font-semibold">Starting RPM</th>
                          <th className="py-2 font-semibold">Monthly</th>
                        </tr>
                      </thead>
                      <tbody>
                        {comparison.map((c) => (
                          <tr
                            key={c.id}
                            className={`border-b border-gray-100 ${c.id === nicheId ? "bg-sky-50 font-semibold text-sky-800" : "text-gray-700"}`}
                          >
                            <td className="py-2 pr-3">{c.icon} {c.name}</td>
                            <td className="py-2 pr-3">{formatMoney(c.rpm)}</td>
                            <td className="py-2">{formatMoney(c.monthly)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="text-xs text-gray-500 mt-3">
                    Each row is a separate scenario, not an addition. Real earnings depend on visitor country, content,
                    ad layout and season.
                  </p>

                  <div className="flex flex-wrap gap-3 border-t border-gray-100 pt-5 mt-5">
                    <button
                      type="button"
                      onClick={copyResult}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-sm font-semibold transition-all"
                    >
                      <Copy size={15} aria-hidden="true" /> {copied ? "Copied!" : "Copy result"}
                    </button>
                    <button
                      type="button"
                      onClick={downloadResult}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-xl text-sm font-semibold transition-all"
                    >
                      <Download size={15} aria-hidden="true" /> Download .txt
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* FORMULA */}
        <section className="bg-white border border-gray-200 rounded-3xl p-6 md:p-10 mb-8" aria-labelledby="formula-heading">
          <h2 id="formula-heading" className="text-2xl font-bold text-gray-900 mb-3">
            The AdSense revenue formula
          </h2>
          <p className="text-gray-600 leading-relaxed mb-5">
            AdSense reports a metric called Page RPM: the estimated earnings per 1,000 page views, after Google’s revenue
            share is taken out. That makes the math simple, and it is why this calculator asks for page views and RPM
            rather than clicks or impressions.
          </p>
          <div className="space-y-4">
            {[
              {
                t: "Monthly earnings",
                f: "Monthly = (page views ÷ 1,000) × Page RPM",
                e: "100,000 page views at a $5 RPM = 100 × $5 = $500.",
              },
              {
                t: "Daily and yearly",
                f: "Daily = monthly ÷ 30     Yearly = monthly × 12",
                e: "These are averages for planning. Real daily income moves with weekdays, weekends and seasons.",
              },
              {
                t: "Value of one page view",
                f: "Per page view = RPM ÷ 1,000",
                e: "At a $5 RPM each page view is worth $0.005, which is half a cent.",
              },
              {
                t: "Traffic needed for a goal",
                f: "Page views needed = (income goal ÷ RPM) × 1,000",
                e: "To earn $500 a month at a $5 RPM you need (500 ÷ 5) × 1,000 = 100,000 page views.",
              },
            ].map((b) => (
              <div key={b.t} className="bg-gray-50 border border-gray-100 rounded-xl p-5">
                <h3 className="font-bold text-gray-900 text-sm mb-2">{b.t}</h3>
                <code className="block bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm font-mono text-sky-700 whitespace-pre-wrap">
                  {b.f}
                </code>
                <p className="text-gray-600 text-sm mt-2">{b.e}</p>
              </div>
            ))}
          </div>
        </section>

        {/* HOW TO USE */}
        <section className="bg-white border border-gray-200 rounded-3xl p-6 md:p-10 mb-8" aria-labelledby="use-heading">
          <h2 id="use-heading" className="text-2xl font-bold text-gray-900 mb-5">
            How to use the calculator
          </h2>
          <ol className="space-y-5">
            {[
              {
                t: "Enter your monthly page views",
                d: "Take the number from Google Analytics or your AdSense reports for the last full month. Use page views, not users or sessions. If your site is new, enter the traffic you are aiming for.",
              },
              {
                t: "Set your Page RPM",
                d: "If you already have an AdSense account, open Reports and copy your Page RPM over a period of a few weeks. If you don’t, pick a niche to fill in an illustrative value you can edit.",
              },
              {
                t: "Add an income goal (optional)",
                d: "Type the monthly amount you want to reach. The calculator shows the page views you would need at your RPM.",
              },
              {
                t: "Compare, then plan",
                d: "Read the daily, monthly and yearly estimates and the niche comparison. Change one number at a time to see which lever matters most, usually either traffic or RPM.",
              },
            ].map((s, i) => (
              <li key={s.t} className="flex items-start gap-4">
                <span className="w-8 h-8 bg-sky-100 text-sky-700 rounded-lg flex items-center justify-center text-sm font-bold shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm mb-1">{s.t}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* EXAMPLES */}
        <section className="bg-white border border-gray-200 rounded-3xl p-6 md:p-10 mb-8" aria-labelledby="examples-heading">
          <h2 id="examples-heading" className="text-2xl font-bold text-gray-900 mb-3">
            Worked examples: traffic versus RPM
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed mb-5">
            These use the calculator’s illustrative starting RPMs, so they show how the math behaves rather than what
            any real site earns. The point is that RPM can matter as much as traffic.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            {examples.map((e) => (
              <div key={e.id} className="bg-gray-50 border border-gray-100 rounded-xl p-5">
                <h3 className="font-bold text-gray-900 text-sm mb-2">{e.title}</h3>
                <dl className="text-xs text-gray-600 space-y-1 mb-3">
                  <div className="flex justify-between"><dt>Page views</dt><dd>{formatInt(e.pv)}</dd></div>
                  <div className="flex justify-between"><dt>RPM</dt><dd>{formatMoney(e.rpm)}</dd></div>
                  <div className="flex justify-between"><dt>Yearly</dt><dd>{formatMoney(e.r.yearly)}</dd></div>
                </dl>
                <p className="text-lg font-extrabold text-green-700">{formatMoney(e.r.monthly)}<span className="text-xs font-medium text-gray-500"> / month</span></p>
              </div>
            ))}
          </div>
          <p className="text-gray-600 text-sm leading-relaxed mt-5">
            The finance site has half the technology blog’s traffic yet earns more ({formatMoney(examples[1].r.monthly)}{" "}
            versus {formatMoney(examples[0].r.monthly)} a month), because its starting RPM is higher. The entertainment
            site needs ten times the finance site’s traffic to reach {formatMoney(examples[2].r.monthly)}. In practice,
            higher-RPM topics also tend to have tougher competition and stricter ad policies, so a higher RPM does not
            automatically mean an easier path.
          </p>
        </section>

        {/* GOAL TABLE */}
        <section className="bg-white border border-gray-200 rounded-3xl p-6 md:p-10 mb-8" aria-labelledby="goal-heading">
          <h2 id="goal-heading" className="text-2xl font-bold text-gray-900 mb-3">
            Page views needed for common income goals
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed mb-4">
            This is plain arithmetic (goal ÷ RPM × 1,000), not a forecast. Replace the RPMs with your own.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <caption className="sr-only">Monthly page views needed by income goal and RPM</caption>
              <thead>
                <tr className="text-xs uppercase text-gray-500 border-b border-gray-200">
                  <th className="py-2 pr-3 font-semibold">Monthly goal</th>
                  {GOAL_TABLE_RPMS.map((r) => (
                    <th key={r} className="py-2 pr-3 font-semibold">At ${r} RPM</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {GOAL_TABLE_INCOMES.map((g) => (
                  <tr key={g} className="border-b border-gray-100 text-gray-700">
                    <td className="py-2.5 pr-3 font-semibold text-gray-900">{formatMoney(g)}</td>
                    {GOAL_TABLE_RPMS.map((r) => (
                      <td key={r} className="py-2.5 pr-3">{formatInt((g / r) * 1000)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* WHAT AFFECTS RPM */}
        <section className="bg-white border border-gray-200 rounded-3xl p-6 md:p-10 mb-8" aria-labelledby="rpm-heading">
          <h2 id="rpm-heading" className="text-2xl font-bold text-gray-900 mb-4">
            What affects your AdSense RPM
          </h2>
          <div className="text-gray-600 leading-relaxed space-y-4 text-[15px]">
            <p>
              <strong className="text-gray-900">Niche and advertiser demand.</strong> Advertisers in fields where a
              single customer is worth a lot, such as finance, insurance or legal services, tend to bid more for ad
              space than advertisers selling low-margin products. That usually lifts RPM in those topics.
            </p>
            <p>
              <strong className="text-gray-900">Visitor location.</strong> Advertisers target by country and often pay
              more to reach audiences in higher-income markets, so the same content can earn quite different amounts
              depending on where its readers live. This is one of the biggest reasons two sites with equal traffic earn
              different amounts.
            </p>
            <p>
              <strong className="text-gray-900">Ad placement and viewability.</strong> Ads that people actually see earn
              more than ads buried at the bottom of a page. Adding more units is not always better: a cluttered page can
              hurt user experience and your RPM.
            </p>
            <p>
              <strong className="text-gray-900">Traffic quality and season.</strong> Engaged visitors from search
              usually earn more than low-quality or invalid traffic, which can earn nothing at all. Advertiser budgets are
              also typically larger toward the end of the year.
            </p>
          </div>
          <div className="mt-6 bg-sky-50 border border-sky-100 rounded-2xl p-5 text-sm text-gray-700 leading-relaxed">
            <h3 className="font-bold text-gray-900 mb-1 flex items-center gap-2">
              <TrendingUp size={16} className="text-sky-600" aria-hidden="true" /> A note on honest expectations
            </h3>
            You need an approved AdSense account before any of this applies, and approval depends on having original,
            useful content and following Google’s program policies. Never click your own ads or ask others to, since
            that is the quickest way to lose an account.
          </div>
        </section>

        {/* RELATED */}
        <section className="mb-10" aria-labelledby="related-heading">
          <h2 id="related-heading" className="text-xl font-bold text-gray-900 mb-5">
            Related calculators and tools
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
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

        {/* FAQ */}
        <section className="bg-white border border-gray-200 rounded-3xl p-6 md:p-10 mb-8" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="text-2xl font-bold text-gray-900 mb-4">
            Frequently asked questions
          </h2>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <details
                key={faq.q}
                className="group border border-gray-200 rounded-2xl open:ring-2 open:ring-sky-100 transition-all"
                open={i === openFaq}
                onToggle={(e) => {
                  if (e.currentTarget.open) setOpenFaq(i);
                }}
              >
                <summary className="flex justify-between items-center p-5 cursor-pointer font-semibold text-gray-900 hover:bg-gray-50 rounded-2xl list-none">
                  <span className="pr-4 text-[15px]">{faq.q}</span>
                  <ChevronDown size={20} aria-hidden="true" className="text-gray-400 shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <div className="px-5 pb-5 text-gray-600 leading-relaxed text-[15px]">{faq.a}</div>
              </details>
            ))}
          </div>
        </section>

        <p className="text-xs text-gray-500 text-center">
          Estimates only, not financial advice. This tool is not affiliated with or endorsed by Google. Read our{" "}
          <Link href="/terms-of-service#estimates" className="underline">terms</Link> and{" "}
          <Link href="/privacy-policy" className="underline">privacy policy</Link>.
        </p>
      </div>
    </div>
  );
}