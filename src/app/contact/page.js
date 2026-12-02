import Link from "next/link";
import { Mail } from "lucide-react";
import LegalPage, { Section, JsonLd } from "../../components/LegalPage";

const SITE = "https://www.generatorpromptai.com";
const CONTACT_EMAIL = "generatorpromptai@gmail.com"; // change to a domain email when you have one

export const metadata = {
  title: "Contact Us",
  description:
    "Contact GeneratorPromptAI to report a bug, suggest a new tool, ask a privacy question or send feedback. Emails are read and answered by the site’s developer.",
  alternates: { canonical: `${SITE}/contact` },
  openGraph: {
    title: "Contact GeneratorPromptAI",
    description: "Report a bug, suggest a tool or ask a question.",
    url: `${SITE}/contact`,
    siteName: "GeneratorPromptAI",
    type: "website",
    images: [{ url: "/og/contact.png", width: 1200, height: 630, alt: "Contact GeneratorPromptAI" }],
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact GeneratorPromptAI",
  url: `${SITE}/contact`,
  mainEntity: {
    "@type": "Organization",
    name: "GeneratorPromptAI",
    url: SITE,
    email: CONTACT_EMAIL,
    address: { "@type": "PostalAddress", addressLocality: "Karachi", addressCountry: "PK" },
  },
};

const topics = [
  { title: "Report a bug", text: "Tell us the tool name, what you did, what you expected, and your browser and device. A screenshot helps." },
  { title: "Suggest a tool", text: "Describe the problem you want to solve. The most requested ideas are built first." },
  { title: "Privacy requests", text: "Ask what we hold about you or request deletion of emails you have sent us." },
  { title: "Copyright or content concerns", text: "Send the page address and details, and we will review it promptly." },
  { title: "Feedback and corrections", text: "Found a wrong formula, a confusing explanation or a typo? Please tell us." },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={schema} />
      <LegalPage
        eyebrow="Get in touch"
        title="Contact Us"
        intro="GeneratorPromptAI is run by one person. Messages go straight to the developer’s inbox, with no ticket system or chatbot in between."
      >
        <Section id="email" title="Email">
          <p>
            Email is the only way to reach us. We usually reply within one to two business days; it can take longer on weekends and public holidays in Pakistan.
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="!no-underline inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 !text-white font-semibold rounded-xl shadow-md shadow-indigo-200 transition-colors"
          >
            <Mail size={18} aria-hidden="true" />
            {CONTACT_EMAIL}
          </a>
        </Section>

        <Section id="topics" title="What you can write to us about">
          <ul>
            {topics.map((t) => (
              <li key={t.title}>
                <strong>{t.title}.</strong> {t.text}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="limits" title="Good to know before you write">
          <ul>
            <li>
              <strong>We can’t recover your files or text.</strong> Most tools run in your browser, so we never receive what you enter. Please see the{" "}
              <Link href="/privacy-policy#tools">Privacy Policy</Link> for the exceptions.
            </li>
            <li>
              <strong>There are no accounts</strong>, so there is no password to reset.
            </li>
            <li>
              <strong>Ads are served by Google.</strong> If you want to change which ads you see, use{" "}
              <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
                Google Ads Settings
              </a>{" "}
              or the Cookie Settings link in the footer.
            </li>
            <li>
              Please don’t send passwords or other sensitive personal information by email.
            </li>
          </ul>
        </Section>

        <Section id="about" title="Who runs this site">
          <p>
            GeneratorPromptAI is built and maintained by Muhammad Ayan, a web developer based in Karachi, Pakistan. Read more on the <Link href="/about">About page</Link>.
          </p>
        </Section>
      </LegalPage>
    </>
  );
}
