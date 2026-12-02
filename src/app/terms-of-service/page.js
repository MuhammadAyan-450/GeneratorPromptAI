import Link from "next/link";
import LegalPage, { Section, JsonLd } from "../../components/LegalPage";

const SITE = "https://www.generatorpromptai.com";
const CONTACT_EMAIL = "generatorpromptai@gmail.com"; // change to a domain email when you have one
const UPDATED = "December 1, 2026";

export const metadata = {
  title: "Terms of Service",
  description:
    "The rules for using GeneratorPromptAI’s free online tools: acceptable use, AI output and calculator disclaimers, advertising, liability and governing law.",
  alternates: { canonical: `${SITE}/terms-of-service` },
  openGraph: {
    title: "Terms of Service – GeneratorPromptAI",
    description: "Rules and disclaimers for using our free online tools.",
    url: `${SITE}/terms-of-service`,
    siteName: "GeneratorPromptAI",
    type: "website",
    images: [{ url: "/og/terms-of-service.png", width: 1200, height: 630, alt: "GeneratorPromptAI Terms of Service" }],
  },
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
    { "@type": "ListItem", position: 2, name: "Terms of Service", item: `${SITE}/terms-of-service` },
  ],
};

export default function TermsPage() {
  return (
    <>
      <JsonLd data={breadcrumb} />
      <LegalPage
        eyebrow="Legal"
        title="Terms of Service"
        intro="These terms apply when you use GeneratorPromptAI (the “site”). Please read them. By using the site, you agree to them."
        updated={UPDATED}
      >
        <Section id="acceptance" title="1. Acceptance of these terms">
          <p>
            By accessing or using the site, you agree to these Terms and to our{" "}
            <Link href="/privacy-policy">Privacy Policy</Link>. If you do not agree, please do not use the site.
          </p>
        </Section>

        <Section id="service" title="2. What the site offers">
          <p>
            GeneratorPromptAI provides free online tools, including calculators, text and developer utilities, image tools, SEO helpers and a few AI-powered tools. The site is operated by Muhammad Ayan from Karachi, Pakistan. You do not need an account to use it. The tools are provided free of charge and are supported by advertising.
          </p>
        </Section>

        <Section id="use" title="3. Acceptable use">
          <p>You agree not to:</p>
          <ul>
            <li>use the site for anything unlawful, or to create content that is illegal, harmful, hateful, harassing or deceptive;</li>
            <li>try to disrupt, overload, scrape at high volume, reverse-engineer for abuse, or gain unauthorized access to the site, its servers or its AI services;</li>
            <li>use automated means to send large numbers of requests to the AI-powered tools;</li>
            <li>enter or upload content that you do not have the right to use;</li>
            <li>use the tools to infringe someone else’s rights, to commit fraud, or to break the rules of any school, employer or platform you are subject to;</li>
            <li>click on ads artificially or encourage others to do so.</li>
          </ul>
          <p>We may limit or block access to anyone who breaks these rules.</p>
        </Section>

        <Section id="ai" title="4. AI-powered tools and generated output">
          <p>
            Some tools use artificial intelligence to generate text. AI output can be inaccurate, incomplete or biased, so check anything important before relying on it.
          </p>
          <p>
            You are responsible for how you use the output, including following the rules of your school, employer, publisher or platform (for example, rules on disclosing AI assistance). The text you enter into these tools is sent to a third-party AI provider as described in our <Link href="/privacy-policy#tools">Privacy Policy</Link>, so do not enter sensitive personal information.
          </p>
        </Section>

        <Section id="estimates" title="5. Calculators and estimates">
          <p>
            Results from calculators and estimators, such as revenue estimators, fee and profit-margin calculators, currency conversion and score calculators, are for general information only. They rely on the inputs you give and on formulas, averages or third-party data that may be simplified or out of date. They are not financial, tax, legal, academic or professional advice. Check important figures with an official source or a qualified professional before making decisions.
          </p>
        </Section>

        <Section id="ads" title="6. Advertising and third-party content">
          <p>
            The site shows ads served by Google AdSense, and may link to third-party websites. We do not control and are not responsible for third-party ads, sites or services, or for any transaction you make with them. Their use of your data is covered by their own policies.
          </p>
        </Section>

        <Section id="ip" title="7. Intellectual property">
          <p>
            The site’s design, code, text and branding belong to GeneratorPromptAI and may not be copied or republished without permission, except for reasonable personal use and short quotations with a link back to the site.
          </p>
          <p>
            You keep ownership of anything you enter into the tools and of the results you create. You give us only the limited permission needed to process your input so the tool can work, including passing it to our AI provider for the AI-powered tools.
          </p>
          <p>
            If you believe content on the site infringes your copyright, email us at{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with the page address and details, and we will review it promptly.
          </p>
        </Section>

        <Section id="availability" title="8. Availability and changes to the site">
          <p>
            We try to keep the site running, but we do not promise it will always be available or error-free. We may change, add, limit or remove tools at any time without notice.
          </p>
        </Section>

        <Section id="warranty" title="9. No warranties">
          <p>
            The site and its tools are provided “as is” and “as available”, without warranties of any kind, whether express or implied, including accuracy, fitness for a particular purpose and non-infringement.
          </p>
        </Section>

        <Section id="liability" title="10. Limitation of liability">
          <p>
            To the fullest extent permitted by law, GeneratorPromptAI and its operator are not liable for any indirect, incidental, special or consequential damages, or for any loss of data, profits or business, arising from your use of, or inability to use, the site or its tools. Because the tools are free, our total liability for any claim relating to the site is limited to the extent the law allows. Nothing in these terms limits liability that cannot be limited by law.
          </p>
        </Section>

        <Section id="law" title="11. Governing law">
          <p>
            These terms are governed by the laws of Pakistan. Any dispute that cannot be settled informally will be subject to the courts of Pakistan, without affecting any mandatory consumer rights you have under the law of the place where you live.
          </p>
        </Section>

        <Section id="changes" title="12. Changes to these terms">
          <p>
            We may update these terms from time to time. The “Last updated” date above shows the latest version, and continued use of the site after a change means you accept it.
          </p>
        </Section>

        <Section id="contact" title="13. Contact">
          <p>
            Questions about these terms? Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or use our{" "}
            <Link href="/contact">Contact page</Link>.
          </p>
        </Section>
      </LegalPage>
    </>
  );
}
