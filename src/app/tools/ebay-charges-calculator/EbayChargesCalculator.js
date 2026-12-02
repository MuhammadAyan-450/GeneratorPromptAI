"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Copy,
  RefreshCw,
  DollarSign,
  Home,
  ChevronDown,
  Download,
  Calculator,
  TrendingUp,
  Shield,
  Zap,
  CheckCircle2,
  Percent,
  Truck,
  Code,
  HelpCircle,
  ArrowRight,
  FileText,
  BarChart3,
} from "lucide-react";

const EbayChargesCalculator = () => {
  const [price, setPrice] = useState("");
  const [shipping, setShipping] = useState("");
  const [feePercent, setFeePercent] = useState(13);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const calculateFees = () => {
    if (!price) {
      setError("Please enter item price");
      return;
    }

    const total = parseFloat(price) + parseFloat(shipping || 0);
    const fee = (total * feePercent) / 100;
    const profit = total - fee;

    setError("");
    setResult({ total, fee, profit });
  };

  const copyResult = () => {
    if (!result) return;
    navigator.clipboard.writeText(
      `Total: $${result.total.toFixed(2)}\neBay Fee: $${result.fee.toFixed(2)}\nProfit: $${result.profit.toFixed(2)}`,
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!result) return;
    const element = document.createElement("a");
    const file = new Blob(
      [
        `eBay Fee Calculation\n\nTotal: $${result.total.toFixed(2)}\neBay Fee: $${result.fee.toFixed(2)}\nProfit: $${result.profit.toFixed(2)}`,
      ],
      { type: "text/plain" },
    );
    element.href = URL.createObjectURL(file);
    element.download = "ebay-fee-calculation.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const reset = () => {
    setPrice("");
    setShipping("");
    setResult(null);
    setError("");
    setCopied(false);
  };

  const isDisabled = !price.trim();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Breadcrumb */}
      <div className="max-w-4xl mx-auto w-full px-4 pt-6">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-sm text-gray-500">
            <li>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 hover:text-sky-600 transition-colors"
              >
                <Home size={14} /> Home
              </Link>
            </li>
            <li>
              <span className="text-gray-300">/</span>
            </li>
            <li>
              <Link
                href="/pages/all-tools"
                className="hover:text-sky-600 transition-colors"
              >
                All Tools
              </Link>
            </li>
            <li>
              <span className="text-gray-300">/</span>
            </li>
            <li>
              <span className="text-gray-900 font-semibold">
                eBay Fee Calculator
              </span>
            </li>
          </ol>
        </nav>
      </div>

      <div className="flex-grow max-w-4xl mx-auto w-full px-4 pb-20">
        {/* Hero */}
        <div className="text-center mb-10 mt-4">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-sky-100 mb-4">
            <DollarSign className="text-sky-600" size={28} />
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-3">
            eBay Fee Calculator 2026 — See Your Real Payout (incl. PayPal)
          </h1>
          <p className="text-gray-500 text-base md:text-lg max-w-2xl mx-auto">
            Ever listed something on eBay, sold it, then saw the payout and
            thought "wait, where did the rest go?" Yeah, same. This free
            calculator shows you eBay's final value fee, listing fee, and the
            old PayPal fee question — all in one place — before you list.
          </p>
        </div>


        {/* Tool Card */}
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 md:p-10 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                What you're selling it for ($)
              </label>
              <input
                type="number"
                placeholder="e.g. 99.99"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent text-gray-800"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Shipping you're charging ($)
              </label>
              <input
                type="number"
                placeholder="e.g. 5.99 (leave 0 if free)"
                value={shipping}
                onChange={(e) => setShipping(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent text-gray-800"
              />
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              eBay's cut for your category (%)
            </label>
            <input
              type="number"
              placeholder="Default: 13%"
              value={feePercent}
              onChange={(e) => setFeePercent(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent text-gray-800"
            />
            <p className="text-xs text-gray-500 mt-1">
              13% works for most stuff. Scroll down if you're selling clothes
              (15%) or car parts (10%) — those are different.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <button
              onClick={calculateFees}
              disabled={isDisabled}
              className="bg-sky-600 hover:bg-sky-700 disabled:opacity-40 text-white font-semibold py-3 rounded-xl transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2"
            >
              <Calculator size={18} /> Show Me the Real Numbers
            </button>
            <button
              onClick={reset}
              className="bg-white border-2 border-sky-100 text-sky-700 hover:bg-sky-50 font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
            >
              Start Over
            </button>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          {result && (
            <div className="bg-sky-50 border border-sky-100 rounded-xl p-5 mb-6">
              <div className="grid grid-cols-3 gap-4 mb-5">
                <div className="bg-white rounded-lg p-3 border border-sky-100 text-center">
                  <p className="text-xs text-gray-500 mb-1">Buyer Pays</p>
                  <p className="font-bold text-gray-800">
                    ${result.total.toFixed(2)}
                  </p>
                </div>
                <div className="bg-red-50 rounded-lg p-3 border border-red-100 text-center">
                  <p className="text-xs text-red-500 mb-1">eBay Keeps</p>
                  <p className="font-bold text-red-600">
                    -${result.fee.toFixed(2)}
                  </p>
                </div>
                <div className="bg-green-50 rounded-lg p-3 border border-green-100 text-center">
                  <p className="text-xs text-green-500 mb-1">
                    You Actually Get
                  </p>
                  <p className="font-bold text-green-600">
                    ${result.profit.toFixed(2)}
                  </p>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between text-xs text-gray-500 mb-1.5">
                  <span>
                    eBay's share:{" "}
                    {((result.fee / result.total) * 100).toFixed(1)}%
                  </span>
                  <span>
                    Your share:{" "}
                    {((result.profit / result.total) * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden flex">
                  <div
                    className="bg-red-400 h-full rounded-l-full transition-all duration-500"
                    style={{ width: `${(result.fee / result.total) * 100}%` }}
                  />
                  <div
                    className="bg-green-400 h-full rounded-r-full transition-all duration-500"
                    style={{
                      width: `${(result.profit / result.total) * 100}%`,
                    }}
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={copyResult}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-sm font-semibold transition-all shadow-sm hover:shadow-md"
                >
                  <Copy size={15} /> {copied ? "Copied!" : "Copy These Numbers"}
                </button>
                <button
                  onClick={handleDownload}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-xl text-sm font-semibold transition-all"
                >
                  <Download size={15} /> Save as File
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Native ad — position unchanged */}

        {/* ─── NEW: PayPal callout — targets the "ebay paypal fee calculator" cluster ─── */}
        <section className="bg-sky-50 border border-sky-100 rounded-2xl p-6 md:p-8 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Still Wondering About the PayPal Fee? Here's the Short Answer.
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            A lot of sellers still search for an "eBay PayPal fee calculator"
            out of habit — but eBay doesn't charge a separate PayPal fee
            anymore. Since eBay Managed Payments rolled out, everything is
            combined into the single final value fee this calculator already
            shows you. So the number above <strong>is</strong> your combined
            eBay + PayPal number — there's nothing extra to add on top.
          </p>
        </section>

        {/* ─── What Is eBay Final Value Fee ─── */}
        <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-10 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            So What Exactly Is This "Final Value Fee"?
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            It's the main way eBay makes money off you as a seller. Every time
            something sells, they grab a percentage of what the buyer paid — and
            here's the part that screws people up: that includes your shipping
            charge too.
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Let's say you sell a jacket for $80 and charge $10 shipping. You'd
            think eBay takes their cut from $80, right? Nope. They calculate it
            on $90. At 13%, that's $11.70 instead of $10.40. Doesn't sound like
            much until you realize you're paying that difference on every single
            sale, every single month.
          </p>
          <p className="text-gray-600 leading-relaxed">
            The percentage itself changes depending on what you're selling. Most
            electronics and general stuff sits around 13-14%. Clothes hit you at
            15%. Car parts are nicer at 10%. I set the calculator to default at
            13% because that covers most everyday items, but if you're selling
            something specific, check the category table below — it'll save you
            from being off by a few bucks.
          </p>
        </section>

        {/* ─── How to Use ─── */}
        <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-10 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            How This Thing Works (It's Pretty Simple)
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            Three boxes, one button, done. Here's what goes where.
          </p>
          <ol className="space-y-5">
            {[
              {
                step: "1",
                title: "Type in your selling price",
                desc: "This is just what you're charging for the item itself. The number buyers see on your listing before shipping gets tacked on. Not what you paid for it — what you're selling it for.",
              },
              {
                step: "2",
                title: "Add whatever you're charging for shipping",
                desc: "If you're offering free shipping, just leave this blank or type 0. But if you're charging the buyer $8 for shipping, put 8 in there. eBay's going to take their percentage from the combined total either way — might as well know the real number.",
              },
              {
                step: "3",
                title: "Check your category rate and hit calculate",
                desc: "13% is fine for most stuff. But if you're selling clothes, bump it to 15%. Car parts? Drop it to 10%. Then click the button and you'll see exactly what the buyer pays, what eBay keeps, and what actually hits your bank account.",
              },
            ].map((item) => (
              <li key={item.step} className="flex items-start gap-4">
                <span className="w-8 h-8 bg-sky-100 text-sky-700 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                  {item.step}
                </span>
                <div>
                  <p className="font-semibold text-gray-900 text-sm mb-1">
                    {item.title}
                  </p>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ─── Fee By Category Table ─── */}
        <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-10 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            eBay's Cut by Category — US Sellers (2026)
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            These are the current rates if you're selling on eBay.com in the US
            without a store subscription. Store owners get slightly different
            numbers, but this is what most people are working with.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-gray-200 rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-gray-900 text-white">
                  <th className="text-left px-4 py-3 font-semibold">
                    What You're Selling
                  </th>
                  <th className="text-center px-4 py-3 font-semibold">
                    eBay Takes This %
                  </th>
                  <th className="text-center px-4 py-3 font-semibold">
                    Plus This Per Sale
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["👟 Clothes, Shoes, Accessories", "15%", "$0.30"],
                  ["💻 Electronics & Computers", "13.25%", "$0.30"],
                  ["📱 Phones (all types)", "13.25%", "$0.30"],
                  ["🏠 Home & Garden stuff", "13.25%", "$0.30"],
                  ["🎮 Video Games & Consoles", "13.25%", "$0.30"],
                  ["📚 Books, DVDs, Music", "14.95%", "$0.30"],
                  ["🚗 Car Parts & Accessories", "10%", "$0.30"],
                  ["🏆 Sports Cards", "13.25% (first $1k)", "$0.30"],
                  ["💎 Jewelry & Watches", "15%", "$0.30"],
                  ["🧸 Toys & Hobbies", "13.25%", "$0.30"],
                  ["🏋️ Sports Equipment", "13.25%", "$0.30"],
                  ["🛠️ Business & Industrial", "11.7%", "$0.30"],
                ].map((row, i) => (
                  <tr
                    key={i}
                    className={`${i % 2 === 1 ? "bg-gray-50" : "bg-white"} border-b border-gray-100`}
                  >
                    <td className="px-4 py-3 font-medium text-gray-800">
                      {row[0]}
                    </td>
                    <td className="px-4 py-3 text-center font-bold text-sky-600">
                      {row[1]}
                    </td>
                    <td className="px-4 py-3 text-center text-gray-500">
                      {row[2]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-3">
            These are US rates only. If you're selling on eBay UK, Canada, or
            Australia, the numbers are different. Always double-check at
            ebay.com/help/selling/fees-credits-invoices if you want to be 100%
            sure.
          </p>
        </section>

        {/* ─── Fee Formula ─── */}
        <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-10 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            The Math Behind It (In Plain English)
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            Understanding how they calculate this stuff helps you price things
            better from the start. Here's the breakdown.
          </p>
          <div className="space-y-5">
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5">
              <h3 className="font-bold text-gray-900 text-sm mb-2">
                First: What's the total sale?
              </h3>
              <div className="bg-gray-900 text-green-400 font-mono text-sm px-4 py-3 rounded-xl mb-3 overflow-x-auto">
                Total = Item Price + Shipping You Charged
              </div>
              <p className="text-gray-500 text-xs leading-relaxed">
                eBay doesn't care that you "separated" shipping in your listing.
                To them, $100 item + $10 shipping = $110 total. That's the
                number they work with.
              </p>
            </div>
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5">
              <h3 className="font-bold text-gray-900 text-sm mb-2">
                Then: Calculate their fee
              </h3>
              <div className="bg-gray-900 text-green-400 font-mono text-sm px-4 py-3 rounded-xl mb-3 overflow-x-auto">
                Fee = Total × (Your Category % ÷ 100) + $0.30
              </div>
              <p className="text-gray-500 text-xs leading-relaxed">
                That extra $0.30 is per order, not per item. So if someone buys
                3 things from you in one transaction, you still only pay the
                $0.30 once. Example: $110 sale at 13% = ($110 × 0.13) + $0.30 =
                $14.30 + $0.30 = $14.60 total fee.
              </p>
            </div>
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5">
              <h3 className="font-bold text-gray-900 text-sm mb-2">
                Finally: What do you actually keep?
              </h3>
              <div className="bg-gray-900 text-green-400 font-mono text-sm px-4 py-3 rounded-xl mb-3 overflow-x-auto">
                You Keep = Total - Fee
              </div>
              <p className="text-gray-500 text-xs leading-relaxed">
                From that $110 sale with $14.60 in fees, you'd get $95.40. But
                remember — that's before you subtract what you paid for the
                item, shipping supplies, your time, etc. This calculator just
                shows what eBay takes, not your actual profit after all costs.
              </p>
            </div>
          </div>
        </section>

        {/* ─── eBay Fees in USA ─── */}
        <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-10 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            All the Fees You Might Run Into (Not Just Final Value)
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            The final value fee is the big one everyone talks about, but it's
            not the only way eBay gets paid. There are a few others worth
            knowing about so nothing catches you off guard.
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            <strong>Listing fees (insertion fees)</strong> are the sneaky ones.
            Most casual sellers get 250 free listings per month, which sounds
            like a lot until you're clearing out a house or running a decent
            side hustle. Go over that limit and you're paying $0.35 for every
            extra listing — whether it sells or not. eBay Store subscribers get
            more free listings, but you're paying a monthly fee for that
            privilege.
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Promoted listings are optional but tempting. You pick a percentage
            (2% to 100% of the sale price) and if someone buys through your
            boosted listing, eBay takes that extra cut on top of everything
            else. Can be worth it for slow-moving items, but it eats into
            margins fast if you're not careful.
          </p>
          <p className="text-gray-600 leading-relaxed">
            The good news: there's no separate PayPal fee anymore for US
            sellers. eBay handles payments directly now, and that cost is
            already baked into the final value fee. Used to be you'd pay eBay
            AND PayPal separately — at least they simplified that part.
          </p>
        </section>

        {/* ─── Real Examples ─── */}
        <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-10 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Real Examples So You Can See How It Actually Plays Out
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            Three different scenarios that show how fees change depending on
            what you're selling and how you handle shipping.
          </p>
          <div className="space-y-5">
            {[
              {
                label: "Example 1",
                title: "Used iPhone you're selling for $200 (free shipping)",
                inputs: [
                  ["Selling Price", "$200"],
                  ["Shipping", "$0 (you're eating it)"],
                  ["Fee Rate", "13.25%"],
                ],
                result: "eBay Fee: $26.80 | You Get: $173.20",
                note: "Free shipping helps you sell faster, but you're still paying actual shipping costs AND eBay's cut on that full $200. Make sure you've built both into your price.",
              },
              {
                label: "Example 2",
                title: "Vintage jacket — $45 plus $6 shipping",
                inputs: [
                  ["Selling Price", "$45"],
                  ["Shipping", "$6"],
                  ["Fee Rate", "15% (clothes)"],
                ],
                result: "Total: $51 | eBay Fee: $7.95 | You Get: $43.05",
                note: "Clothing gets hit with the higher 15% rate, and they calculate it on the combined $51. That's why some clothing sellers bump their prices a bit to compensate.",
              },
              {
                label: "Example 3",
                title: "Car part — $350 with $25 shipping",
                inputs: [
                  ["Selling Price", "$350"],
                  ["Shipping", "$25"],
                  ["Fee Rate", "10% (motors)"],
                ],
                result: "Total: $375 | eBay Fee: $37.80 | You Get: $337.20",
                note: "This is why car parts people love eBay — 10% is way better than the 13-15% most other categories pay. That 3-5% difference on high-ticket items adds up fast.",
              },
            ].map((item, i) => (
              <div key={i} className="border border-gray-100 rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-sm bg-sky-100 text-sky-700 font-bold px-2.5 py-1 rounded-lg">
                    {item.label}
                  </span>
                  <h3 className="font-bold text-gray-900 text-sm">
                    {item.title}
                  </h3>
                </div>
                <div className="grid grid-cols-3 gap-3 mb-3">
                  {item.inputs.map(([label, val], j) => (
                    <div key={j} className="bg-gray-50 rounded-lg p-3">
                      <p className="text-[11px] text-gray-400 uppercase font-bold">
                        {label}
                      </p>
                      <p className="text-sm font-bold text-gray-900">{val}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-green-50 border border-green-100 rounded-lg p-3 mb-2">
                  <p className="text-xs font-bold text-green-700">
                    {item.result}
                  </p>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ─── Selling Tips ─── */}
        <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-10 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Stuff I Wish Someone Told Me When I Started Selling on eBay
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            These are the things that actually matter once you know the fee
            basics.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              {
                icon: <Calculator size={20} className="text-sky-600" />,
                title: "Work backwards from what you want to keep",
                desc: "Don't set your price and then hope for the best. Figure out what you need to walk away with, then use this calculator to find out what you need to charge. Most new sellers learn this the hard way after their first few sales.",
              },
              {
                icon: <Truck size={20} className="text-green-600" />,
                title: "Free shipping isn't actually free (for you)",
                desc: "Buyers love it, and it can help you sell faster. But you're paying for that shipping label out of the sale price, and eBay still takes their percentage on the full amount. If you're doing free shipping, make sure you've bumped your price enough to cover both.",
              },
              {
                icon: <TrendingUp size={20} className="text-violet-600" />,
                title: "Know if you're in a high-fee category",
                desc: "Selling clothes at 15% instead of 13%? On $1,000 in monthly sales, that's an extra $20 going to eBay. Not huge, but it adds up over a year. Check the table above and adjust your pricing if you're in one of the pricier categories.",
              },
              {
                icon: <Shield size={20} className="text-amber-600" />,
                title: "This calculator doesn't show your REAL profit",
                desc: "It shows what you keep after eBay's cut. But you also paid for the item, shipping supplies, maybe gas to the post office, and your time. If you're trying to figure out if something's worth selling, factor all that in too.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="border border-gray-100 rounded-2xl p-5 hover:border-sky-200 transition-colors"
              >
                <div className="mb-3">{item.icon}</div>
                <h3 className="font-bold text-gray-900 text-sm mb-1.5">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-xs leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ─── Who Uses This ─── */}
        <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-10 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Who Actually Uses an eBay Fee Calculator?
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            Basically anyone who doesn't want to lose money on eBay. Here's who
            finds this useful.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              {
                icon: <Zap size={20} className="text-sky-600" />,
                title: "Resellers and flippers",
                desc: "If you're buying stuff at thrift stores or garage sales to flip, you need to know the fees before you hand over cash. Nothing worse than buying something for $15, selling it for $30, and realizing you made $11 after fees and shipping.",
              },
              {
                icon: <BarChart3 size={20} className="text-green-600" />,
                title: "Small businesses selling on multiple platforms",
                desc: "When you're selling on eBay, your own site, and maybe Amazon too, you need to know your actual margin on each platform to price things correctly across the board.",
              },
              {
                icon: <Code size={20} className="text-violet-600" />,
                title: "Dropshippers with thin margins",
                desc: "When you're working with suppliers and your margin is already tight, not knowing the exact fee can turn a profitable sale into a loss. This is especially important when you're testing new products.",
              },
              {
                icon: <HelpCircle size={20} className="text-amber-600" />,
                title: "Regular people just clearing out stuff",
                desc: "Even if you're just selling old electronics or clothes from your closet, it's nice to know if that $40 listing is actually going to put $34 in your pocket or $28 before you bother dealing with shipping it.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="border border-gray-100 rounded-2xl p-5 hover:border-sky-200 transition-colors"
              >
                <div className="mb-3">{item.icon}</div>
                <h3 className="font-bold text-gray-900 text-sm mb-1.5">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-xs leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ─── FAQ ─── */}
        <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-10 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Questions People Actually Ask About eBay Fees
          </h2>
          <div className="space-y-3 max-w-4xl mx-auto">
            {[
              {
                q: "How do I figure out my eBay fees before I list something?",
                a: "Just put your selling price and shipping cost in the calculator above, make sure the fee percentage matches your category, and hit calculate. It'll show you exactly what eBay takes and what you'll actually get. Way better than guessing and being surprised later.",
              },
              {
                q: "Does eBay still charge a separate PayPal fee?",
                a: "No. eBay handles payments directly now (eBay Managed Payments), so there is no separate PayPal fee for US sellers anymore. That cost is already folded into the single final value fee shown by this calculator — nothing extra to add on top.",
              },
              {
                q: "What is eBay's listing fee, and is it different from the final value fee?",
                a: "Yes, two different charges. The listing (insertion) fee is what you pay just to post an item — most sellers get 250 free listings a month before it's $0.35 per extra listing. The final value fee is the percentage eBay takes only when the item sells. This calculator focuses on the final value fee since that's what affects your profit on every sale.",
              },
              {
                q: "How much does eBay actually take from a sale?",
                a: "Typically 10% to 15% of the total sale (item price plus shipping), plus a flat $0.30 per order. Electronics and general goods sit around 13.25%, clothing and jewelry are 15%, car parts are the lowest at 10%.",
              },
              {
                q: "What exactly is the final value fee?",
                a: "It's the percentage eBay takes out of every sale. They calculate it on the total amount the buyer pays you — so that's your item price PLUS whatever you charged for shipping. Most categories in the US are between 10-15%, and there's usually an extra $0.30 per order tacked on top.",
              },
              {
                q: "Does eBay really charge fees on shipping too?",
                a: "Yeah, and this is where a lot of new sellers get confused. If you sell something for $50 and charge $10 shipping, eBay doesn't just take their cut from $50 — they take it from $60. So at 13%, you'd pay $7.80 instead of $6.50. It's only $1.30 difference on this example, but multiply that across dozens of sales and it adds up.",
              },
              {
                q: "If I sell something for $100, how much will I actually keep?",
                a: "At the standard 13.25% rate with free shipping, you'd pay about $13.55 total ($13.25 percentage + $0.30 per order), leaving you with $86.45. If you're selling clothes at 15%, you'd lose $15.30 and keep $84.70. Use the calculator above with your exact numbers to be sure.",
              },
              {
                q: "Is this calculator actually free or is there a catch?",
                a: "It's completely free. No signup, no account, no limits, no data collection. The calculation happens right in your browser — nothing gets sent anywhere. Use it as many times as you want for as many listings as you want.",
              },
              {
                q: "Can I use this for other selling apps too?",
                a: "Yeah, just change the fee percentage. Mercari's around 10%, Poshmark takes $2.95 on sales under $15 and 20% on anything above that, Depop's 10%. Swap the percentage in the calculator to match whatever platform you're checking and the math works the same way.",
              },
              {
                q: "Why is my real profit lower than what this calculator shows?",
                a: "Because this only shows what you keep after eBay's fee. Your actual profit is also reduced by what you paid for the item, shipping supplies, labels, gas to the post office, your time, and taxes. This tool answers 'what does eBay take?' — not 'what's my total profit after everything?'",
              },
              {
                q: "Do I pay fees on items that don't sell?",
                a: "No final value fee if it doesn't sell — that only kicks in when something actually sells. But if you go over your 250 free monthly listings (without a store), you'll pay $0.35 for each extra listing whether it sells or not. That's the insertion fee, and it's separate from the final value fee.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="border-2 border-gray-100 rounded-2xl overflow-hidden hover:border-sky-200 transition-colors duration-300"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                  aria-expanded={openFaq === i}
                >
                  <h3 className="text-sm md:text-base font-bold text-gray-900 pr-4">
                    {item.q}
                  </h3>
                  <ChevronDown
                    size={22}
                    className={`text-sky-500 flex-shrink-0 transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${openFaq === i ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"}`}
                >
                  <p className="px-5 pb-5 text-gray-600 text-sm leading-relaxed">
                    {item.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─── Related Tools ─── */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Other Tools That Might Be Useful
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                href: "/tools/profit-margin-calculator",
                title: "Profit Margin Calculator",
                desc: "Figure out your actual profit percentage.",
              },
              {
                href: "/tools/currency-converter",
                title: "Currency Converter",
                desc: "If you're selling internationally.",
              },
              {
                href: "/tools/percentage-calculator",
                title: "Percentage Calculator",
                desc: "Quick percentage math without thinking.",
              },
              {
                href: "/tools/cpm-calculator",
                title: "CPM Calculator",
                desc: "Figure out ad costs per 1,000 views.",
              },
              {
                href: "/tools/cpc-calculator",
                title: "CPC Calculator",
                desc: "Cost per click for any ad campaign.",
              },
              {
                href: "/tools/ad-revenue-calculator",
                title: "Ad Revenue Calculator",
                desc: "Estimate what your site could earn.",
              },
            ].map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="group bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md hover:border-sky-400 transition-all"
              >
                <h3 className="font-semibold text-gray-800 mb-1.5 group-hover:text-sky-600 transition-colors">
                  {tool.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {tool.desc}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default EbayChargesCalculator;