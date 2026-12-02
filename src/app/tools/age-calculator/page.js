import AgeCalculator from "./AgeCalculator";
import { FAQS } from "./data";

const SITE = "https://www.generatorpromptai.com";
const URL = `${SITE}/tools/age-calculator`;
const TITLE = "Age Calculator: Years, Months & Days";
const DESCRIPTION =
  "Free age calculator: enter a date of birth to get your exact age in years, months and days, days lived, next birthday countdown, and your age on any date.";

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
      { url: `${SITE}/og/age-calculator.png`, width: 1200, height: 630, alt: "Age Calculator by GeneratorPromptAI" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | GeneratorPromptAI`,
    description: DESCRIPTION,
    images: [`${SITE}/og/age-calculator.png`],
  },
};

// Structured data matching what is visible on the page.
// (No fake datePublished, no deprecated HowTo or speakable markup.)
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": `${URL}#app`,
      name: "Age Calculator",
      url: URL,
      description: DESCRIPTION,
      applicationCategory: "UtilitiesApplication",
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
        { "@type": "ListItem", position: 3, name: "Age Calculator", item: URL },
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
      <AgeCalculator />
    </>
  );
}