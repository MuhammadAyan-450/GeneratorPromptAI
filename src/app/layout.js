import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CookieConsent from "../components/CookieConsent";
import Script from "next/script";
import { Inter } from "next/font/google";

// ─── FONT SETUP ───────────────────────────────────────────────────────────────
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const GA_ID = "G-MKQLLNTX67";
const ADSENSE_CLIENT = "ca-pub-1355040226257068";

// ─── VIEWPORT ─────────────────────────────────────────────────────────────────
export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#4f46e5",
};

// ─── SITE-WIDE METADATA ───────────────────────────────────────────────────────
// NOTE: no `alternates.canonical` and no `openGraph.url` here on purpose.
// A canonical set in the root layout is inherited by every page that doesn't
// override it, which would tell Google all those pages are duplicates of the
// homepage. Each page sets its own canonical.
export const metadata = {
  metadataBase: new URL("https://www.generatorpromptai.com"),

  title: {
    default: "GeneratorPromptAI – Free Online Tools for Everyday Tasks",
    template: "%s | GeneratorPromptAI",
  },

  description:
    "40+ free online tools: calculators, image compressor, JSON formatter, QR code generator, text and SEO utilities. No signup, runs in your browser.",

  applicationName: "GeneratorPromptAI",
  creator: "GeneratorPromptAI",
  publisher: "GeneratorPromptAI",
  authors: [{ name: "GeneratorPromptAI" }],
  category: "Utilities",

  keywords: [
    "Free Online Tools",
    "Online Calculators",
    "Image Compressor",
    "JSON Formatter",
    "Text Tools",
    "Developer Tools",
    "GeneratorPromptAI",
  ],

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

  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "GeneratorPromptAI",
    title: "GeneratorPromptAI – Free Online Tools for Everyday Tasks",
    description:
      "Use 40+ free online tools instantly: calculators, image tools, text and developer utilities.",
    images: [{ url: "/og/home.png", width: 1200, height: 630, alt: "GeneratorPromptAI – Free Online Tools" }],
  },

  twitter: {
    card: "summary_large_image",
    title: "GeneratorPromptAI – Free Online Tools for Everyday Tasks",
    description:
      "Use 40+ free online tools instantly: calculators, image tools, text and developer utilities.",
    images: ["/og/home.png"],
  },

  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },

  other: {
    "google-adsense-account": ADSENSE_CLIENT,
  },
};

// Consent Mode v2: ads/analytics cookies are denied by default in the EEA, UK
// and Switzerland until the visitor accepts. Returning visitors get their
// saved choice applied immediately.
const consentDefaultScript = `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  window.gtag = gtag;
  var denied = {ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'};
  var granted = {ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'};
  var eea = ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH'];
  var saved = null;
  try { saved = localStorage.getItem('cookie-consent'); } catch (e) {}
  if (saved === 'accepted') {
    gtag('consent','default',granted);
  } else if (saved === 'declined') {
    gtag('consent','default',denied);
  } else {
    gtag('consent','default',Object.assign({region:eea,wait_for_update:500},denied));
  }
  gtag('js', new Date());
  gtag('config', '${GA_ID}');
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        {/* Google AdSense site connection (plain tag: next/script adds a
            data-nscript attribute that AdSense warns about) */}
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
          crossOrigin="anonymous"
        />
      </head>
      <body
        className={`${inter.className} min-h-screen flex flex-col antialiased`}
      >
        {/* Consent defaults must run before the Google tags load */}
        <Script id="consent-default" strategy="beforeInteractive">
          {consentDefaultScript}
        </Script>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-white focus:text-indigo-700 focus:px-4 focus:py-2 focus:rounded-lg focus:shadow-lg"
        >
          Skip to main content
        </a>

        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
