// Shared data + pure calculation logic for the Ad Revenue Calculator.
// Used by the page (schema), the client component (UI) and tests.

export const FORMATS = [
  { id: "display", name: "Display ads", icon: "🖥️", mult: 1.0, note: "Banner and rectangle units (baseline)" },
  { id: "native", name: "Native ads", icon: "📰", mult: 1.3, note: "Blends into page content" },
  { id: "video", name: "Video ads", icon: "🎬", mult: 2.2, note: "In-content or outstream video" },
  { id: "interstitial", name: "Interstitial ads", icon: "📱", mult: 1.8, note: "Full-screen between pages or screens" },
  { id: "rich", name: "Rich media ads", icon: "🎨", mult: 2.5, note: "Interactive or expandable units" },
];

export const FAQS = [
  {
    q: "How do I find my website’s CPM?",
    a: "Open your ad network dashboard and look for Page RPM, Impression RPM or eCPM. If it only shows total earnings and impressions, divide earnings by (impressions ÷ 1,000). That number is your effective CPM and is the best value to enter in the calculator.",
  },
  {
    q: "What is the difference between CPM, RPM and eCPM?",
    a: "CPM is the price paid per 1,000 ad impressions. eCPM is the effective CPM: your total earnings divided by impressions, times 1,000, so it already reflects every ad type you run. RPM is earnings per 1,000 pageviews (or sessions), so it depends on how many ads each page shows. For estimates, enter whichever your network reports and keep the same impressions or pageviews basis.",
  },
  {
    q: "Where do the format multipliers come from?",
    a: "They are illustrative assumptions, not published network rates: display is the 1.0× baseline, and the other formats start at higher multipliers because video and rich media often sell at higher prices. Every network and audience is different, so edit each multiplier to match your own reports. If you don’t know, leave display at 1.0× and compare formats as what-if scenarios only.",
  },
  {
    q: "Should I fill in CPC and CTR?",
    a: "Only if part of your revenue is truly click-based, for example direct CPC campaigns. Most display networks, including AdSense, already include clicks in the RPM or eCPM they report, so adding CPC and CTR on top would count the same money twice. When in doubt, leave both fields empty.",
  },
  {
    q: "How do I split my impressions between formats?",
    a: "Use the share boxes next to each selected format. The shares must add up to 100%. If you only run one format, select it alone and it gets 100%. The calculator shows both your mix result and what you would earn if all impressions used that one format, which makes comparisons easier.",
  },
  {
    q: "Why is my real revenue different from the estimate?",
    a: "Calculators work from averages. Real earnings depend on fill rate, ad viewability, ad blocker use in your audience, visitor country, your niche, seasonality (advertiser budgets are usually larger in the last quarter of the year), and invalid traffic that earns nothing. Treat the result as a planning baseline and compare it with your dashboard after a few weeks.",
  },
  {
    q: "Can I use this for app or YouTube revenue?",
    a: "For apps, yes: use your ad network’s eCPM and impression counts (for example from AdMob). YouTube is different because earnings depend on watch time, video category and viewer location, so use the YouTube Ad Revenue Calculator for that.",
  },
  {
    q: "Can I raise my CTR by clicking my own ads?",
    a: "No. Clicking your own ads or asking others to click them is invalid activity under Google’s publisher policies and can get an account disabled. CTR in this calculator is only an input for estimating, not a number to manipulate.",
  },
  {
    q: "Is the data I enter stored or sent anywhere?",
    a: "No. The calculation runs in your browser and the numbers you type are not sent to our servers. See the Privacy Policy for how cookies and ads work on the site in general.",
  },
];

