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
  BarChart3,
  Eye,
  MousePointerClick,
  Target,
  CheckCircle2,
  ArrowRight,
  Info,
} from "lucide-react";
import {
  FORMATS,
  FAQS,
  RELATED,
  calculateRevenue,
  evenShares,
  formatMoney,
  formatInt,
} from "./data";

const inputClass =
  "w-full pl-10 pr-4 py-3.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent text-gray-800 bg-gray-50 placeholder:text-gray-400";

const smallInput =
  "w-20 px-2 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500";

const initialRows = () =>
  FORMATS.map((f) => ({
    id: f.id,
    on: f.id === "display",
    mult: String(f.mult),
    share: f.id === "display" ? "100" : "",
  }));

// ── Static worked example (computed with the same function the tool uses) ───
const EXAMPLE_ROWS = [
  { id: "display", on: true, mult: 1, share: 60 },
  { id: "native", on: true, mult: 1.3, share: 25 },
  { id: "video", on: true, mult: 2.2, share: 15 },
];
const EXAMPLE = calculateRevenue({ impressions: 100000, cpm: 4, rows: EXAMPLE_ROWS });

const WHATIF_PAGEVIEWS = [10000, 50000, 100000, 500000];
const WHATIF_RPMS = [1, 3, 5];

export default function AdRevenueCalculator() {
  const [impressions, setImpressions] = useState("");
  const [cpm, setCpm] = useState("");
  const [cpc, setCpc] = useState("");
  const [ctr, setCtr] = useState("");
  const [rows, setRows] = useState(initialRows);
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const calc = useMemo(
    () => calculateRevenue({ impressions, cpm, cpc, ctr, rows }),
    [impressions, cpm, cpc, ctr, rows],
  );

  const applyEvenSplit = (list) => {
    const onCount = list.filter((r) => r.on).length;
    const shares = evenShares(onCount);
    let i = 0;
    return list.map((r) => (r.on ? { ...r, share: String(shares[i++]) } : { ...r, share: "" }));
  };

  const toggleRow = (id) =>
    setRows((prev) => applyEvenSplit(prev.map((r) => (r.id === id ? { ...r, on: !r.on } : r))));

  const updateRow = (id, field, value) =>
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: value } : r)));

  const reset = () => {
    setImpressions("");
    setCpm("");
    setCpc("");
    setCtr("");
    setRows(initialRows());
    setCopied(false);
  };

  const nameOf = (id) => FORMATS.find((f) => f.id === id)?.name ?? id;

  const buildText = () => {
    if (calc.status !== "ok") return "";
    const head = [
      "Ad Revenue Estimate (GeneratorPromptAI)",
      `Monthly impressions: ${formatInt(Number(impressions))}`,
      `Base CPM: ${formatMoney(Number(cpm))}`,
      calc.usesCpc ? `CPC: ${formatMoney(Number(cpc))}, CTR: ${ctr}%` : "CPC/CTR: not used",
      "",
    ];
    const body = calc.lines.map(
      (l) =>
        `${nameOf(l.id)} (${l.share}% of impressions, ${l.mult}x): ${formatMoney(l.total)}  [effective CPM ${formatMoney(l.effCpm)}]`,
    );
    const foot = [
      "",
      `Estimated monthly revenue: ${formatMoney(calc.monthly)}`,
      `Estimated daily revenue: ${formatMoney(calc.daily)}`,
      `Estimated yearly revenue: ${formatMoney(calc.yearly)}`,
      `Blended RPM: ${formatMoney(calc.blendedRpm)}`,
      "",
      "Estimate only. Format multipliers are illustrative assumptions.",
    ];
    return [...head, ...body, ...foot].join("\n");
  };

  const copyResult = async () => {
    const text = buildText();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked (permissions / insecure context)
      window.prompt("Copy your result:", text);
    }
  };

  const downloadResult = () => {
    const text = buildText();
    if (!text) return;
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "ad-revenue-estimate.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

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
          <span className="text-gray-900 font-semibold">Ad Revenue Calculator</span>
        </nav>
      </div>

      <div className="max-w-4xl mx-auto px-4">
        {/* HEADER */}
        <header className="text-center mb-10 mt-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-sky-100 rounded-2xl mb-4">
            <BarChart3 className="text-sky-600" size={32} aria-hidden="true" />
          </div>
          <h1 className="text-3xl md:text-[2.6rem] font-extrabold text-gray-900 mb-4 leading-tight tracking-tight">
            Ad Revenue Calculator
          </h1>
          <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Estimate how much a website or app can earn from ads. Enter your impressions and CPM, split your traffic
            between ad formats, and see daily, monthly and yearly earnings. It is free, needs no signup, and the
            numbers you enter stay in your browser.
          </p>
          <p className="text-xs text-gray-400 mt-3">
            Built and maintained by Muhammad Ayan · Last reviewed December 1, 2026
          </p>
        </header>

        {/* TOOL */}
        <div className="bg-white border border-gray-200 rounded-3xl shadow-sm p-6 md:p-10 mb-8">
          <div className="space-y-5">
            <div>
              <label htmlFor="impressions" className="block text-sm font-semibold text-gray-700 mb-1.5">
                Monthly ad impressions
              </label>
              <div className="relative">
                <Eye size={16} aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  id="impressions"
                  type="number"
                  inputMode="numeric"
                  min="0"
                  placeholder="e.g. 500000"
                  value={impressions}
                  onChange={(e) => setImpressions(e.target.value)}
                  className={inputClass}
                />
              </div>
              <p className="text-xs text-gray-500 mt-1.5">
                Find this in your ad network’s dashboard. If you only know pageviews, multiply them by the number of ad
                units shown per page.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label htmlFor="cpm" className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Your CPM / eCPM ($)
                </label>
                <div className="relative">
                  <DollarSign size={16} aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    id="cpm"
                    type="number"
                    inputMode="decimal"
                    min="0"
                    step="0.01"
                    placeholder="e.g. 5.00"
                    value={cpm}
                    onChange={(e) => setCpm(e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="cpc" className="block text-sm font-semibold text-gray-700 mb-1.5">
                  CPC ($) <span className="text-gray-400 font-normal">optional</span>
                </label>
                <div className="relative">
                  <MousePointerClick size={16} aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    id="cpc"
                    type="number"
                    inputMode="decimal"
                    min="0"
                    step="0.01"
                    placeholder="e.g. 0.50"
                    value={cpc}
                    onChange={(e) => setCpc(e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="ctr" className="block text-sm font-semibold text-gray-700 mb-1.5">
                  CTR (%) <span className="text-gray-400 font-normal">optional</span>
                </label>
                <div className="relative">
                  <Target size={16} aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    id="ctr"
                    type="number"
                    inputMode="decimal"
                    min="0"
                    max="100"
                    step="0.01"
                    placeholder="e.g. 1.5"
                    value={ctr}
                    onChange={(e) => setCtr(e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            <p className="flex items-start gap-2 text-xs text-gray-600 bg-sky-50 border border-sky-100 rounded-xl px-4 py-3">
              <Info size={14} className="mt-0.5 shrink-0 text-sky-600" aria-hidden="true" />
              <span>
                Fill in CPC and CTR only if part of your income is click-based. Most networks (including AdSense)
                already include clicks in the CPM or RPM they report, so adding both would count the same money twice.
              </span>
            </p>

            {/* FORMATS */}
            <fieldset>
              <legend className="block text-sm font-semibold text-gray-700 mb-1">Ad formats and traffic split</legend>
              <p className="text-xs text-gray-500 mb-3">
                Select the formats you use. Set what share of your impressions each one gets (the shares must total
                100%). Multipliers are illustrative starting points relative to your base CPM, so edit them to match your
                own reports.
              </p>
              <div className="space-y-2">
                {rows.map((row) => {
                  const f = FORMATS.find((x) => x.id === row.id);
                  return (
                    <div
                      key={row.id}
                      className={`flex flex-wrap items-center gap-3 p-3 rounded-xl border-2 transition-all ${
                        row.on ? "border-sky-500 bg-sky-50" : "border-gray-200 bg-white"
                      }`}
                    >
                      <label className="flex items-center gap-3 flex-1 min-w-[200px] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={row.on}
                          onChange={() => toggleRow(row.id)}
                          className="w-4 h-4 accent-sky-600"
                        />
                        <span className="text-lg" aria-hidden="true">{f.icon}</span>
                        <span>
                          <span className="block text-sm font-semibold text-gray-900">{f.name}</span>
                          <span className="block text-xs text-gray-500">{f.note}</span>
                        </span>
                      </label>
                      {row.on && (
                        <div className="flex items-center gap-3">
                          <label className="text-xs text-gray-600">
                            Share %
                            <input
                              type="number"
                              inputMode="decimal"
                              min="0"
                              max="100"
                              step="0.01"
                              value={row.share}
                              onChange={(e) => updateRow(row.id, "share", e.target.value)}
                              className={`${smallInput} ml-2`}
                              aria-label={`${f.name} share of impressions in percent`}
                            />
                          </label>
                          <label className="text-xs text-gray-600">
                            Multiplier ×
                            <input
                              type="number"
                              inputMode="decimal"
                              min="0"
                              step="0.1"
                              value={row.mult}
                              onChange={(e) => updateRow(row.id, "mult", e.target.value)}
                              className={`${smallInput} ml-2`}
                              aria-label={`${f.name} CPM multiplier`}
                            />
                          </label>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => setRows((prev) => applyEvenSplit(prev))}
                className="mt-3 text-sm font-semibold text-sky-700 hover:text-sky-900 underline"
              >
                Split impressions evenly
              </button>
            </fieldset>

            {calc.status === "error" && (
              <div role="alert" className="bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                <p className="text-red-700 text-sm font-medium">{calc.error}</p>
              </div>
            )}

            <div className="flex">
              <button
                type="button"
                onClick={reset}
                className="bg-white border-2 border-sky-200 text-sky-700 hover:bg-sky-50 font-semibold py-3 px-6 rounded-xl transition-all inline-flex items-center gap-2"
              >
                <RefreshCw size={16} aria-hidden="true" /> Reset
              </button>
            </div>
          </div>

          {/* RESULTS (live) */}
          <div className="mt-8" aria-live="polite">
            {calc.status === "empty" && (
              <p className="text-sm text-gray-500 text-center border border-dashed border-gray-300 rounded-2xl py-8 px-4">
                Enter your impressions and CPM to see your estimate. Results update as you type.
              </p>
            )}

            {calc.status === "ok" && (
              <div className="border border-gray-100 rounded-2xl overflow-hidden">
                <div className="bg-sky-50 border-b border-sky-100 px-5 py-3 flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-sky-600" aria-hidden="true" />
                  <h2 className="text-sm font-bold text-sky-700">Your estimated ad revenue</h2>
                </div>
                <div className="p-5">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                    {[
                      { label: "Per month", value: formatMoney(calc.monthly), big: true },
                      { label: "Per day (÷ 30)", value: formatMoney(calc.daily) },
                      { label: "Per year (× 12)", value: formatMoney(calc.yearly) },
                      { label: "Blended RPM", value: formatMoney(calc.blendedRpm) },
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

                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                      <caption className="sr-only">Revenue by ad format</caption>
                      <thead>
                        <tr className="text-xs uppercase text-gray-500 border-b border-gray-200">
                          <th className="py-2 pr-3 font-semibold">Format</th>
                          <th className="py-2 pr-3 font-semibold">Share</th>
                          <th className="py-2 pr-3 font-semibold">Effective CPM</th>
                          {calc.usesCpc && <th className="py-2 pr-3 font-semibold">Clicks</th>}
                          <th className="py-2 pr-3 font-semibold">Revenue (your mix)</th>
                          <th className="py-2 font-semibold">If 100% of traffic</th>
                        </tr>
                      </thead>
                      <tbody>
                        {calc.lines.map((l) => (
                          <tr key={l.id} className="border-b border-gray-100 text-gray-700">
                            <td className="py-2.5 pr-3 font-semibold text-gray-900">{nameOf(l.id)}</td>
                            <td className="py-2.5 pr-3">{l.share}%</td>
                            <td className="py-2.5 pr-3">{formatMoney(l.effCpm)}</td>
                            {calc.usesCpc && <td className="py-2.5 pr-3">{formatInt(l.clicks)}</td>}
                            <td className="py-2.5 pr-3 font-semibold text-green-700">{formatMoney(l.total)}</td>
                            <td className="py-2.5">{formatMoney(l.ifAll)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="text-xs text-gray-500 mt-3">
                    This is an estimate. Real earnings depend on fill rate, viewability, audience location and more.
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

        {/* HOW IT WORKS */}
        <section className="bg-white border border-gray-200 rounded-3xl p-6 md:p-10 mb-8" aria-labelledby="how-heading">
          <h2 id="how-heading" className="text-2xl font-bold text-gray-900 mb-4">
            How the ad revenue calculation works
          </h2>
          <div className="text-gray-600 leading-relaxed space-y-4">
            <p>
              Ad networks that pay per impression quote a CPM: the amount earned for every 1,000 impressions. The
              calculator multiplies your impressions by that rate, applies a multiplier for each ad format, and adds the
              formats together according to the share of traffic each one gets. If you also earn from clicks, it adds
              click revenue using your CTR and CPC.
            </p>
          </div>
          <div className="mt-6 space-y-4">
            {[
              {
                t: "Revenue from impressions",
                f: "CPM revenue = (impressions in the format ÷ 1,000) × (base CPM × multiplier)",
                e: "500,000 impressions at a $5.00 CPM and a 1.0× multiplier = 500 × $5.00 = $2,500.",
              },
              {
                t: "Revenue from clicks (optional)",
                f: "Clicks = impressions × (CTR ÷ 100); CPC revenue = clicks × (base CPC × multiplier)",
                e: "500,000 impressions at 1.5% CTR = 7,500 clicks. At $0.50 per click that is $3,750.",
              },
              {
                t: "Your traffic mix",
                f: "Impressions in a format = total impressions × (share ÷ 100)",
                e: "With 100,000 impressions, a 60% display share means 60,000 display impressions.",
              },
              {
                t: "Totals",
                f: "Monthly = sum of all formats; daily = monthly ÷ 30; yearly = monthly × 12; blended RPM = monthly ÷ impressions × 1,000",
                e: "The “If 100% of traffic” column shows what one format would earn if it carried every impression, so you can compare formats fairly.",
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
                t: "Enter your monthly impressions",
                d: "Use the impression count from your ad network. If you only have pageviews from Google Analytics, multiply them by how many ad units appear on a typical page.",
              },
              {
                t: "Enter your CPM or eCPM",
                d: "Use the effective CPM your dashboard reports, or earnings ÷ impressions × 1,000. Using your real number matters more than any other input.",
              },
              {
                t: "Choose formats and set the split",
                d: "Tick each format you run or want to test and set its share of impressions. Adjust the multipliers if your own reports show different relative prices.",
              },
              {
                t: "Read the results and compare",
                d: "Check the monthly, daily and yearly totals, then use the “If 100% of traffic” column to see how formats compare. Change one input at a time to test what-if scenarios.",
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

        {/* WORKED EXAMPLE */}
        {EXAMPLE.status === "ok" && (
          <section className="bg-white border border-gray-200 rounded-3xl p-6 md:p-10 mb-8" aria-labelledby="example-heading">
            <h2 id="example-heading" className="text-2xl font-bold text-gray-900 mb-3">
              Worked example
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              A small site gets 100,000 ad impressions a month at a base CPM of $4.00. Its traffic is 60% display, 25%
              native (1.3×) and 15% video (2.2×).
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <caption className="sr-only">Worked example of ad revenue by format</caption>
                <thead>
                  <tr className="text-xs uppercase text-gray-500 border-b border-gray-200">
                    <th className="py-2 pr-3 font-semibold">Format</th>
                    <th className="py-2 pr-3 font-semibold">Impressions</th>
                    <th className="py-2 pr-3 font-semibold">Effective CPM</th>
                    <th className="py-2 font-semibold">Revenue</th>
                  </tr>
                </thead>
                <tbody>
                  {EXAMPLE.lines.map((l) => (
                    <tr key={l.id} className="border-b border-gray-100 text-gray-700">
                      <td className="py-2.5 pr-3 font-semibold text-gray-900">{nameOf(l.id)}</td>
                      <td className="py-2.5 pr-3">{formatInt(l.impShare)}</td>
                      <td className="py-2.5 pr-3">{formatMoney(l.effCpm)}</td>
                      <td className="py-2.5 font-semibold">{formatMoney(l.total)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed mt-4">
              The total is <strong>{formatMoney(EXAMPLE.monthly)}</strong> a month, or about{" "}
              <strong>{formatMoney(EXAMPLE.yearly)}</strong> a year, which works out to a blended RPM of{" "}
              {formatMoney(EXAMPLE.blendedRpm)}. If all 100,000 impressions were display ads at $4.00 the site would
              earn $400, so the mix adds {formatMoney(EXAMPLE.monthly - 400)} in this scenario. These multipliers are
              assumptions; your own network data may show a different gap.
            </p>
          </section>
        )}

        {/* WHAT-IF TABLE */}
        <section className="bg-white border border-gray-200 rounded-3xl p-6 md:p-10 mb-8" aria-labelledby="whatif-heading">
          <h2 id="whatif-heading" className="text-2xl font-bold text-gray-900 mb-3">
            Quick reference: monthly revenue at different traffic and RPM
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed mb-4">
            This table is plain arithmetic (pageviews ÷ 1,000 × RPM). It is not a benchmark of what any site earns,
            because RPM varies a lot by niche, country and network.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <caption className="sr-only">Monthly revenue by pageviews and RPM</caption>
              <thead>
                <tr className="text-xs uppercase text-gray-500 border-b border-gray-200">
                  <th className="py-2 pr-3 font-semibold">Monthly pageviews</th>
                  {WHATIF_RPMS.map((r) => (
                    <th key={r} className="py-2 pr-3 font-semibold">At ${r} RPM</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {WHATIF_PAGEVIEWS.map((pv) => (
                  <tr key={pv} className="border-b border-gray-100 text-gray-700">
                    <td className="py-2.5 pr-3 font-semibold text-gray-900">{formatInt(pv)}</td>
                    {WHATIF_RPMS.map((r) => (
                      <td key={r} className="py-2.5 pr-3">{formatMoney((pv / 1000) * r)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* GLOSSARY / WHY DIFFERENT */}
        <section className="bg-white border border-gray-200 rounded-3xl p-6 md:p-10 mb-8" aria-labelledby="terms-heading">
          <h2 id="terms-heading" className="text-2xl font-bold text-gray-900 mb-4">
            Ad revenue terms explained
          </h2>
          <dl className="grid sm:grid-cols-2 gap-4 text-sm">
            {[
              ["Impression", "One time an ad is loaded and shown on a page or screen."],
              ["CPM", "Cost per mille: what advertisers pay for 1,000 impressions."],
              ["eCPM", "Effective CPM: your total earnings ÷ impressions × 1,000, across all ad types."],
              ["RPM", "Revenue per 1,000 pageviews or sessions. It depends on how many ads each page shows."],
              ["CPC", "Cost per click: what an advertiser pays when someone clicks an ad."],
              ["CTR", "Click-through rate: clicks ÷ impressions, as a percentage."],
              ["Fill rate", "The share of ad requests that actually return an ad."],
              ["Viewability", "Whether an ad was on screen long enough to count as seen. Low viewability usually lowers pay."],
            ].map(([term, def]) => (
              <div key={term} className="bg-gray-50 border border-gray-100 rounded-xl p-4">
                <dt className="font-bold text-gray-900">{term}</dt>
                <dd className="text-gray-600 mt-1">{def}</dd>
              </div>
            ))}
          </dl>
          <p className="text-gray-600 text-sm leading-relaxed mt-6">
            If your actual earnings come in lower than the estimate, check fill rate and viewability first, then the
            countries your visitors come from and how much of your traffic uses ad blockers. Compare the calculator’s
            blended RPM with your dashboard after a few weeks of data rather than a few days.
          </p>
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
          Estimates only, not financial advice. Read our <Link href="/terms-of-service#estimates" className="underline">terms</Link> and{" "}
          <Link href="/privacy-policy" className="underline">privacy policy</Link>.
        </p>
      </div>
    </div>
  );
}