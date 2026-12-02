import EbayChargesCalculator from "./EbayChargesCalculator";

export const metadata = {
  title: "eBay Fee Calculator 2025 – Stop Guessing What You’ll Actually Keep",
  description:
    "Figure out exactly what eBay takes from your sale before you list it. Enter your price and shipping to see your real profit. No signup, 100% free.",
  alternates: {
    canonical:
      "https://www.generatorpromptai.com/tools/ebay-charges-calculator",
  },

  openGraph: {
    title: "eBay Fee Calculator 2025 – Stop Guessing What You’ll Actually Keep",
    description:
      "See what eBay really takes before you list. Calculate your exact fees and profit based on your category, price, and shipping costs. Works right in your browser.",
    url: "https://www.generatorpromptai.com/tools/ebay-charges-calculator",
    siteName: "GeneratorPromptAI",
    type: "website",
    images: [
      {
        url: "https://www.generatorpromptai.com/og/ebay-charges-calculator.png",
        width: 1200,
        height: 630,
        alt: "eBay Fee Calculator - See Your Real Profit",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "eBay Fee Calculator 2025 – Stop Guessing What You’ll Actually Keep",
    description:
      "Figure out exactly what eBay takes from your sale before you list it. Enter your price and shipping to see your real profit.",
    images: [
      "https://www.generatorpromptai.com/og/ebay-charges-calculator.png",
    ],
  },

  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },

  keywords:
    "ebay fee calculator, ebay charges calculator, calculate ebay seller fees, ebay final value fee calculator, ebay profit calculator, ebay shipping fee calculator, how much does ebay take, ebay selling cost estimator",
};

// ─── JSON-LD: WebApplication Schema ─────────────────────────────────────────

const schemaWebApp = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "eBay Fee Calculator",
  url: "https://www.generatorpromptai.com/tools/ebay-charges-calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "All",
  description:
    "A free tool that shows you exactly what eBay takes from your sale before you list it. Includes shipping in the calculation and lets you adjust for specific category fee rates.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
  },
  creator: {
    "@type": "Organization",
    name: "GeneratorPromptAI",
    url: "https://www.generatorpromptai.com",
  },
  featureList:
    "Shows exactly what eBay takes before you list, includes shipping costs in the fee calculation (because eBay charges on that too), lets you pick your exact category fee rate, visual breakdown of who gets what, one-click copy or download results, runs 100% in your browser so no data is collected",
};

// ─── JSON-LD: BreadcrumbList Schema ─────────────────────────────────────────

const schemaBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.generatorpromptai.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "All Free Tools",
      item: "https://www.generatorpromptai.com/pages/all-tools",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "eBay Fee Calculator",
      item: "https://www.generatorpromptai.com/tools/ebay-charges-calculator",
    },
  ],
};

// ─── JSON-LD: FAQPage Schema ────────────────────────────────────────────────

const schemaFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do I figure out my eBay fees before I list something?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Just put your selling price and shipping cost in the calculator, make sure the fee percentage matches your category (13% for most stuff, 15% for clothes, 10% for car parts), and hit calculate. It will show you exactly what eBay takes and what you will actually get. Way better than guessing and being surprised later.",
      },
    },
    {
      "@type": "Question",
      name: "What exactly is the eBay final value fee?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It's the percentage eBay takes out of every sale. They calculate it on the total amount the buyer pays you — so that's your item price PLUS whatever you charged for shipping. Most categories in the US are between 10-15%, and there's usually an extra $0.30 per order tacked on top.",
      },
    },
    {
      "@type": "Question",
      name: "Does eBay really charge fees on shipping too?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yeah, and this is where a lot of new sellers get confused. If you sell something for $50 and charge $10 shipping, eBay doesn't just take their cut from $50 — they take it from $60. So at 13%, you would pay $7.80 instead of $6.50. It's only a small difference on one sale, but it adds up fast across dozens of orders.",
      },
    },
    {
      "@type": "Question",
      name: "What percentage does eBay actually take in the US?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Depends on what you're selling. Most general stuff like electronics, home goods, and toys is around 13.25%. Clothes and jewelry are 15%. Car parts are 10%. There's also a flat $0.30 per order fee on top of the percentage for most categories.",
      },
    },
    {
      "@type": "Question",
      name: "If I sell something for $100, how much will I actually keep?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "At the standard 13.25% rate with free shipping, you would pay about $13.55 total ($13.25 percentage + $0.30 per order), leaving you with $86.45. If you are in a 15% category like clothing, it would be $15.30 fee and you would keep $84.70. Use the calculator above with your exact numbers to be sure.",
      },
    },
    {
      "@type": "Question",
      name: "Is this calculator actually free or is there a catch?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It's completely free. No signup, no account, no limits, no data collection. The calculation happens right in your browser — nothing gets sent to a server. Use it as many times as you want for as many listings as you need.",
      },
    },
    {
      "@type": "Question",
      name: "Can I use this for other selling apps like Mercari or Poshmark?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yeah, just change the fee percentage. Mercari is around 10%, Poshmark takes $2.95 on sales under $15 and 20% on anything above that, Depop is 10%. Swap the percentage in the calculator to match whatever platform you are checking and the math works the exact same way.",
      },
    },
    {
      "@type": "Question",
      name: "Why is my real profit lower than what this calculator shows?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Because this only shows what you keep after eBay's fee. Your actual take-home profit is also reduced by what you originally paid for the item, shipping supplies, labels, gas to the post office, and your time. This tool answers 'what does eBay take?' — not 'what is my total profit after every single expense?'",
      },
    },
  ],
};

// ─── Page Component ─────────────────────────────────────────────────────────

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaWebApp),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaBreadcrumb),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaFaq),
        }}
      />

      <EbayChargesCalculator />
    </>
  );
}
