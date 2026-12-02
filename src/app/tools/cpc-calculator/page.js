import CpcCalculator from './CpcCalculator'

// ✅ SEO Metadata — now targets the "estimator" and "amazon" keyword clusters too
export const metadata = {
  title: 'CPC Calculator & Cost Per Click Estimator – Free',

  description: 'Free CPC calculator and estimator. Instantly calculate cost per click, ad budget, or total clicks for Google, Facebook, and Amazon ads. No signup.',

  alternates: { canonical: 'https://www.generatorpromptai.com/tools/cpc-calculator' },

  openGraph: {
    title: 'CPC Calculator & Cost Per Click Estimator – Free',
    description: 'Instantly calculate cost per click, ad budget, or total clicks for Google, Facebook, and Amazon ads. Free CPC calculator and estimator, no signup needed.',
    url: 'https://www.generatorpromptai.com/tools/cpc-calculator',
    siteName: 'GeneratorPromptAI',
    type: 'website',
    images: [
      {
        url: 'https://www.generatorpromptai.com/og/cpc-calculator.png',
        width: 1200,
        height: 630,
        alt: 'CPC Calculator – Calculate Cost Per Click',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'CPC Calculator & Cost Per Click Estimator – Free',
    description: 'Calculate cost per click, ad budget, and estimated clicks instantly. Free CPC calculator and estimator for Google, Facebook, and Amazon ads.',
    images: ['https://www.generatorpromptai.com/og/cpc-calculator.png'],
  },

  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
  },

  keywords: 'calculate cpc, cpc calculator, cpc estimator, cost per click calculator, how to calculate cpc, cpc calculation, ppc cost estimator, ppc estimator, cpc calculation formula, cpc to cpm calculator, amazon cpc calculator, amazon cost per click calculator, cost per click calculation, formula for cpc, average cpc calculator, pay per click cost calculator, calculate ad budget from cpc, cpc vs cpm calculator',
}

// ─── JSON-LD: WebApplication Schema ─────────────────────────────────────────
const schemaWebApp = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "CPC Calculator & Cost Per Click Estimator",
  "url": "https://www.generatorpromptai.com/tools/cpc-calculator",
  "applicationCategory": "FinanceApplication",
  "operatingSystem": "All",
  "description": "Free CPC calculator and estimator. Instantly calculate cost per click, ad budget, or total clicks for Google, Facebook, and Amazon ads.",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD",
    "availability": "https://schema.org/InStock"
  },
  "creator": {
    "@type": "Organization",
    "name": "GeneratorPromptAI",
    "url": "https://www.generatorpromptai.com"
  },
  "featureList": "3 calculation modes (CPC, Cost, Clicks), optional CTR & CPM metrics, works as an Amazon/Google/Facebook CPC estimator, copy to clipboard, download results, 100% client-side privacy, no signup required"
}

// ─── JSON-LD: BreadcrumbList Schema ─────────────────────────────────────────
const schemaBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://www.generatorpromptai.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "All Free Tools",
      "item": "https://www.generatorpromptai.com/pages/all-tools"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "CPC Calculator",
      "item": "https://www.generatorpromptai.com/tools/cpc-calculator"
    }
  ]
}

