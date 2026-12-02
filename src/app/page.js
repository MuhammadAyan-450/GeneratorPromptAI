import HomeContent from "../components/HomeContent";

// ─── METADATA ─────────────────────────────────────────────────────────────────
export const metadata = {
  metadataBase: new URL("https://www.generatorpromptai.com"),
  title:
    "GeneratorPromptAI – Free Online Tools, Calculators & Utilities",
  description:
    "40+ free browser-based online tools: JSON formatter, image compressor, QR code generator, password generator, calculators, and more. No signup, no data uploads, instant results.",
  alternates: {
    canonical: "https://www.generatorpromptai.com",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  keywords: [
    "free online tools",
    "online calculators",
    "json formatter online",
    "image compressor free",
    "qr code generator free",
    "password generator online",
    "word counter",
    "base64 encoder decoder",
    "GeneratorPromptAI",
  ],
  openGraph: {
    type: "website",
    url: "https://www.generatorpromptai.com/",
    title: "GeneratorPromptAI – Free Online Tools, Calculators & Utilities",
    description:
      "40+ free browser-based online tools: JSON formatter, image compressor, QR code generator, password generator, calculators, and more. No signup required.",
    siteName: "GeneratorPromptAI",
    locale: "en_US",
    images: [
      {
        url: "https://www.generatorpromptai.com/og/home.png",
        width: 1200,
        height: 630,
        alt: "GeneratorPromptAI — Free Online Tools",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GeneratorPromptAI – Free Online Tools, Calculators & Utilities",
    description:
      "40+ free browser-based online tools. No signup, no data uploads, instant results.",
    images: ["https://www.generatorpromptai.com/og/home.png"],
    creator: "@tool_prompt",
    site: "@tool_prompt",
  },
};

// ─── VIEWPORT ─────────────────────────────────────────────────────────────────
export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#4f46e5",
};

// ─── COMPLETE SCHEMA GRAPH ────────────────────────────────────────────────────
// NOTE: SearchAction was removed — it pointed to /search?q={search_term_string},
// a route that doesn't appear to exist on this site (the homepage search is
// client-side filtering only). Shipping schema for a route that 404s is a
// common reason Google suppresses rich results for a domain. Add it back only
// once a real /search route exists.
const fullSchemaGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.generatorpromptai.com/#organization",
      name: "GeneratorPromptAI",
      alternateName: "Generator Prompt AI",
      url: "https://www.generatorpromptai.com",
      logo: {
        "@type": "ImageObject",
        "@id": "https://www.generatorpromptai.com/#logo",
        url: "https://www.generatorpromptai.com/icon.png",
        contentUrl: "https://www.generatorpromptai.com/icon.png",
        width: 512,
        height: 512,
        caption: "GeneratorPromptAI Logo",
      },
      image: {
        "@id": "https://www.generatorpromptai.com/#logo",
      },
      description:
        "Free online tools platform offering developer utilities, SEO tools, image processors, calculators, text manipulation apps, and AI prompt builders — all running in the browser with no signup required.",
      sameAs: [
        "https://x.com/tool_prompt",
        "https://www.linkedin.com/in/generator-promptai-a4a297412",
        "https://www.pinterest.com/generatorpromptai/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.generatorpromptai.com/#website",
      url: "https://www.generatorpromptai.com",
      name: "GeneratorPromptAI",
      description:
        "40+ free browser-based online tools for developers, marketers, students, and everyday tasks.",
      inLanguage: "en-US",
      publisher: {
        "@id": "https://www.generatorpromptai.com/#organization",
      },
    },
    {
      "@type": "WebPage",
      "@id": "https://www.generatorpromptai.com/#webpage",
      url: "https://www.generatorpromptai.com",
      name: "GeneratorPromptAI – Free Online Tools, Calculators & Utilities",
      description:
        "40+ free browser-based online tools: JSON formatter, image compressor, QR code generator, password generator, calculators, and more.",
      isPartOf: {
        "@id": "https://www.generatorpromptai.com/#website",
      },
      about: {
        "@id": "https://www.generatorpromptai.com/#organization",
      },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://www.generatorpromptai.com/og/home.png",
      },
      inLanguage: "en-US",
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [".speakable-hero", ".speakable-intro"],
      },
    },
    {
      "@type": "ItemList",
      "@id": "https://www.generatorpromptai.com/#toollist",
      name: "Free Online Tools on GeneratorPromptAI",
      description:
        "A curated selection of free, browser-based online tools available on GeneratorPromptAI.",
      numberOfItems: 8,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "JSON Formatter & Validator",
          url: "https://www.generatorpromptai.com/tools/json-formatter",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Base64 Encode & Decode",
          url: "https://www.generatorpromptai.com/tools/base64-encode",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Lorem Ipsum Generator",
          url: "https://www.generatorpromptai.com/tools/lorem-ipsum-generator",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "AdSense Revenue Calculator",
          url: "https://www.generatorpromptai.com/tools/adsense-revenue-calculator",
        },
        {
          "@type": "ListItem",
          position: 5,
          name: "QR Code Generator",
          url: "https://www.generatorpromptai.com/tools/qr-code-generator",
        },
        {
          "@type": "ListItem",
          position: 6,
          name: "Password Generator",
          url: "https://www.generatorpromptai.com/tools/password-generator",
        },
        {
          "@type": "ListItem",
          position: 7,
          name: "Age Calculator",
          url: "https://www.generatorpromptai.com/tools/age-calculator",
        },
        {
          "@type": "ListItem",
          position: 8,
          name: "Image Compressor",
          url: "https://www.generatorpromptai.com/tools/image-compressor",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.generatorpromptai.com/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Are these online tools really free to use?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, every tool on the platform is 100% free with no subscription fees, hidden costs, or credit card required. The goal is to provide accessible utilities for students, professionals, and developers alike.",
          },
        },
        {
          "@type": "Question",
          name: "Is my data safe when I use these browser-based tools?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Most tools, including the JSON Formatter, Image Compressor, and Password Generator, run entirely in your web browser using JavaScript, so your files and data never get uploaded to any server.",
          },
        },
        {
          "@type": "Question",
          name: "Do I need to create an account or sign up?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No signup is required. You can open any tool and start using it immediately without managing a password or email verification.",
          },
        },
        {
          "@type": "Question",
          name: "Can I use these tools on mobile devices?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The entire platform is fully responsive and optimized for phones, tablets, and desktops, including iPhone, Android, iPad, and Windows devices.",
          },
        },
        {
          "@type": "Question",
          name: "How often are new tools added to the platform?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "New utilities are added regularly based on user requests and everyday needs, such as new calculators, converters, and text or developer tools.",
          },
        },
        {
          "@type": "Question",
          name: "What kinds of tools can I find here?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "GeneratorPromptAI is a collection of free utilities in several categories: image tools (compressor, resizer, cropper, converter), text tools (word counter, case converter, duplicate line remover), developer tools (JSON formatter, Base64, UUID, URL encoder), calculators (percentage, age, profit margin, CPM and CPC), SEO helpers, and a few AI prompt builders.",
          },
        },
        {
          "@type": "Question",
          name: "Can I use these tools offline?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Since most tools run locally in the browser, they continue working even without an internet connection after the initial page load.",
          },
        },
        {
          "@type": "Question",
          name: "Are the results from the calculators accurate?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The calculators use industry-standard formulas and are regularly checked for accuracy. For financial or legal decisions, consulting a professional is recommended since results may vary by circumstance.",
          },
        },
      ],
    },
  ],
};

// ─── PAGE COMPONENT ───────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(fullSchemaGraph) }}
      />
      <HomeContent />
    </>
  );
}
