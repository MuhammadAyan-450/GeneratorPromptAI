import AdsenseRevenueCalculator from "./AdsenseRevenueCalculator";
import { FAQS } from "./data";

const SITE = "https://www.generatorpromptai.com";
const URL = `${SITE}/tools/adsense-revenue-calculator`;
const TITLE = "AdSense Revenue Calculator – Estimate Earnings";
const DESCRIPTION =
  "Estimate Google AdSense earnings from page views and RPM. Compare niches, see daily, monthly and yearly income, and find the traffic needed for your goal.";

// The layout adds " | GeneratorPromptAI" to this title.
export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    type: "website",
    url: URL,
    title: `${TITLE} | GeneratorPromptAI`,
    description: DESCRIPTION,
    siteName: "GeneratorPromptAI",
    locale: "en_US",
    images: [
      {
        url: `${SITE}/og/adsense-revenue-calculator.png`,
        width: 1200,
        height: 630,
        alt: "AdSense Revenue Calculator by GeneratorPromptAI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | GeneratorPromptAI`,
    description: DESCRIPTION,
    images: [`${SITE}/og/adsense-revenue-calculator.png`],
  },
};

// Structured data that matches what is visible on the page.
// Removed: fake aggregateRating, invented "RPM benchmarks" Dataset, deprecated HowTo,
// and a 2024 datePublished that predates the site.
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": `${URL}#app`,
      name: "AdSense Revenue Calculator",
      url: URL,
      description: DESCRIPTION,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any (runs in a web browser)",
      browserRequirements: "Requires JavaScript",
      inLanguage: "en",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      dateModified: "2026-12-01",
      author: { "@type": "Person", name: "Muhammad Ayan" },
      publisher: { "@type": "Organization", name: "GeneratorPromptAI", url: SITE },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "All Tools", item: `${SITE}/pages/all-tools` },
        { "@type": "ListItem", position: 3, name: "AdSense Revenue Calculator", item: URL },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <AdsenseRevenueCalculator />
    </>
  );
}