// ─── JSON-LD: FAQPage Schema ────────────────────────────────────────────────
// IMPORTANT: this list now matches the VISIBLE FAQ in CpcCalculator.jsx exactly,
// word for word. Previously these two were out of sync, which is a mismatch
// Google can penalize when generating rich results / AI Overviews.
const schemaFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How do you calculate CPC?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The CPC formula is: CPC = Total Campaign Cost ÷ Total Clicks. Divide what you spent on the campaign by the total number of clicks it received. Example: $500 spent and 200 clicks received gives a CPC of $500 ÷ 200 = $2.50 per click. Use the calculator above to get the result instantly without manual math."
      }
    },
    {
      "@type": "Question",
      "name": "What does CPC stand for in advertising?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "CPC stands for Cost Per Click. It's the amount an advertiser pays each time a user clicks on their ad. CPC is the primary pricing model for Google Search Ads, Amazon Sponsored Products, Facebook Ads, and most other pay-per-click (PPC) platforms."
      }
    },
    {
      "@type": "Question",
      "name": "What is a CPC estimator and how is it different from a CPC calculator?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A CPC calculator works out your exact cost per click from real campaign numbers you already have. A CPC estimator is used before a campaign launches, to predict roughly what you'll pay based on industry or platform averages. This tool does both — plug in real numbers for an exact CPC, or use the platform and industry benchmark tables further down the page to estimate CPC before you spend anything."
      }
    },
    {
      "@type": "Question",
      "name": "What is a good average CPC for Google Ads?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A good average CPC depends heavily on your industry. E-commerce typically runs $0.50–$3. Finance and legal keywords can reach $20–$50+. The Google Ads average across all industries is roughly $2–$4 on the Search network. The most useful benchmark isn't the platform average — it's your own break-even CPC based on your conversion rate and average order value."
      }
    },
    {
      "@type": "Question",
      "name": "How do I calculate cost per click from impressions and CTR?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "If you know your impressions, CTR, and total spend, you can calculate CPC this way: first find clicks = Impressions × (CTR ÷ 100), then CPC = Total Cost ÷ Clicks. Example: 50,000 impressions at 2% CTR = 1,000 clicks. $500 spent ÷ 1,000 clicks = $0.50 CPC. Enter impressions in the optional field in this calculator and it handles this automatically."
      }
    },
    {
      "@type": "Question",
      "name": "What is the difference between CPC and CPM?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "CPC (Cost Per Click) means you pay only when someone clicks your ad — you're buying traffic. CPM (Cost Per Mille) means you pay for every 1,000 impressions — you're buying exposure. CPC is better for direct response campaigns where you want a specific action. CPM is better for brand awareness where reach is the goal."
      }
    },
    {
      "@type": "Question",
      "name": "How do I convert CPC to CPM?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "To convert CPC to equivalent CPM, you need your CTR. Formula: CPM = CPC × CTR × 10. Example: $2 CPC with 2% CTR = $2 × 2 × 10 = $40 equivalent CPM. If you enter impressions in the optional field of this calculator, it automatically shows your equivalent CPM alongside your CPC."
      }
    },
    {
      "@type": "Question",
      "name": "What is a good CPC for Amazon ads?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Amazon Sponsored Products typically run $0.50–$1.50 CPC, though competitive categories like electronics or supplements can reach $3–$5. The key metric on Amazon isn't CPC in isolation — it's ACoS (Advertising Cost of Sale). A $1.50 CPC on a $50 product with 10% conversion means your ACoS is 30%, which may or may not be profitable depending on your margins. Use the 'Calculate CPC' mode above and enter your Amazon campaign spend and clicks to use this as an Amazon CPC calculator directly."
      }
    },
    {
      "@type": "Question",
      "name": "Why is my CPC so high?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "High CPC is usually caused by one of four things: competitive keywords with many advertisers bidding (especially in finance, legal, or insurance), low Quality Score on Google Ads (poor ad relevance or landing page experience), narrow targeting that puts you in expensive audience segments, or simply being in a high-value niche where each customer is worth a lot. Start by checking Quality Score if you're on Google — improving it is usually the fastest way to lower CPC."
      }
    },
    {
      "@type": "Question",
      "name": "How do I calculate my maximum CPC?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Your maximum profitable CPC = (Average Order Value × Conversion Rate). Example: if your product sells for $100 and 3% of visitors buy, your break-even CPC = $100 × 0.03 = $3.00. Any CPC below $3 is profitable, above $3 is a loss. Subtract your desired profit margin to find your target CPC — if you want 50% margin, your target CPC = $1.50."
      }
    },
    {
      "@type": "Question",
      "name": "Is this CPC calculator free?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, completely free. No account, no signup, no usage limits. Calculate CPC, total campaign cost, or total clicks as many times as you need. The calculation runs entirely in your browser — your data is never sent to any server."
      }
    }
  ]
}

// ─── Page Component ─────────────────────────────────────────────────────────
export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaWebApp) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaBreadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFaq) }}
      />
      <CpcCalculator />
    </>
  )
}