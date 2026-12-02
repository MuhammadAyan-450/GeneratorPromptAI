// Shared data + pure calculation logic for the AdSense Revenue Calculator.

// Illustrative starting RPMs (USD per 1,000 page views). They are rough
// planning values, NOT measured averages. Real RPM depends heavily on
// visitor country, content, ad layout and season, so users should replace
// the value with their own Page RPM from their AdSense reports.
export const NICHES = [
  { id: "tech", name: "Technology", icon: "💻", rpm: 4.5 },
  { id: "finance", name: "Finance & Insurance", icon: "🏦", rpm: 12 },
  { id: "health", name: "Health & Medical", icon: "🏥", rpm: 8.5 },
  { id: "legal", name: "Legal", icon: "⚖️", rpm: 15 },
  { id: "realestate", name: "Real Estate", icon: "🏠", rpm: 10 },
  { id: "education", name: "Education", icon: "📚", rpm: 5 },
  { id: "entertainment", name: "Entertainment", icon: "🎬", rpm: 2 },
  { id: "food", name: "Food & Recipes", icon: "🍕", rpm: 3.5 },
  { id: "travel", name: "Travel", icon: "✈️", rpm: 6 },
  { id: "sports", name: "Sports & Fitness", icon: "⚽", rpm: 3 },
  { id: "automotive", name: "Automotive", icon: "🚗", rpm: 7 },
  { id: "shopping", name: "Shopping & Deals", icon: "🛒", rpm: 5.5 },
];

export const FAQS = [
  {
    q: "How much can you make from Google AdSense?",
    a: "It depends on three things: how many page views you get, your Page RPM (earnings per 1,000 page views), and how consistently both hold up. The formula is (page views ÷ 1,000) × RPM, so 100,000 page views at a $5 RPM is $500 a month. The hard part is the RPM, which changes with your niche, your visitors’ countries, your ad layout and the season.",
  },
  {
    q: "How do I calculate my AdSense earnings manually?",
    a: "Divide your monthly page views by 1,000 and multiply by your Page RPM. For example, 80,000 page views at a $3.50 RPM gives 80 × $3.50 = $280 a month. Divide by 30 for an average daily figure, or multiply by 12 for a yearly estimate.",
  },
  {
    q: "What is Page RPM and where do I find it?",
    a: "Page RPM is the estimated earnings you make for every 1,000 page views, after Google’s revenue share is taken out. In your AdSense account, open the Reports section and look for the Page RPM metric. Use a period of at least a few weeks so a single good or bad day doesn’t skew the number.",
  },
  {
    q: "Where do the niche RPM values come from?",
    a: "They are illustrative starting points to help you plan, not measured averages from AdSense or from any publisher survey. Nobody can publish one true RPM for a niche, because it changes with country, season and layout. If you have an AdSense account, replace the value with your own Page RPM. If you don’t, treat the result as a rough what-if.",
  },
  {
    q: "How many page views do I need to earn $100 a month?",
    a: "Divide $100 by your RPM and multiply by 1,000. At a $2 RPM you need about 50,000 page views a month, at $5 about 20,000, and at $10 about 10,000. Enter a monthly income goal in the calculator to get the number for your own RPM.",
  },
  {
    q: "Why is my real AdSense income lower than the estimate?",
    a: "A calculator can’t see everything that affects pay: the countries your visitors come from, how many ads are actually viewable, ad blocker use, how much traffic is invalid or low quality, and seasonality, since advertiser budgets are usually bigger toward the end of the year. Compare the estimate with your Reports data after a few weeks and adjust the RPM you enter.",
  },
  {
    q: "What is the difference between RPM and CPM?",
    a: "RPM is revenue per 1,000 page views, so it depends on how many ads each page shows. CPM is the price paid per 1,000 ad impressions. A page with several ad units can have a high RPM even when each unit’s CPM is modest. This calculator uses page views and RPM. For impression-based planning, use the Ad Revenue Calculator.",
  },
  {
    q: "Does this work for YouTube AdSense earnings?",
    a: "No. YouTube earnings depend on watch time, video category and viewer location rather than page views. Use the YouTube Ad Revenue Calculator for that.",
  },
  {
    q: "Can I click my own ads to earn more?",
    a: "No. Clicking your own ads or asking others to click them is invalid activity under Google’s publisher policies, and it can get your AdSense account disabled. Earn from real visitors who find your content useful.",
  },
  {
    q: "Is the data I enter stored or sent anywhere?",
    a: "No. The calculation runs in your browser and the numbers you type are not sent to our servers. See the Privacy Policy for how cookies and ads work on the site in general.",
  },
];

export const RELATED = [
  { slug: "ad-revenue-calculator", name: "Ad Revenue Calculator", desc: "Estimate earnings from impressions and CPM across ad formats.", emoji: "📈" },
  { slug: "youtube-ad-revenue-calculator", name: "YouTube Ad Revenue Calculator", desc: "Estimate YouTube earnings from views and CPM.", emoji: "▶️" },
  { slug: "cpm-calculator", name: "CPM Calculator", desc: "Work out cost per thousand impressions for a campaign.", emoji: "📊" },
  { slug: "cpc-calculator", name: "CPC Calculator", desc: "Find your cost per click from spend and clicks.", emoji: "🖱️" },
  { slug: "percentage-calculator", name: "Percentage Calculator", desc: "Calculate percentage change, increase and decrease.", emoji: "%" },
  { slug: "currency-converter", name: "Currency Converter", desc: "Convert your earnings into another currency.", emoji: "💱" },
];

const toNum = (v) => (v === "" || v === null || v === undefined ? NaN : Number(v));

/**
 * Returns { status: "empty" } | { status: "error", error } | { status: "ok", ... }
 * goal (optional) = target monthly income in USD.
 */
export function calculateAdsense({ pageViews, rpm, goal = "" }) {
  if (pageViews === "" || rpm === "") return { status: "empty" };

  const pv = toNum(pageViews);
  const r = toNum(rpm);
  const g = goal === "" ? null : toNum(goal);

  if (!Number.isFinite(pv) || pv <= 0) return { status: "error", error: "Page views must be a number greater than 0." };
  if (pv > 1e12) return { status: "error", error: "Page views value is too large." };
  if (!Number.isFinite(r) || r < 0) return { status: "error", error: "RPM must be 0 or more." };
  if (r > 1000) return { status: "error", error: "RPM looks too high. Enter dollars per 1,000 page views." };
  if (g !== null && (!Number.isFinite(g) || g < 0)) return { status: "error", error: "Income goal must be 0 or more." };

  const monthly = (pv / 1000) * r;
  return {
    status: "ok",
    monthly,
    daily: monthly / 30,
    yearly: monthly * 12,
    perPageView: r / 1000,
    goal: g,
    viewsNeeded: g !== null && g > 0 && r > 0 ? (g / r) * 1000 : null,
    goalUnreachable: g !== null && g > 0 && r === 0,
  };
}

/** Same page views at each niche's illustrative RPM (a comparison, never summed). */
export function compareNiches(pageViews) {
  const pv = toNum(pageViews);
  if (!Number.isFinite(pv) || pv <= 0) return [];
  return NICHES.map((n) => ({ ...n, monthly: (pv / 1000) * n.rpm }));
}

const usd2 = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const usd4 = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 4, maximumFractionDigits: 4 });
export const formatMoney = (n) => usd2.format(n);
export const formatMoney4 = (n) => usd4.format(n);
export const formatInt = (n) => Math.round(n).toLocaleString("en-US");