export const RELATED = [
  { slug: "adsense-revenue-calculator", name: "AdSense Revenue Calculator", desc: "Estimate Google AdSense earnings from traffic and RPM.", emoji: "💵" },
  { slug: "cpm-calculator", name: "CPM Calculator", desc: "Work out cost per thousand impressions for a campaign.", emoji: "📊" },
  { slug: "cpc-calculator", name: "CPC Calculator", desc: "Find your cost per click from spend and clicks.", emoji: "🖱️" },
  { slug: "youtube-ad-revenue-calculator", name: "YouTube Ad Revenue Calculator", desc: "Estimate YouTube earnings from views and CPM.", emoji: "▶️" },
  { slug: "percentage-calculator", name: "Percentage Calculator", desc: "Calculate percentage change, increase and decrease.", emoji: "%" },
  { slug: "currency-converter", name: "Currency Converter", desc: "Convert your earnings into another currency.", emoji: "💱" },
];

const round2 = (n) => Math.round(n * 100) / 100;

/** Even split of 100% across n formats (last one absorbs rounding). */
export function evenShares(n) {
  if (n <= 0) return [];
  const base = Math.floor(10000 / n) / 100;
  const shares = Array(n).fill(base);
  shares[n - 1] = round2(100 - base * (n - 1));
  return shares;
}

const toNum = (v) => (v === "" || v === null || v === undefined ? NaN : Number(v));

/**
 * rows: [{ id, on, mult, share }]  (strings or numbers)
 * Returns { status: "empty" } | { status: "error", error } | { status: "ok", ... }
 */
export function calculateRevenue({ impressions, cpm, cpc = "", ctr = "", rows }) {
  if (impressions === "" || cpm === "") return { status: "empty" };

  const imp = toNum(impressions);
  const baseCpm = toNum(cpm);
  const baseCpc = cpc === "" ? 0 : toNum(cpc);
  const baseCtr = ctr === "" ? 0 : toNum(ctr);

  if (!Number.isFinite(imp) || imp <= 0) return { status: "error", error: "Impressions must be a number greater than 0." };
  if (imp > 1e12) return { status: "error", error: "Impressions value is too large." };
  if (!Number.isFinite(baseCpm) || baseCpm < 0) return { status: "error", error: "CPM must be 0 or more." };
  if (!Number.isFinite(baseCpc) || baseCpc < 0) return { status: "error", error: "CPC must be 0 or more." };
  if (!Number.isFinite(baseCtr) || baseCtr < 0 || baseCtr > 100) return { status: "error", error: "CTR must be between 0 and 100." };

  const active = rows.filter((r) => r.on);
  if (active.length === 0) return { status: "error", error: "Select at least one ad format." };

  let shareSum = 0;
  for (const r of active) {
    const m = toNum(r.mult);
    const s = toNum(r.share);
    if (!Number.isFinite(m) || m <= 0) return { status: "error", error: "Each multiplier must be greater than 0." };
    if (!Number.isFinite(s) || s < 0 || s > 100) return { status: "error", error: "Each share must be between 0 and 100." };
    shareSum += s;
  }
  if (Math.abs(shareSum - 100) > 0.01) {
    return { status: "error", error: `Shares add up to ${round2(shareSum)}%. They must total 100%.`, needsSplit: true };
  }

  const lines = active.map((r) => {
    const mult = toNum(r.mult);
    const share = toNum(r.share);
    const impShare = (imp * share) / 100;
    const effCpm = baseCpm * mult;
    const effCpc = baseCpc * mult;
    const cpmRevenue = (impShare / 1000) * effCpm;
    const clicks = (impShare * baseCtr) / 100;
    const cpcRevenue = clicks * effCpc;
    const total = cpmRevenue + cpcRevenue;
    const ifAll = (imp / 1000) * effCpm + ((imp * baseCtr) / 100) * effCpc;
    return { id: r.id, mult, share, impShare, effCpm, effCpc, clicks, cpmRevenue, cpcRevenue, total, ifAll };
  });

  const monthly = lines.reduce((s, l) => s + l.total, 0);
  return {
    status: "ok",
    lines,
    monthly,
    daily: monthly / 30,
    yearly: monthly * 12,
    blendedRpm: (monthly / imp) * 1000,
    totalClicks: lines.reduce((s, l) => s + l.clicks, 0),
    usesCpc: baseCpc > 0 && baseCtr > 0,
  };
}

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
export const formatMoney = (n) => usd.format(n);
export const formatInt = (n) => Math.round(n).toLocaleString("en-US");