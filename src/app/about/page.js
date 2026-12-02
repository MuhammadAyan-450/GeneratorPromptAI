import Link from "next/link";
import LegalPage, { Section, JsonLd } from "../../components/LegalPage";
import tools from "../data/tools";

const SITE = "https://www.generatorpromptai.com";

export const metadata = {
  title: "About Us – Free Online Tools Platform",
  description:
    "GeneratorPromptAI is a free collection of online tools built by Muhammad Ayan, a web developer in Karachi, Pakistan. Learn who builds it, how the tools work and how the site is funded.",
  alternates: { canonical: `${SITE}/about` },
  openGraph: {
    title: "About GeneratorPromptAI",
    description: "Free online tools built by a solo developer in Karachi, Pakistan.",
    url: `${SITE}/about`,
    siteName: "GeneratorPromptAI",
    type: "website",
    images: [{ url: "/og/about.png", width: 1200, height: 630, alt: "About GeneratorPromptAI" }],
  },
};

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About GeneratorPromptAI",
    url: `${SITE}/about`,
    mainEntity: {
      "@type": "Organization",
      name: "GeneratorPromptAI",
      url: SITE,
      logo: `${SITE}/icon.png`,
      founder: { "@type": "Person", name: "Muhammad Ayan" },
      areaServed: "Worldwide",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "About", item: `${SITE}/about` },
    ],
  },
];

// Count tools per category from the real tool list, so this page never goes stale.
function categoryCounts() {
  const map = new Map();
  for (const t of tools) map.set(t.category, (map.get(t.category) || 0) + 1);
  return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
}

export default function AboutPage() {
  const categories = categoryCounts();

  return (
    <>
      {schema.map((s, i) => (
        <JsonLd key={i} data={s} />
      ))}
      <LegalPage
        eyebrow="About"
        title="About GeneratorPromptAI"
        intro="A free collection of online tools for everyday tasks, built and maintained by one developer in Karachi, Pakistan."
      >
        <Section id="who" title="Who is behind this site">
          <p>
            Hi, I’m <strong>Muhammad Ayan</strong>, a web developer from Karachi, Pakistan. I built GeneratorPromptAI because I kept running into the same problem: every time I needed a simple tool like an age calculator or a JSON formatter, the site wanted my email, showed popups, or hid the useful part behind a paid plan.
          </p>
          <p>
            So I started building my own. One tool became five, five became twenty, and today the site has {tools.length}+ tools. Each one is free to use, and none of them needs an account.
          </p>
        </Section>

        <Section id="tools" title="What you will find here">
          <p>The tools are grouped into categories:</p>
          <ul>
            {categories.map(([name, count]) => (
              <li key={name}>
                <strong>{name}</strong>: {count} {count === 1 ? "tool" : "tools"}
              </li>
            ))}
          </ul>
          <p>
            You can browse everything on the <Link href="/pages/all-tools">All Tools page</Link>. If a tool you need is missing, <Link href="/contact">tell me</Link>; requested tools get built first.
          </p>
        </Section>

        <Section id="how" title="How the tools work">
          <p>
            Most tools run in your browser using JavaScript, so the text and files you enter are processed on your own device and not uploaded to our servers. A few tools work differently: the AI-powered tools send your text to an AI provider to generate a response, the currency converter fetches exchange rates, and the image-to-text tool downloads OCR files. The{" "}
            <Link href="/privacy-policy#tools">Privacy Policy</Link> lists exactly which tools do what.
          </p>
        </Section>

        <Section id="quality" title="How I keep the tools accurate">
          <ul>
            <li>I test each tool myself with realistic inputs before it is published.</li>
            <li>Calculators use standard, publicly documented formulas, and estimators say clearly that their results are estimates.</li>
            <li>When someone reports an error, I check it and fix it. Corrections are welcome at any time.</li>
            <li>AI-powered tools can make mistakes, and the pages that use them say so. Please verify anything important.</li>
          </ul>
        </Section>

        <Section id="funding" title="How the site is funded">
          <p>
            The tools are free for everyone. To cover hosting and the time it takes to maintain the site, the pages show advertising served by Google AdSense. Ads do not change how the tools work or what results they give. You can read how ads and cookies are handled in the <Link href="/privacy-policy#advertising">Privacy Policy</Link>, and you can change your cookie choice anytime from the footer.
          </p>
        </Section>

        <Section id="contact" title="Get in touch">
          <p>
            Questions, bug reports or ideas for new tools? Visit the <Link href="/contact">Contact page</Link>. I read every message myself.
          </p>
        </Section>
      </LegalPage>
    </>
  );
}
