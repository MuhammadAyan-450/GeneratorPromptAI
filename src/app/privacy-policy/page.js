import Link from "next/link";
import LegalPage, { Section, JsonLd } from "../../components/LegalPage";

const SITE = "https://www.generatorpromptai.com";
const CONTACT_EMAIL = "generatorpromptai@gmail.com"; // change to a domain email when you have one
const UPDATED = "December 1, 2026";

export const metadata = {
  title: "Privacy Policy",
  description:
    "How GeneratorPromptAI handles your data: which tools run in your browser, which AI tools send text to a third party, and how cookies, Google Analytics and Google AdSense are used.",
  alternates: { canonical: `${SITE}/privacy-policy` },
  openGraph: {
    title: "Privacy Policy – GeneratorPromptAI",
    description:
      "Plain-language explanation of what data our free online tools collect, and what they don’t.",
    url: `${SITE}/privacy-policy`,
    siteName: "GeneratorPromptAI",
    type: "website",
    images: [{ url: "/og/privacy-policy.png", width: 1200, height: 630, alt: "GeneratorPromptAI Privacy Policy" }],
  },
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
    { "@type": "ListItem", position: 2, name: "Privacy Policy", item: `${SITE}/privacy-policy` },
  ],
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={breadcrumb} />
      <LegalPage
        eyebrow="Legal"
        title="Privacy Policy"
        intro="This page explains, in plain language, what happens to your information when you use GeneratorPromptAI. We don’t ask you to create an account, and most of our tools never send your input anywhere. A few tools do, and we tell you exactly which ones."
        updated={UPDATED}
      >
        <Section id="summary" title="The short version">
          <ul>
            <li>
              <strong>No accounts.</strong> You don’t need to sign up, and we don’t ask for your name or email to use a tool.
            </li>
            <li>
              <strong>Most tools run in your browser.</strong> Text, files and numbers you enter into them are processed on your device and are not uploaded to our servers.
            </li>
            <li>
              <strong>A few tools use outside services.</strong> The AI-powered tools send your text to an AI provider, the currency converter fetches exchange rates, and the image-to-text tool downloads OCR files. Details are in the section “How each tool handles your data”.
            </li>
            <li>
              <strong>We use Google Analytics and Google AdSense.</strong> These use cookies, and only if you accept them (see “Cookies”).
            </li>
          </ul>
        </Section>

        <Section id="collect" title="Information we collect">
          <h3>Information you send us</h3>
          <p>
            If you email us, we receive your email address and whatever you write. We use it only to reply to you and to improve the site.
          </p>
          <h3>Information collected automatically</h3>
          <p>
            When you visit the site, standard technical information is collected through Google Analytics and our hosting provider: your IP address, browser and device type, approximate location (country or city level), the pages you view, and how you arrived at the site. This helps us understand which tools are useful and find errors.
          </p>
          <h3>Text and files you put into tools</h3>
          <p>
            What happens to this depends on the tool. See the next section.
          </p>
        </Section>

        <Section id="tools" title="How each tool handles your data">
          <h3>1. Tools that run entirely in your browser</h3>
          <p>
            Most tools, including the text tools (word counter, case converter, duplicate line remover, Markdown converter), developer tools (JSON formatter and validator, Base64, URL encoder, UUID and timestamp tools), calculators, QR code and password generators, the Claude, Midjourney and YouTube prompt builders, and the image compressor, resizer, cropper and converter, process what you enter on your own device using JavaScript. Your input is not uploaded to our servers.
          </p>
          <h3>2. AI-powered tools</h3>
          <p>
            The <strong>AI Agent</strong> and the <strong>ChatGPT Prompt Generator</strong> send the text you enter to <strong>Groq</strong>, the third-party AI provider we use, so that it can generate a response. Groq processes that text under its own terms and privacy policy. We do not intentionally store the text you submit in a database or link it to you, but because it leaves your device, <strong>please don’t enter passwords, financial details, health information or other sensitive personal data into these tools.</strong>
          </p>
          <h3>3. Currency converter</h3>
          <p>
            The currency converter requests current exchange rates from a public rate service (open.er-api.com). Only the currency code is requested, not the amount you type. As with any web request, that service can see your IP address.
          </p>
          <h3>4. Image to Text (OCR)</h3>
          <p>
            Your image is read in your browser. However, the OCR engine and language data files it needs are downloaded from public content-delivery networks the first time you use the tool.
          </p>
          <h3>5. Data saved on your device</h3>
          <p>
            Some tools save small items in your browser’s local storage, for example the favorite prompts you save in the Midjourney and YouTube prompt builders, and your cookie choice. This stays on your device and you can clear it in your browser settings.
          </p>
        </Section>

        <Section id="cookies" title="Cookies and similar technologies">
          <p>We use two kinds of cookies, both from Google:</p>
          <ul>
            <li>
              <strong>Analytics cookies</strong> (Google Analytics) that tell us how many people use the site and which pages they visit.
            </li>
            <li>
              <strong>Advertising cookies</strong> (Google AdSense) that are used to show and measure ads.
            </li>
          </ul>
          <p>
            When you first visit, a banner lets you <strong>Accept</strong> or <strong>Decline</strong>. For visitors in the European Economic Area, the United Kingdom and Switzerland, analytics and advertising cookies stay off until you accept. You can change your choice at any time with the <strong>Cookie Settings</strong> link in the footer, and you can also block or delete cookies in your browser settings. Blocking cookies does not stop the tools from working.
          </p>
        </Section>

        <Section id="advertising" title="Advertising (Google AdSense)">
          <p>
            This site is supported by advertising and uses Google AdSense to display ads. Third-party vendors, including Google, use cookies to serve ads based on a user’s prior visits to this and other websites. Google’s use of advertising cookies enables it and its partners to serve ads to you based on your visit to this site and/or other sites on the internet.
          </p>
          <p>You can control this in several ways:</p>
          <ul>
            <li>
              Opt out of personalized advertising in{" "}
              <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
                Google Ads Settings
              </a>
              .
            </li>
            <li>
              Learn how Google uses data from sites that use its services at{" "}
              <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
                policies.google.com/technologies/partner-sites
              </a>
              .
            </li>
            <li>
              Opt out of some third-party vendors’ cookies at{" "}
              <a href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer">
                aboutads.info
              </a>
              .
            </li>
            <li>
              Opt out of Google Analytics with the{" "}
              <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">
                Google Analytics opt-out browser add-on
              </a>
              .
            </li>
          </ul>
        </Section>

        <Section id="third-parties" title="Third-party services we use">
          <ul>
            <li><strong>Google Analytics</strong>: site usage statistics.</li>
            <li><strong>Google AdSense</strong>: advertising.</li>
            <li><strong>Groq</strong>: AI text generation for the AI-powered tools listed above.</li>
            <li><strong>open.er-api.com</strong>: exchange rates for the currency converter.</li>
            <li><strong>Public CDNs</strong>: delivery of the OCR files used by the Image to Text tool.</li>
            <li><strong>Our hosting provider</strong>: serves the website and may keep standard server logs (such as IP address and request time) for security and reliability.</li>
          </ul>
          <p>
            These services have their own privacy policies, and we are not responsible for how they handle data.
          </p>
        </Section>

        <Section id="use" title="How we use information">
          <ul>
            <li>To run, maintain and improve the tools.</li>
            <li>To understand usage and fix errors.</li>
            <li>To show ads that help keep the tools free.</li>
            <li>To answer your messages.</li>
            <li>To keep the site secure and prevent abuse.</li>
          </ul>
          <p>We do not sell your personal information.</p>
        </Section>

        <Section id="retention" title="How long we keep data">
          <p>
            Emails you send us are kept for as long as needed to deal with your request and are then deleted. Analytics data is kept according to the retention settings in our Google Analytics account. Data held by Google, Groq and other providers follows their own retention policies.
          </p>
        </Section>

        <Section id="rights" title="Your rights and choices">
          <p>
            Depending on where you live (for example under the GDPR, UK GDPR or California privacy law), you may have the right to ask what personal data we hold about you, to have it corrected or deleted, and to object to certain processing. Because we don’t run user accounts, the personal data we hold is usually limited to emails you have sent us. To make a request, email us at{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. For data held by Google, use{" "}
            <a href="https://myaccount.google.com/data-and-privacy" target="_blank" rel="noopener noreferrer">
              your Google account’s privacy controls
            </a>
            .
          </p>
        </Section>

        <Section id="transfers" title="International data transfers">
          <p>
            GeneratorPromptAI is run from Pakistan. Our service providers, including Google and Groq, may process data in other countries, including the United States. By using the site you understand that your information may be processed outside your country.
          </p>
        </Section>

        <Section id="security" title="Security">
          <p>
            The site is served over HTTPS. Because most tools work on your device, your input never reaches us in the first place. Still, no method of transmission or storage is completely secure, and we cannot guarantee absolute security.
          </p>
        </Section>

        <Section id="children" title="Children’s privacy">
          <p>
            The site is not directed at children under 13, and we do not knowingly collect personal information from children. If you believe a child has sent us personal information, email us and we will delete it.
          </p>
        </Section>

        <Section id="changes" title="Changes to this policy">
          <p>
            We may update this policy when the site or the services we use change. The “Last updated” date at the top shows the latest revision. Continued use of the site after a change means you accept the updated policy.
          </p>
        </Section>

        <Section id="contact" title="Contact">
          <p>
            Questions about this policy? Email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or visit our{" "}
            <Link href="/contact">Contact page</Link>. You can also read our{" "}
            <Link href="/terms-of-service">Terms of Service</Link>.
          </p>
        </Section>
      </LegalPage>
    </>
  );
}
